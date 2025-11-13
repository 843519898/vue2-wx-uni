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
    <div class="w-540 bg-#FFF rounded-16 relative flex flex-col items-center justify-center pt-48 pb-40">
      <img src="@cdn?ae0bf7f3bf36" class="w-40 h-40 absolute top-24 right-24" @click="onClose" />
      <div class="text-#1D2129 text-36 font-500 mt-32">验证失败</div>
      <div class="text-#4E5969 text-28 mt-32">
        当前微信号与蝉选账号不匹配，请使<br />用正确的微信号<span class="text-primary">登录蝉选验证</span>
      </div>
      <u-button
        type="primary"
        color="#FF5628"
        shape="circle"
        :custom-style="{
          width: '460rpx',
          height: '80rpx',
          fontWeight: '500',
          marginTop: '48rpx',
          fontSize: '32rpx'
        }"
        @click="getFunc"
        >我知道了</u-button
      >
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'ErrorLimitPopup',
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
    async getFunc() {
      this.onClose()
      this.$emit('ok')
    }
  }
}
</script>

<style scoped lang="scss"></style>
