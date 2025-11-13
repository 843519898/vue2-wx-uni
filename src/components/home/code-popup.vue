<template>
  <div class="no-content-popup">
    <u-popup
      :show="show"
      mode="center"
      :close-on-click-overlay="false"
      :z-index="zIndex"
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
              <div class="cfff fs24 pt10 pb10 br60 text-align-center chooseView" style="width: 162rpx">
                专属选品官
              </div>
              <div class="cfff" style="font-size: 56rpx">小蝉同学</div>
            </div>
          </div>
          <div class="w100p chooseView" style="height: 2rpx; margin-top: -30rpx"></div>
          <div class="mt90 pl100">
            <div class="flex align-items-center">
              <span class="br50p" style="width: 26rpx; height: 26rpx; background: #34c0b3"></span>
              <span class="cfff fs40 ml26">加入10w达人交流圈</span>
            </div>
            <div class="mt26 flex align-items-center">
              <span class="br50p" style="width: 26rpx; height: 26rpx; background: #34c0b3"></span>
              <span class="cfff fs40 ml26">帮你找专属高佣商品</span>
            </div>
            <div class="mt26 flex align-items-center">
              <span class="br50p" style="width: 26rpx; height: 26rpx; background: #34c0b3"></span>
              <span class="cfff fs40 ml26">免费带货技能培训</span>
            </div>
          </div>
          <div class="flex justify-content-center">
            <div
              class="bg-f flex align-items-center justify-content-center"
              style="width: 278rpx; height: 278rpx; margin-top: 78rpx; border-radius: 24rpx"
            >
              <u--image :src="address" width="129" height="129" />
            </div>
          </div>
          <div class="text-align-center cfff mt25">长按二维码联系小蝉同学</div>
        </div>
        <div class="text-align-center mt50">
          <img src="@cdn?e78a480cbad7" style="width: 144rpx; height: 144rpx" @click="onClose" />
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import background from '@dcloudio/uni-h5/src/core/view/components/editor/formats/background'

export default {
  name: 'CodePopup',
  props: {
    zIndex: {
      type: Number,
      default: 10099
    }
  },
  data() {
    return {
      show: false,
      address: ''
    }
  },
  methods: {
    background,
    onOpen(result, localUrl = '') {
      if (localUrl) {
        this.address = localUrl
      } else {
        this.address = result?.[0]?.preferenceOfficer?.address ?? require('@cdn?b1e1df33e168')
      }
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
