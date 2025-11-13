<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="477"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="bg-f w-682 pt-46 pb-66 rounded-28 flex-center flex-direction-column">
      <div class="c333 fs44 font-weight-600 text-align-center">谈高佣</div>
      <div class="w-336 h-336 mt-48 rounded-20 flex-center" style="box-shadow: 0 0 11px 0 #00000012">
        <u-image :src="require('@cdn?8fe3a1dee499')" width="330rpx" height="330rpx"></u-image>
      </div>
      <div class="c999 fs24 mt-32">长按二维码联系蝉选</div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'CodePopup',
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
    }
  }
}
</script>

<style scoped lang="scss"></style>
