<template>
  <view>
    <u-popup
      :show="show"
      mode="center"
      bg-color="transparent"
      :close-on-click-overlay="false"
      :z-index="100100"
      @close="onClose"
    >
      <view class="popup-container">
        <view class="main-content">
          <!-- #ifdef H5 -->
          <img :src="mainImageSrc" class="main-image" />
          <!-- #endif -->
          <!-- #ifndef H5 -->
          <u--image :src="mainImageUrl" width="750rpx" height="auto" class="main-image mp-image" mode="widthFix" />
          <!-- #endif -->
        </view>
        <view class="close-btn-container" @click="onClose">
          <!-- #ifdef H5 -->
          <img :src="closeBtnSrc" class="close-btn-image" />
          <!-- #endif -->
          <!-- #ifndef H5 -->
          <u--image :src="closeBtnImageUrl" width="48rpx" height="48rpx" class="close-btn-image" />
          <!-- #endif -->
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import { storageGetTodayIsUse, storageSetTodayIsUse } from '@/utils/storage'
import { convertCdnImageUrl } from '@/utils/tools'
import { getHasSubscribe } from '@/services/module/user.js'

export default {
  props: {
    needApi: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      show: false,
      // H5环境使用原始@cdn路径
      mainImageSrc: require('@cdn?0a8db23c12e6'),
      closeBtnSrc: require('@cdn?f67507b45c9f'),
      // 小程序环境使用转换后的URL
      mainImageUrl: convertCdnImageUrl('@cdn?0a8db23c12e6'),
      closeBtnImageUrl: convertCdnImageUrl('@cdn?f67507b45c9f'),
      // 轮询定时器
      pollingTimer: null,
      // 轮询间隔(毫秒)
      pollingInterval: 3000,
      // 轮询次数
      pollingCount: 0,
      // 最大轮询次数(避免一直轮询)
      maxPollingCount: 20
    }
  },
  watch: {
    // 监听弹窗显示/隐藏状态
    show(newVal, oldVal) {
      if (newVal && !oldVal) {
        // 弹窗从隐藏变为显示，开始轮询
        this.startPolling()
      } else if (!newVal && oldVal) {
        // 弹窗从显示变为隐藏，停止轮询
        this.stopPolling()
      }
    }
  },
  mounted() {
    if (this.needApi) {
      this.getHasSubscribeMet()
    }
    // 监听页面显示隐藏事件
    this.setupPageLifecycleListener()
  },
  beforeDestroy() {
    this.stopPolling()
    this.removePageLifecycleListener()
  },
  methods: {
    // 设置页面生命周期监听
    setupPageLifecycleListener() {
      // 保存原始的 onShow 方法
      const pages = getCurrentPages()
      if (pages.length > 0) {
        const currentPage = pages[pages.length - 1]
        this._originalOnShow = currentPage.onShow

        // 重写当前页面的 onShow 方法
        currentPage.onShow = () => {
          // 调用原始的 onShow
          if (this._originalOnShow) {
            this._originalOnShow.call(currentPage)
          }
          // 如果弹窗正在显示，立即检查关注状态
          if (this.show) {
            this.checkSubscribeStatus()
          }
        }
      }
    },
    // 移除页面生命周期监听
    removePageLifecycleListener() {
      const pages = getCurrentPages()
      if (pages.length > 0 && this._originalOnShow) {
        const currentPage = pages[pages.length - 1]
        currentPage.onShow = this._originalOnShow
      }
    },
    async getHasSubscribeMet() {
      const {
        data: { data }
      } = await getHasSubscribe(undefined, false)
      if (data.step !== 2) {
        this.open()
      }
    },
    // 检查关注状态
    async checkSubscribeStatus() {
      try {
        const {
          data: { data, errCode }
        } = await getHasSubscribe(undefined, false)

        // step 为 2 表示未关注，其他状态表示已关注或不需要关注
        if (errCode === 0 && data.step && data.step === 2) {
          // 用户已关注，关闭弹窗
          this.onSubscribeSuccess()
        }
      } catch (error) {
        console.error('检查关注状态失败:', error)
      }
    },
    // 关注成功的处理
    onSubscribeSuccess() {
      this.stopPolling()
      this.show = false
      storageSetTodayIsUse('wechatServicePopup')

      // 显示关注成功提示
      uni.showToast({
        title: '关注成功',
        icon: 'success',
        duration: 2000
      })

      // 触发关注成功事件，通知父组件
      this.$emit('subscribe-success')
    },
    // 开始轮询检查关注状态
    startPolling() {
      this.stopPolling() // 先清除之前的定时器
      this.pollingCount = 0

      this.pollingTimer = setInterval(() => {
        this.pollingCount++

        // 达到最大轮询次数后停止
        if (this.pollingCount >= this.maxPollingCount) {
          this.stopPolling()
          return
        }

        this.checkSubscribeStatus()
      }, this.pollingInterval)
    },
    // 停止轮询
    stopPolling() {
      if (this.pollingTimer) {
        clearInterval(this.pollingTimer)
        this.pollingTimer = null
        this.pollingCount = 0
      }
    },
    onClose() {
      this.stopPolling()
      this.removePageLifecycleListener()
      this.show = false
      // 记录今天已经弹过此弹窗
      storageSetTodayIsUse('wechatServicePopup')
    },
    open() {
      // 检查今天是否已经弹过此弹窗
      if (storageGetTodayIsUse('wechatServicePopup')) {
        return
      }
      // 使用队列管理，确保认证弹窗优先显示
      this.realOpen()
    },
    realOpen() {
      this.show = true
    }
  }
}
</script>

<style lang="scss" scoped>
.popup-container {
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;
  align-items: center;
}

.main-content {
  position: relative;
  z-index: 1;
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
}

.main-image {
  display: block;
  width: 100%;
  height: auto;
}

.add-btn-container {
  position: absolute;
  bottom: 7%;
  z-index: 2;
  width: 100%;
  padding: 0 8%;
}

.add-btn-image {
  z-index: 10;
  display: block;
  width: 100%;
  height: auto;
}

.close-btn-container {
  position: absolute;
  right: 50%;
  bottom: 0%;
  z-index: 10;
  display: flex;
  width: 48rpx;
  height: 48rpx;
  transform: translateX(50%);
  align-items: center;
  justify-content: center;
}

.close-btn-image {
  width: 48rpx;
  height: 48rpx;
  object-fit: contain;
}

/* 小程序环境下的图片样式 */
.mp-image {
  display: block;
  border-radius: 0;
}
</style>
