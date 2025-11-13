<template>
  <div class="pop-box">
    <u-popup
      :show="show"
      mode="center"
      :round="16"
      overlay
      :z-index="90079"
      :overlay-style="{ zIndex: 90075 }"
      @close="onClose"
    >
      <view class="pages flex align-items-center justify-content-center flex-direction-column" :style="{ width }">
        <template v-if="waiterData.title">
          <view class="fs36 font-weight-500 pl24 pr24">{{ waiterData.title }}</view>
          <u-image
            class="img"
            :src="waiterData.img"
            alt=""
            width="320rpx"
            height="320rpx"
            style="margin-top: 38rpx"
          ></u-image>
          <view class="fs24 c999 mt30">{{ waiterData.desc }}</view>
          <image
            :src="require('@cdn?b2b37785d944')"
            class="absolute"
            style="right: 0; bottom: 0; z-index: -1; width: 292rpx; height: 244rpx"
          />
        </template>
        <template v-else>
          <u-image class="mt34 img" :src="waiterData.img" alt="" width="250rpx" height="250rpx"></u-image>
          <view class="fs28 -bold mt30 text-align-center">
            <text>{{ waiterData.desc }}</text>
          </view>
        </template>
        <view class="image-close" @click="onClose"></view>
      </view>
    </u-popup>
  </div>
</template>

<script>
import { trackEvent } from '@/common/event'

export default {
  name: 'CustomerServicePopup',
  data() {
    return {
      show: false,
      waiterData: {}
    }
  },
  computed: {
    width() {
      return '70vw'
    },
    height() {
      return '50vh'
    }
  },
  methods: {
    onOpen(obj) {
      this.waiterData = obj ?? {
        title: '',
        img: require('@cdn?414e2b5041ca'),
        desc: '长按二维码联系专属微信客服'
      }
      this.show = true
      if (obj?.track) {
        trackEvent(obj.label, '点击', '需要高佣', '', obj.info)
      }
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  padding: 48rpx 0 59rpx;
  margin-top: 60rpx;
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}
</style>

<style lang="scss"></style>
