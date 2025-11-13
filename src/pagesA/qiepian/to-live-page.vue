<template>
  <div class="to-live-page flex flex-direction-column justify-content-center align-items-center">
    <div class="c333 font-weight-600 fs30">点击下方按钮打开直播</div>
    <div class="to-btn mt120" @click="toLive">打开直播</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      openPath: ''
    }
  },
  onLoad(option) {
    if (option.path) {
      this.openPath = decodeURIComponent(option.path)
    }
  },
  methods: {
    toLive() {
      console.log(this.openPath)
      uni.navigateToMiniProgram({
        shortLink: this.openPath
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.to-live-page {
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
  border-radius: 8rpx;
  box-shadow: 0 5px 20px rgb(96 82 255 / 10%);
}
</style>
