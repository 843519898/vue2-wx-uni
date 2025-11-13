<template>
  <div>
    <u-overlay :show="show">
      <div class="w-100vw h-100vh flex-center flex-direction-column">
        <u-image :src="require('@cdn?c63b3d3d4b27')" width="640rpx" height="700rpx" class="mt48" @click="goPlus" />
        <img src="@cdn?de23eb8f593a" class="w-80 h-80 mt-30" @click="onClose" />
      </div>
    </u-overlay>
  </div>
</template>

<script>
export default {
  name: 'JoinPlusPopup',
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
    goPlus() {
      uni.navigateTo({
        url: `/pages_activity/promotion-competition/plus`
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
