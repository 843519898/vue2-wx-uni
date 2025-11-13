<template>
  <div class="page flex flex-direction-column justify-content-center align-items-center">
    <div class="c333 font-weight-600 fs30">点击下方按钮打开配音工具</div>
    <div class="to-btn mt120" @click="goMini">打开配音工具</div>
  </div>
</template>

<script>
export default {
  name: 'TransitPeiyin',
  methods: {
    async goMini() {
      const result = await wx.navigateToMiniProgram({
        appId: 'wx4c83ddd66b7e384e',
        path: '/pages/index/index?invite_code=LU9X13Q1'
      })
      console.log(result)
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  width: 100vw;
  height: 100vh;
}

.to-btn {
  width: 560rpx;
  height: 90rpx;
  font-size: 28rpx;
  font-weight: 500;
  line-height: 90rpx;
  color: #fff;
  text-align: center;
  background: #ff5628;
  border-radius: 16rpx;
  box-shadow: 0 5px 20px rgb(96 82 255 / 10%);
}
</style>
