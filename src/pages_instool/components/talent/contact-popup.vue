<template>
  <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
    <view class="picker-body">
      <view class="picker-title">
        <text class="c333 fs36 font-weight-600">联系方式</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main pr24">
        <view class="flex mt50 fs28 align-items-center">
          <view class="c666" style="min-width: 200rpx">联系方式</view>
          <text class="c333">{{ contactInfo.contact }}</text>
          <img
            v-if="contactInfo.contact"
            class="ml4"
            :src="require('@cdn?360ef959f704')"
            style="width: 28rpx; height: 28rpx"
            @click.stop="copyToClipboard(contactInfo.contact)"
          />
        </view>
        <view class="flex mt32 fs28">
          <view class="c666" style="min-width: 200rpx">收货手机号</view>
          <text class="c333">{{ contactInfo.receive_phone }}</text>
        </view>
        <view class="flex mt32 fs28">
          <view class="c666" style="min-width: 200rpx">收货姓名</view>
          <text class="c333">{{ contactInfo.receive_name }}</text>
        </view>
        <view class="flex mt32 fs28">
          <view class="c666" style="min-width: 200rpx">收货地区</view>
          <text class="c333">{{ contactInfo.receive_region }}</text>
        </view>
        <view class="flex mt32 fs28">
          <view class="c666" style="min-width: 200rpx">收货详细地址</view>
          <text class="c333">{{ contactInfo.receive_address }}</text>
        </view>
      </scroll-view>
      <view class="picker-footer safe-area-inset-bottom">
        <view class="cancel-btn" @click="onSubmit">一键复制</view>
      </view>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import { copyToClipboard } from '@/utils/tools'

export default {
  name: 'ContactPopup',
  data() {
    return {
      show: false,
      contactInfo: {}
    }
  },
  methods: {
    copyToClipboard,
    onOpen(contactInfo) {
      this.contactInfo = contactInfo
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onSelect(item) {
      this.curSelectId = item.key
    },
    onSubmit() {
      const text = `
联系方式 ${this.contactInfo.contact}
收货手机号 ${this.contactInfo.receive_phone}
收货姓名 ${this.contactInfo.receive_name}
收货地区 ${this.contactInfo.receive_region}
收货详细地址 ${this.contactInfo.receive_address}`
      copyToClipboard(text)
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-title {
  padding-left: 32rpx;
  margin-bottom: 24rpx;
}

.picker-body {
  z-index: 9999;
  padding-top: 32rpx;

  .picker-main {
    height: 800rpx;
    padding-left: 32rpx;
    margin-bottom: 140rpx;
    box-sizing: border-box;

    .active {
      color: $primary-color;
    }

    .picker-main-icon {
      margin: -10rpx 22rpx 0 0;
    }
  }

  .picker-footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding-top: 18rpx;
    background: #fff;
    box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

    .cancel-btn {
      width: 702rpx;
      height: 85rpx;
      margin: 0 auto;
      margin-bottom: 20rpx;
      line-height: 85rpx;
      color: #fff;
      text-align: center;
      background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      border-radius: 43rpx;
    }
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
