<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    round="24rpx"
    @close="onClose"
  >
    <div class="w-682 flex flex-direction-column align-items-center pt32">
      <div class="c333 font-weight-600 fs32">高佣活动时限</div>
      <div class="c666 fs32 mt32 pl48 pr48" style="line-height: 26px">
        高佣活动到期时间：{{ detailInfo.date }}，剩余{{ detailInfo.day }}天。到期后商品佣金将变为公开佣金。
      </div>
      <div class="mt32 fs32 c666 pl48 pr48" style="line-height: 26px">
        你也可以查看相似高佣商品，获取稳定的高佣收益
      </div>
      <div class="flex mt40 h-94 w-682" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c999 fs32" @click="onClose">知道了</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32" @click="onFuncAgree">查看相似高佣</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'ActivityTimePopup',
  data() {
    return {
      show: false,
      detailInfo: {}
    }
  },
  methods: {
    onOpen(obj) {
      this.detailInfo = obj
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onFuncAgree() {
      uni.navigateTo({
        url: `/pagesA/goods/similar?product_id=${this.detailInfo.product_id}`
      })
      this.onClose()
    }
  }
}
</script>

<style scoped></style>
