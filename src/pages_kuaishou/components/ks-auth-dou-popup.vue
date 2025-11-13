<template>
  <view>
    <u-popup
      :show="show"
      round="24rpx"
      mode="center"
      :overlay-style="{
        zIndex: zIndex
      }"
      :z-index="zIndex"
      @close="onClose"
    >
      <view class="pl30 pr30 pt46 pb40 flex flex-direction-column justify-content-center align-items-center c333">
        <text class="fs36 font-weight-500 mb16 c1D2129">快手APP扫码授权</text>
        <view class="flex align-items-center justify-content-center flex-direction-column">
          <view class="c86909C fs24 mt10 text-align-center">请使用最新版本快手APP，扫码便于成功授权</view>
          <view v-if="!loading || isError" class="relative mt10">
            <image :src="`data:image/png;base64,${code_base_64}`" class="img-code"></image>
            <view
              v-if="authorizationExpirationTime <= 0 || isError"
              class="cover flex align-items-center justify-content-center"
            >
              <view>
                <u--image
                  :src="require('@cdn?45d269a3220f')"
                  width="90rpx"
                  height="90rpx"
                  @click="initTime"
                ></u--image>
              </view>
            </view>
          </view>
          <view v-else class="loading-box flex align-items-center justify-content-center">
            <u-loading-icon color="#FF7752" />
          </view>
        </view>
        <template v-if="!loading && !isError">
          <view v-if="authorizationExpirationTime > 0" class="c999 fs24"
            >{{ authorizationExpirationTime }}s后过期</view
          >
          <view v-else class="c999 fs24">二维码已过期</view>
        </template>

        <view class="fs24 c4E5969 mt30 pt-30 w-full text-center" style="border-top: 2rpx solid #ebedf0"
          >授权后您可以</view
        >
        <view class="bottom-box">
          <view class="flex justify-content-start">
            <image
              :src="require('@cdn?8139ed31aefd')"
              style="height: 32rpx; max-width: 32rpx; min-width: 32rpx"
            ></image>
            <view class="c666 fs20 ml16">同步快手账户的公开信息，包括头像、昵称、性别、地区、粉丝数、关注数</view>
          </view>
          <view class="flex mt24">
            <image
              :src="require('@cdn?8139ed31aefd')"
              style="height: 32rpx; max-width: 32rpx; min-width: 32rpx"
            ></image>
            <view class="c666 fs20 ml16">获取和更新快手账户的商品信息</view>
          </view>
          <view class="flex mt24">
            <image
              :src="require('@cdn?8139ed31aefd')"
              style="height: 32rpx; max-width: 32rpx; min-width: 32rpx"
            ></image>
            <view class="c666 fs20 ml16">获取快手账户的订单信息</view>
          </view>
        </view>
        <!-- #ifdef MP-WEIXIN -->
        <div
          style="width: 100%; height: 90rpx; background: #ff5628"
          class="flex align-items-center justify-content-center br42 fs28 cfff mt40"
          @click="onSave"
        >
          保存二维码
        </div>
        <!-- #endif -->
        <!-- #ifdef H5 -->
        <div
          style="width: 100%; height: 90rpx; background: #ff5628"
          class="flex align-items-center justify-content-center br42 fs28 cfff mt40"
        >
          请截图保存二维码
        </div>
        <!-- #endif -->
        <view class="image-close" @click="onClose"></view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import { douOpenCheck, openConnect } from '@/services/module/kuaishou'
import timeout from '@/utils/timeout'
import { onSaveImage, showToast } from '@/utils/tools'
import { clone } from 'ramda'
import showMixin from '@/mixins/show-status'
const authorizationExpirationTime = 250
export default {
  name: 'KuaishouAuthDouPopup',
  mixins: [showMixin],
  props: {
    parentPage: {
      type: Number,
      required: false
    },
    zIndex: {
      type: Number,
      required: false,
      default: 10075
    }
  },
  data() {
    return {
      show: false,
      code_base_64: '',
      state: '',
      loading: false,
      codeTs: null,
      promiseCb: null,
      errCode: 0,
      authorizationExpirationTime,
      intervalTime: null,
      workAwaitPromise: null,
      promiseState: null
    }
  },
  computed: {
    isError() {
      return this.errCode !== 0
    }
  },
  async onShow() {
    this.$forceUpdate()
    // 如果打开时定时器还开着，就继续请求接口
    await timeout(500)
    if (this.intervalTime) {
      this.workTime()
    }
  },
  beforeDestroy() {
    this.closeWorkTime()
  },
  methods: {
    async onOpen() {
      // 调用open会触发两次onOpen()
      this.openAuth()
      this.show = true
      return new Promise((resolve) => {
        this.promiseCb = resolve
      })
    },
    onClose({ isSuccess = false } = {}) {
      this.closeWorkTime()
      this.show = false
      this.promiseCb?.(isSuccess)
    },
    // 获取二维码
    async openAuth() {
      this.authorizationExpirationTime = clone(authorizationExpirationTime)
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await openConnect({ authorized_tiktok_number: this.parentPage })
        this.errCode = errCode
        if (this.isError) {
          uni.showModal({
            title: '提示',
            content: errMsg,
            showCancel: false
          })
          return
        }
        this.code_base_64 = data.code_base_64 ?? ''
        this.state = data?.state
        this.setWorkTime()
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    // 轮询检查
    async getOpenDou() {
      try {
        const { data } = await douOpenCheck({
          state: this.state,
          authorized_tiktok_number: this.parentPage
        })
        return data
      } catch (e) {
        console.log(e)
      }
    },
    // 设置轮训
    setWorkTime() {
      // 每次设置轮询前先判断是否有定时器执行 有则先清除
      this.closeWorkTime()

      this.authorizationExpirationTime = clone(authorizationExpirationTime)
      this.intervalTime = setInterval(() => {
        if (this.authorizationExpirationTime > 0) {
          this.authorizationExpirationTime--
          this.workTime()
        } else {
          this.closeWorkTime()
        }
      }, 1000)
    },
    closeWorkTime() {
      if (this.intervalTime) {
        clearInterval(this.intervalTime)
        this.intervalTime = null
      }
    },
    // 轮询
    async workTime() {
      if (this._isDestroyed) {
        this.closeWorkTime()
        return false
      }
      if (this._show_status_promise_) {
        await this._show_status_promise_
      }
      if (this.promiseState === 'Pending') return false
      this.promiseState = 'Pending'
      this.$forceUpdate()
      const res = await this.getOpenDou()
      this.workAwaitPromise = new Promise((resolve) => {
        setTimeout(() => {
          resolve()
        }, 1500)
      })
      this.workAwaitPromise.then((result) => {
        this.promiseState = 'Fulfilled' // 更新状态为 Fulfilled
      })

      this.errCode = res.errCode
      if (this.isError) {
        uni.showModal({
          title: '提示',
          content: res.errMsg,
          showCancel: false
        })
        // 轮询结果服务报异常则停止轮询 让用户主动重新获取
        this.closeWorkTime()
        return
      }
      if (res.data.result) {
        this.$emit('success', res.data.author_id)
        this.onClose({ isSuccess: true })
      }
    },
    // 初始化参数
    async initTime() {
      if (this.loading) return
      this.loading = true
      await this.openAuth()
    },
    onSave() {
      if (!this.code_base_64) {
        showToast('请等待图片加载')
      }
      if (this.authorizationExpirationTime > 0) {
        onSaveImage(this.code_base_64)
      } else {
        uni.showToast({
          title: '二维码已过期，请重新刷新二维码',
          icon: 'none'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.cover {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: rgb(255 255 255 / 90%);
}

.bottom-box {
  width: 558rpx;
  padding: 33rpx 39rpx;
  margin-top: 20rpx;
  background: #f9f9f9;
  border-radius: 16rpx;
}

.img-code {
  width: 320rpx;
  height: 320rpx;
}

.image-close {
  position: absolute;
  top: 40rpx;
  right: 40rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?0ab140cda14f') no-repeat;
  background-size: cover;
}

.loading-box {
  width: 160rpx;
  height: 160rpx;
}
</style>
