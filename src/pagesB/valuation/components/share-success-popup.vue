<template>
  <div class="relative">
    <u-popup
      :show="show"
      mode="center"
      :round="28"
      :close-on-click-overlay="false"
      :safe-area-inset-bottom="false"
      bg-color="transparent"
      @close="onClose"
    >
      <div
        class="rounded-28 pt-64 pb-120 pl-60 pr-60 w-640 box-sizing-border-box"
        style="background: linear-gradient(180deg, #ffd3c7 0%, #fff 34.96%)"
      >
        <div class="text-[#111111] fs48 font-weight-600 text-align-center">恭喜你！解锁成功</div>
        <div class="fs25 c333 mt-50 text-align-center">
          扫码<span class="cff5628 font-weight-500">添加导师</span><br />
          1v1为你<span class="cff5628 font-weight-500">深度诊断</span>
        </div>
        <div class="flex-center mt-74">
          <div class="br16 bg-f w-336 h-336 flex-center" style="box-shadow: 0 0 11px 0 rgb(0 0 0 / 7%)">
            <u-image :src="require('@cdn?ffd61200eb8a')" width="330rpx" height="330rpx"></u-image>
          </div>
        </div>
      </div>
      <div class="flex-center mt30">
        <img src="@cdn?c097dff970d6" class="w-80 h-80" @click="onClose" />
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'ShareSuccessPopup',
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

<style lang="scss" scoped></style>
