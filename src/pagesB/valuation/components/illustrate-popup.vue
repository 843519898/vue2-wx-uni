<template>
  <div class="relative">
    <u-popup :show="show" mode="center" :round="28" :safe-area-inset-bottom="false" @close="onClose">
      <div class="bg-f br28 pt32 pb40 pl60 pr60" style="width: calc(70vw)">
        <div class="c333 fs44 font-weight-600 text-align-center">数据说明</div>
        <div class="c666 fs32 mt32">{{ text }}</div>
        <div
          style="height: 90rpx; background: #ff5628; box-shadow: 0 5px 20px rgb(96 82 255 / 10%)"
          class="flex align-items-center justify-content-center br16 cfff font-weight-600 fs28 mt40"
          @click="onClose"
        >
          我知道了
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'IllustratePopup',
  data() {
    return {
      show: false,
      text: ''
    }
  },
  methods: {
    onOpen(text) {
      this.text = text
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped></style>
