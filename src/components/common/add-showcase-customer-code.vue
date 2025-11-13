<template>
  <div class="pop-box">
    <u-popup
      :show="show"
      mode="center"
      :round="16"
      overlay
      :z-index="90079"
      :overlay-style="{ zIndex: 90075 }"
      :safe-area-inset-bottom="false"
      @close="onClose"
    >
      <view class="pages flex align-items-center justify-content-center flex-direction-column">
        <div class="px-48 pb-48 flex-center flex-col w-620 box-border">
          <div v-if="popupTitle" class="text-36 c-#1D2129 font-500" :class="{ mb32: !popupDesc }">
            {{ popupTitle }}
          </div>
          <div v-if="popupDesc" class="text-36 c-#1D2129 font-500 mb-32">{{ popupDesc }}</div>
          <img :show-menu-by-longpress="true" class="w-336 h-336" :src="qrcode" alt="" />
          <div v-if="!popupDesc" class="mt-32 text-24 c-#999">长按扫描或保存二维码，添加客服微信</div>
          <div class="mt-32 w-full">
            <div
              v-if="showSaveBtn"
              class="flex-center py-16 text-28 c-#fff font-500 bg-#FF5628 rounded-96 w-full"
              @click="saveQrCode"
            >
              保存二维码
            </div>
            <div v-else class="flex-center w-full text-28 text-#4E5969 text-center">{{ bottomDesc }}</div>
          </div>
        </div>
        <view class="image-close" @click="onClose"></view>
      </view>
    </u-popup>
  </div>
</template>

<script>
import { onSaveNetworkImage } from '@/utils/tools'

export default {
  name: 'CustomerServicePopup',
  props: {
    popupTitle: {
      type: String,
      default: '联系客服'
    },
    popupDesc: {
      type: String,
      default: ''
    },
    bottomDesc: {
      type: String,
      default: '长按二维码添加客服'
    },
    showSaveBtn: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      show: false,
      qrcode: ''
    }
  },
  methods: {
    onOpen(qrcode = 'https://cdn-static.chanmama.com/sub-module/static-file/6/1/f1bd8b9895') {
      this.qrcode = qrcode
      this.show = true
    },
    onClose() {
      this.show = false
    },
    saveQrCode() {
      onSaveNetworkImage(this.qrcode)
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  margin-top: 60rpx;
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?2bcb1a0d3e9a') no-repeat;
  background-size: cover;
}
</style>

<style lang="scss"></style>
