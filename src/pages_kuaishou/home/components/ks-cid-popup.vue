<template>
  <u-popup
    :show="showPopup"
    mode="center"
    bg-color="transparent"
    overlay-opacity="0.6"
    :close-on-click-overlay="false"
  >
    <view class="flex flex-col items-center">
      <img src="@cdn?feea773c0b8d" class="w-560 h-746" show-menu-by-longpress="true" />
      <img src="@cdn?001967b9555f" class="w-64 h-64 mt-48" @click="onClose" />
    </view>
  </u-popup>
</template>

<script>
import { trackEvent, reportWxEvent } from '@/common/event'
const KS_CID_LAUNCH = 10083

export default {
  name: 'KsCidPopup',
  props: {},
  data() {
    return {
      showPopup: false
    }
  },
  methods: {
    onOpen() {
      this.showPopup = true
      reportWxEvent('CIDPop-UpWindow')
      trackEvent('CIDPop-UpWindow', 'View', '', JSON.stringify({ channel_id: KS_CID_LAUNCH }))
    },
    onClose() {
      this.showPopup = false
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';
</style>
