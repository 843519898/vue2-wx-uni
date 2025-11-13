<template>
  <u-popup :show="show" round="24rpx" mode="center" :close-on-click-overlay="false" @close="onClose">
    <div class="w-686 bg-f rounded-32 relative pb-40">
      <img src="@cdn?4d8d6fbcf809" class="w-36 h-36 absolute right-32 top-32" @click="onClose" />
      <div class="c333 font-weight-500 fs-32 pt-40 text-align-center">提示</div>
      <div class="text-align-center c666 fs-32 mt-60 leading-[60px] mb-70">
        小程序暂时不支持实名认证，请打开<br />
        蝉选APP或网站完成认证
      </div>
      <u-button
        type="primary"
        color="#FF5628"
        :custom-style="{
          width: '566rpx',
          height: '90rpx',
          borderRadius: '16rpx',
          fontWeight: '600'
        }"
        @click="show = false"
        >我知道了</u-button
      >
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'NoFacePopup',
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
    onConfirm() {
      uni.navigateTo({
        url: this.value
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
