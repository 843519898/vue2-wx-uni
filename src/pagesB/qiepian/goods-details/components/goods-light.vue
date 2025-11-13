<template>
  <div v-if="isShowSellPoint(introInfo.sell_point)" class="details-card">
    <div class="flex justify-content-space-between">
      <div class="details-title">商品亮点</div>
      <div
        class="copy flex align-items-center justify-content-center fs26 font-weight-500 cff5628"
        @click="copyToClipboard(introInfo.sell_point)"
      >
        复制
      </div>
    </div>
    <div class="fs28 c333 mt30" style="white-space: pre-wrap">{{ introInfo.sell_point }}</div>
  </div>
</template>

<script>
import { copyToClipboard } from '@/utils/tools'

export default {
  name: 'GoodsLight',
  props: {
    introInfo: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  methods: {
    isShowSellPoint(value) {
      const reg = /^(.)\1*$/
      return value && value.length > 1 && !reg.test(value)
    },
    copyToClipboard
  }
}
</script>

<style lang="scss" scoped>
.copy {
  width: 88rpx;
  height: 46rpx;
  background: #f7f7f7;
  border-radius: 38rpx;
}
</style>
