<template>
  <div>
    <u-overlay :show="show">
      <div class="w-100vw h-100vh flex-center flex-direction-column">
        <div
          class="w-638 rounded-28 flex items-center flex-direction-column"
          style="background: linear-gradient(180deg, #ffd3c7 0%, #fff 34.96%)"
        >
          <div class="text-[#111111] fs48 font-weight-600 mt64">联系客服</div>

          <u-image :src="require('@cdn?2c10dada0209')" width="336rpx" height="336rpx" class="mt48" />
          <div class="text-#999 text-24 mb-78 mt-16">长按二维码联系客服</div>
        </div>

        <img src="@cdn?de23eb8f593a" class="w-80 h-80 mt-30" @click="onClose" />
      </div>
    </u-overlay>
  </div>
</template>

<script>
export default {
  name: 'KefuPopup',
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
