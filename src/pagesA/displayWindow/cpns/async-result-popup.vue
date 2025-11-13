<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    round="24rpx"
    @close="onClose"
  >
    <div class="w-540 flex flex-direction-column align-items-center pt32">
      <div class="c333 font-weight-600 fs32">{{ title }}</div>
      <div class="c999 fs24 mt-32 pl-24 pr-24 text-center">退出会取消橱窗商品同步</div>
      <div class="flex mt40 h-94 w-540" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c666 fs32" @click="onClose">{{ confirmLeft }}</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32 font-weight-500" @click="onFuncAgree">{{ confirmRight }}</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'AsyncResultPopup',
  props: {
    title: {
      type: String,
      default: () => '退出商品同步'
    },
    confirmLeft: {
      type: String,
      default: () => '取消'
    },
    confirmRight: {
      type: String,
      default: () => '确定'
    }
  },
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
    async onFuncAgree() {
      this.$emit('ok')
      this.onClose()
    }
  }
}
</script>

<style scoped></style>
