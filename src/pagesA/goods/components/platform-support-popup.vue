<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @open="onOpen" @close="onClose">
    <view class="picker-body">
      <view class="picker-title">
        <text class="c333 fs36 font-weight-600">{{ title }}</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main">
        <view v-for="(item, index) in service_items" :key="index">
          <view v-if="item.title" style="height: 100rpx" class="mb30 flex align-items-center">
            <image
              :src="item.icon"
              style="height: 100%; max-width: 100rpx; min-width: 100rpx"
              mode="widthFix"
            ></image>
            <view class="flex flex-direction-column pr32 ml16">
              <text class="fs28 c333">{{ item.title }}</text>
              <text class="ellipsis-2 fs22 c999 mt8">{{ item.content }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import { cmmRoutes } from '@/routes'

export default {
  name: 'PlatformSupportPopup',
  props: {
    title: {
      type: String,
      default: ''
    },
    service_items: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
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
    },
    jumpClick(item) {
      if (item.service_type !== 9) return
      cmmRoutes.nav2_goods_commontMore({ url: item.url })
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  z-index: 9999;
  padding-top: 32rpx;

  .picker-title {
    padding-left: 32rpx;
    margin-bottom: 56rpx;
  }

  .picker-main {
    height: 1000rpx;
    padding-left: 32rpx;
    box-sizing: border-box;
  }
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
