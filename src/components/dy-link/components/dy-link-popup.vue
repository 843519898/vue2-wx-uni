<template>
  <div>
    <u-popup
      :show="show"
      mode="center"
      :safe-area-inset-bottom="false"
      :close-on-click-overlay="false"
      round="24rpx"
      z-index="99999"
      :overlay-style="{ zIndex: 99998 }"
      @close="onClose"
    >
      <div class="flex align-items-center flex-direction-column pt48 pl58 pr59 pb48 relative">
        <img src="@cdn?42b6c367a2ff" class="w-418 h-52" />
        <div class="flex mt52">
          <img src="@cdn?a484e81690af" class="w-274 h-326" />
          <img src="@cdn?4facefdecfe4" class="w-274 h-326 ml18" />
        </div>
        <div class="c666 fs32 mt32 leading-[52rpx] w-566 mb40">
          复制抖音商品/视频链接后，蝉选将自动识别商品。开启功能选品更轻松！
        </div>
        <u-button
          type="primary"
          color="#FF5628"
          :custom-style="{
            width: '566rpx',
            borderRadius: '16rpx',
            fontWeight: '600'
          }"
          @click="onFuncButton()"
          >立即开启
        </u-button>
        <img
          src="@cdn?21875d99a803"
          class="w-80 h-80 absolute bottom-[-128rpx] left-1/2"
          style="transform: translateX(-50%)"
          @click="onClose"
        />
      </div>
      <dy-agree-popup ref="dyAgreePopupRef" @ok="onClose"></dy-agree-popup>
    </u-popup>
  </div>
</template>

<script>
import { uSwitchSetConfig } from '../../../services/module/user'
import DyAgreePopup from './dy-agree-popup'

export default {
  name: 'DyLinkPopup',
  components: { DyAgreePopup },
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
    onFuncButton() {
      this.$refs.dyAgreePopupRef.onOpen()
    }
  }
}
</script>

<style scoped></style>
