<template>
  <div class="no-content-popup">
    <u-popup
      :show="show"
      mode="center"
      :close-on-click-overlay="true"
      z-index="10099"
      :custom-style="{ background: 'transparent' }"
      @close="onClose"
    >
      <div class="pt30">
        <div class="content pl38 pr38 pb48 relative">
          <div class="flex align-items-end top-view">
            <img
              class="absolute"
              src="@cdn?bbb92e143a94"
              style="top: 20px; left: 10px; width: 184rpx; height: 184rpx"
            />
            <div style="width: 220rpx; height: 180rpx" />
            <div style="padding-bottom: -5rpx">
              <div class="cfff opacity8" style="font-size: 32rpx">小蝉同学</div>
            </div>
          </div>
          <div class="flex justify-content-center font-weight-600 cfff" style="font-size: 52rpx">
            添加后回复“获取素材”
          </div>
          <div class="w100p chooseView" style="height: 2rpx; margin-top: 50rpx"></div>
          <div class="flex justify-content-center">
            <div
              class="bg-f flex align-items-center justify-content-center"
              style="width: 278rpx; height: 278rpx; margin-top: 78rpx; border-radius: 24rpx"
            >
              <u-image :src="address" width="129" height="129" />
            </div>
          </div>
          <div class="text-align-center flex flex-direction-column cfff mt25">
            <span>长按二维码</span>
            <span>联系小蝉同学</span>
          </div>
        </div>
        <!--        <div class="text-align-center mt50">-->
        <!--          <img src="@cdn?e78a480cbad7" style="width: 144rpx;height: 144rpx" @click="onClose">-->
        <!--        </div>-->
      </div>
    </u-popup>
  </div>
</template>

<script>
import background from '@dcloudio/uni-h5/src/core/view/components/editor/formats/background'

export default {
  name: 'DetailPopup',
  data() {
    return {
      show: false,
      address: require('@cdn?7abd76211235')
    }
  },
  methods: {
    background,
    onOpen() {
      uni.hideTabBar()
      this.show = true
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    },
    onItem() {
      console.log(1)
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  width: 75vw;
  background: linear-gradient(138.2deg, #ff5959 15.18%, #ff4d71 98.54%, #ff4d71 98.54%);
  border-radius: 28rpx;
}

.top-view {
  transform: translateY(-60rpx);
}

.chooseView {
  background: rgb(255 255 255 / 20%);
}

.no-content-popup ::v-deep .u-transition {
  z-index: 10099 !important;
}
</style>
