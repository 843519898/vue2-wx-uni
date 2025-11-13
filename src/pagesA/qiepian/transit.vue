<template>
  <div class="page page-bg-f5">
    <div class="pt52 pl32 pr74 pb120">
      <div class="flex relative" style="align-items: stretch">
        <div>
          <div class="num-font num-circle flex-shrink-0">1</div>
          <div class="shu-line"></div>
        </div>
        <div class="ml16 flex-1">
          <div class="c333 fs30 font-weight-600 mt4">选好商品添加橱窗，并记住最新讲解时间</div>
          <div class="mt32 pb40">
            <img src="@cdn?f863b4813549" class="w100p" alt="" />
          </div>
        </div>
      </div>
      <div class="flex relative" style="align-items: stretch">
        <div>
          <div class="num-font num-circle flex-shrink-0">2</div>
        </div>
        <div class="ml16 flex-1">
          <div class="c333 fs30 font-weight-600 mt4">在百度网盘找到对应时间素材</div>
          <div class="mt32">
            <img src="@cdn?d4c003560e3e" class="w100p" alt="" />
          </div>
        </div>
      </div>
    </div>
    <div class="btn-box pl100 pr100">
      <div class="to-btn mt120" @click="goMini">打开网盘</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Transit',
  methods: {
    onLoad(query) {
      console.log(query)
      this.appId = query.appId
      this.path = decodeURIComponent(query.path)
      console.log('解码地址：')
      console.log(this.path)
    },
    data() {
      return {
        appId: 'wxdcd3d073e47d1742', // 百度云盘小程序 appId
        path: '/pages/netdisk_share/share?to=share&surl={1SZqRfWgkYgic-PYNwoQzHw}&pwd={4pm3}'
      }
    },
    goMini() {
      wx.navigateToMiniProgram({
        appId: this.appId,
        path: this.path
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  width: 100vw;

  .num-circle {
    width: 50rpx;
    height: 50rpx;
    font-size: 28rpx;
    line-height: 50rpx;
    color: #fff;
    text-align: center;
    background: #ff5628;
    border-radius: 50%;
  }

  .shu-line {
    width: 2rpx;
    height: calc(100% - 50rpx);
    margin-left: 24rpx;
    background: #ff5628;
  }

  .btn-box {
    position: fixed;
    right: 0;
    bottom: 100rpx;
    left: 0;
    background: #f5f5f5;

    &::before {
      position: absolute;
      right: 0;
      bottom: -100rpx;
      left: 0;
      width: 100%;
      height: 100rpx;
    }
  }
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
