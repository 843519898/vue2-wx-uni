<template>
  <div class="no-content-popup">
    <u-popup :show="show" mode="center" :safe-area-inset-bottom="false" :close-on-click-overlay="false">
      <div class="flex justify-content-end pr14">
        <img src="@cdn?7d756c84b648" style="width: 334rpx; height: 174rpx" />
      </div>
      <div class="content pt60 pl55 pb100 relative">
        <div class="flex justify-content-space-between align-items-center">
          <div class="fs36 cfff">专属选品官</div>
        </div>
        <div class="cfff font-weight-bold mt10" style="font-size: 60rpx">每日为你甄选高佣爆品</div>
        <div class="flex mt40">
          <div class="flex align-items-center">
            <img src="@cdn?583d55cdf258" style="width: 36rpx; height: 36rpx" class="mt5" />
            <span class="fs32 font-weight-bold cfff ml16 opacity7">找品准</span>
          </div>
          <div class="flex align-items-center ml45">
            <img src="@cdn?583d55cdf258" style="width: 36rpx; height: 36rpx" class="mt5" />
            <span class="fs32 font-weight-bold cfff ml16 opacity7">佣金高</span>
          </div>
          <div class="flex align-items-center ml45">
            <img src="@cdn?583d55cdf258" style="width: 36rpx; height: 36rpx" class="mt5" />
            <span class="fs32 font-weight-bold cfff ml16 opacity7">出单快</span>
          </div>
        </div>
        <div class="flex justify-content-center">
          <div
            class="button flex align-items-center justify-content-center fs32 font-weight-bold mr55"
            @click="onJump"
          >
            免费获取
          </div>
        </div>
      </div>
      <div class="text-align-center mt50">
        <img src="@cdn?e78a480cbad7" style="width: 144rpx; height: 144rpx" @click="onClose" />
      </div>
    </u-popup>
  </div>
</template>

<script>
import { trackEvent } from '../../common/event'

export default {
  name: 'IndexSelectPopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      uni.hideTabBar()
      this.show = true
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    },
    onJump() {
      trackEvent('选品', '点击', '冷启动弹窗-获取小蝉同学')
      this.onClose()
      this.$emit('ok')
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  width: 682rpx;
  background: linear-gradient(360deg, #ff7b96 0%, #ff4d71 100%);
  border-radius: 28rpx;
}

.button {
  width: 322rpx;
  height: 104rpx;
  margin-top: 196rpx;
  color: #857635;
  background: #ffec94;
  border-radius: 52rpx;
}
</style>
