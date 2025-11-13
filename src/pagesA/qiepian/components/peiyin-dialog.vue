<template>
  <u-popup :show="show" mode="center" round="32rpx" duration="0" @close="close()">
    <div class="box flex flex-direction-column align-items-center justify-content-center p60">
      <div class="text-align-center fs32 font-weight-500 c000">即将跳转到第三方工具链接</div>
      <div class="flex align-items-baseline mt40">
        <div class="num-circle flex-shrink-0">！</div>
        <div class="c666 fs28 ml12">该工具不属于本平台服务范围，请您合法合理使用</div>
      </div>
      <div class="know-btn mt40" @click="goToPeiyin">我知道了</div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'BindDialog',
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
    },
    goToPeiyin() {
      this.close()
      uni.navigateTo({
        url: '/pagesA/qiepian/transit-peiyin'
      })
    },
    close() {
      this.$emit('close')
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  width: 606rpx;

  .num-circle {
    width: 30rpx;
    height: 30rpx;
    font-size: 20rpx;
    font-weight: 600;
    line-height: 30rpx;
    color: #fff;
    text-align: center;
    text-indent: 9rpx;
    background: #ff5628;
    border-radius: 50%;
  }

  .know-btn {
    width: 376rpx;
    height: 72rpx;
    font-size: 24rpx;
    line-height: 72rpx;
    color: #fff;
    text-align: center;
    background: #ff5628;
    border-radius: 16rpx;
    box-shadow: 0 10rpx 39rpx rgb(255 119 82 / 39.1%);
  }
}
</style>
