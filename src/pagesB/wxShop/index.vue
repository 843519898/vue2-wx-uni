<template>
  <div>
    <button class="bottom-button-1 mb18 cfff" @click="onSave">
      <span class="relative" style="top: -2rpx">确认添加</span>
    </button>
  </div>
</template>
<script>
export default {
  name: 'Index',
  methods: {
    onSave() {
      wx.openBusinessView({
        businessType: 'CreatorApplyments',
        queryString:
          'redirect_url=%2Fapplyments%2Fpages%2Fpromoter%2Findex&is_simple_register=1&is_from_promoter=1',
        extraData: {
          commissionType: 1,
          commissionRatio: 0,
          headSupplierAppid: 'wx19e769fa84930ffa'
        }
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
