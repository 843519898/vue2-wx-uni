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
      <div class="c333 font-weight-600 fs40">无库存提醒</div>
      <div class="mt26 fs30 c666 pl48 pr48" style="line-height: 26px">
        商家正在紧急备货中，目前暂无库存，您确定还要添加到小清单吗？
      </div>
      <div class="flex mt40 h-94 w-682" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c999 fs32" @click="onClose">取消</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32" @click="onConfirmAddUser">确定</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'NoInventoryTipPopup',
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
    onConfirmAddUser() {
      this.$emit('onConfirmAddUser')
      this.onClose()
    }
  }
}
</script>

<style scoped></style>
