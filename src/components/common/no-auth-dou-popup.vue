<template>
  <view>
    <u-popup :show="show" mode="center" bg-color="transparent" :close-on-click-overlay="false" @close="onClose">
      <view class="popup-container">
        <view class="main-content">
          <!-- #ifdef H5 -->
          <img :src="mainImageSrc" class="main-image" @click="onAddDouyin" />
          <!-- #endif -->
          <!-- #ifndef H5 -->
          <u--image
            :src="mainImageUrl"
            width="750rpx"
            height="auto"
            class="main-image mp-image"
            mode="widthFix"
            @click="onAddDouyin"
          />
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
    <AuthDouPopup ref="authDouPopup" :z-index="10080" :parent-page="NO_AUTH_DOU" />
  </view>
</template>

<script>
import AuthDouPopup from '@/components/common/auth-dou-popup'
import { storageGetTodayIsUse, storageSetTodayIsUse } from '@/utils/storage'
import { trackEvent, reportWxEvent } from '@/common/event'
import { NO_AUTH_DOU } from '@/utils/const/parent-page'
import { convertCdnImageUrl } from '@/utils/tools'
import { queueManagement } from '@/utils/queue-management'

export default {
  components: { AuthDouPopup },
  data() {
    return {
      show: false,
      NO_AUTH_DOU,
      // H5环境使用原始@cdn路径
      mainImageSrc: require('@cdn?48222e5ad9e0'),
      closeBtnSrc: require('@cdn?f67507b45c9f'),
      // 小程序环境使用转换后的URL
      mainImageUrl: convertCdnImageUrl('@cdn?48222e5ad9e0'),
      closeBtnImageUrl: convertCdnImageUrl('@cdn?f67507b45c9f')
    }
  },
  methods: {
    onClose() {
      this.show = false
      uni.showTabBar()
      // 记录今天已经弹过此弹窗
      storageSetTodayIsUse('noAuthDouPopup')
      // 从队列中移除当前弹窗
      queueManagement.shiftQueue('no-auth-dou-popup')
      // 触发认证弹窗关闭事件
      uni.$emit('authPopupClosed')
    },
    open() {
      // 检查今天是否已经弹过此弹窗
      if (storageGetTodayIsUse('noAuthDouPopup')) {
        return
      }
      // 使用队列管理，确保认证弹窗优先显示
      queueManagement.pushQueue(['no-auth-dou-popup', this.realOpen, true])
    },
    realOpen() {
      const pages = getCurrentPages()
      const url = pages[pages.length - 1].route
      reportWxEvent('NoneAuthPopup')
      trackEvent(
        'NoneAuthPopup',
        'View',
        '',
        JSON.stringify({
          url
        })
      )
      this.show = true
    },
    onAddDouyin() {
      this.show = false
      // 点击添加抖音号也算作关闭，记录今天已经弹过
      storageSetTodayIsUse('noAuthDouPopup')
      // 从队列中移除当前弹窗
      queueManagement.shiftQueue('no-auth-dou-popup')
      // 触发认证弹窗关闭事件
      uni.$emit('authPopupClosed')
      this.$refs.authDouPopup.onOpen()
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
