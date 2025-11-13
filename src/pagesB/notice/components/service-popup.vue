<template>
  <div class="no-content-popup">
    <u-popup
      :show="show"
      mode="center"
      :close-on-click-overlay="false"
      z-index="10099"
      :custom-style="{ background: 'transparent' }"
    >
      <div class="pt30">
        <div class="content pl38 pr38 pb48 relative">
          <div class="flex align-items-end top-view">
            <img
              class="absolute"
              src="@cdn?bbb92e143a94"
              style="top: 20px; left: 10px; width: 184rpx; height: 184rpx"
            />
            <div style="width: 272rpx; height: 250rpx" />
            <div class="pb20">
              <div class="cfff fs24 pt10 pb10 br60 text-align-center chooseView" style="width: 142rpx">
                专属客服
              </div>
              <div class="cfff" style="font-size: 46rpx">小蝉同学</div>
            </div>
          </div>
          <div class="w100p chooseView" style="height: 2rpx; margin-top: -30rpx"></div>
          <div class="flex justify-content-center">
            <div
              class="bg-f flex align-items-center justify-content-center"
              style="width: 278rpx; height: 278rpx; margin-top: 78rpx; border-radius: 24rpx"
            >
              <u--image
                src="https://cdn-static.chanmama.com/sub-module/static-file/7/b/01edd3af02"
                width="129"
                height="129"
              />
            </div>
          </div>
          <div class="text-align-center cfff mt50">长按二维码联系小蝉同学</div>
        </div>
        <div class="text-align-center mt50">
          <img src="@cdn?e78a480cbad7" style="width: 144rpx; height: 144rpx" @click="onClose" />
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'ServicePopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  width: 640rpx;
  background: linear-gradient(360deg, #ff4d71 0%, #ff5959 100%);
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
