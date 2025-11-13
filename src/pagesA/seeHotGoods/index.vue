<template>
  <div class="page-bg-f5">
    <div class="bg-f empty-auhtor-box flex align-items-center justify-content-center" @click="openFocus">
      <div></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Index',
  methods: {
    openFocus() {
      uni.navigateTo({
        url: '/pagesA/seeHotGoods/talent-new-manage'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.empty-auhtor-box {
  height: 354rpx;
}
</style>
