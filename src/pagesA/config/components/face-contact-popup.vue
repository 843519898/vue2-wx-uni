<template>
  <u-popup :show="show" round="24rpx" mode="center" :close-on-click-overlay="false" @close="onClose">
    <div class="w-540 bg-f rounded-32 relative pb-66">
      <img src="@cdn?4d8d6fbcf809" class="w-36 h-36 absolute right-32 top-32" @click="onClose" />
      <div class="c333 font-weight-500 fs-36 pt-46 text-align-center">联系客服</div>
      <div class="flex-center mt-40">
        <u-image :src="require('@cdn?03af39887b16')" width="360rpx" height="360rpx"></u-image>
      </div>
      <div class="c333 fs-28 mt-30 text-align-center">长按二维码联系客服</div>
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'FaceContactPopup',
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
