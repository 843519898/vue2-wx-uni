<template>
  <u-popup :show="show" mode="center" :round="8" :safe-area-inset-bottom="false" @close="onClose">
    <div style="width: 600rpx" class="pt48 pl48 pr48">
      <div class="fs32 c333 font-weight-500 text-align-center">{{ obj.title }}</div>
      <div class="c333 fs28 pb48 border-bottom-1 pt16" style="white-space: pre-wrap">{{ obj.content }}</div>
      <div class="cff7752 fs32 flex-center" style="height: 96rpx" @click="onClose">{{ obj.confirmText }}</div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'TextDescPopup',
  data() {
    return {
      show: false,
      obj: {}
    }
  },
  methods: {
    onOpen(obj) {
      uni.hideTabBar()
      this.obj = obj
      this.show = true
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped></style>
