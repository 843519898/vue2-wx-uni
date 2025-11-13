<template>
  <view>
    <web-view :src="url" style="width: 100%"></web-view>
  </view>
</template>

<script>
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  data() {
    return {
      url: ''
    }
  },
  onShareAppMessage() {
    return {
      title: '【蝉选×逛逛】达人绑定通道，享受淘宝高佣带货',
      imageUrl: require('@cdn?5cc44afa2c4f'),
      path: `pages_activity/guangguang/index`
    }
  },
  onLoad() {
    this.url = getAppInlineH5Url() + '/wx/guangguang'
  }
}
</script>

<style lang="scss" scoped></style>
