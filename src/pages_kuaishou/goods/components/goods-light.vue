<template>
  <div v-if="isShowSellPoint(introInfo.content)" class="details-card">
    <div class="flex justify-content-space-between">
      <div class="details-title">商品亮点</div>
      <div
        class="copy flex align-items-center justify-content-center fs26 font-weight-500 cff5628"
        @click="copyToClipboardText(introInfo.content)"
      >
        复制
      </div>
    </div>
    <div class="fs28 c4E5969 mt30" style="white-space: pre-wrap">{{ introInfo.content }}</div>
    <copy-link-popup ref="copyLinkPopupRef"></copy-link-popup>
  </div>
</template>

<script>
import { copyToClipboard } from '@/utils/tools'
import CopyLinkPopup from '@/components/dy-link/copy-link-popup.vue'
import { getProductSellingPoint } from '@/services/module/kuaishou'

export default {
  name: 'GoodsLight',
  components: { CopyLinkPopup },
  props: {
    dataInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      introInfo: {}
    }
  },
  watch: {
    dataInfo: {
      deep: true,
      handler() {
        if (this.dataInfo.product_id && !this.loaded) {
          this.loaded = true
          this.getGoodsLight()
        }
      }
    }
  },
  methods: {
    async getGoodsLight() {
      try {
        const { activity_id, pre_activity_id, product_id } = this.dataInfo
        const {
          data: { data, errCode }
        } = await getProductSellingPoint({ product_id, pre_activity_id, activity_id })
        if (errCode === 0) {
          this.introInfo = data
        }
      } catch (error) {
        console.log(error)
      }
    },
    isShowSellPoint(value) {
      const reg = /^(.)\1*$/
      return value && value.length > 1 && !reg.test(value)
    },
    copyToClipboardText(text) {
      this.$refs.copyLinkPopupRef.onOpen(text)
    }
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
