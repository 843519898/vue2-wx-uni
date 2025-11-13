<template>
  <div class="">
    <div class="flex justify-content-center relative" style="margin-top: 200rpx">
      <div>
        <div class="fs40 font-weight-600 c333 text-align-center">
          <div>关注服务号</div>
          <div>实时为您推送订单信息</div>
        </div>
        <div class="mt50" style="width: 460rpx; height: 460rpx">
          <u--image
            :src="require('@cdn?9b801d59d7e7')"
            :width="230"
            :height="230"
            style="width: 460rpx; height: 460rpx"
          ></u--image>
        </div>
        <div class="fs28 font-weight-400 c333 mt50 text-align-center">长按识别二维码，关注公众号</div>
      </div>
    </div>
    <div class="chan-box">
      <u--image
        :src="require('@cdn?c07fbcd50642')"
        :width="176"
        :height="257"
        style="width: 352rpx; height: 514rpx"
        alt=""
      ></u--image>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      promiseCb: null
    }
  },
  onLoad() {
    const pages = getCurrentPages()
    if (pages?.length > 1) {
      // #ifdef MP-WEIXIN
      const prevPage = pages[pages.length - 2]
      prevPage.setData({
        //直接给上移页面赋值
        backSuccessInfo: true
      })
      // #endif
    }
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('promiseCb', (promiseCb) => {
      this.promiseCb = promiseCb
    })
  },
  onUnload() {
    this.promiseCb?.()
  }
}
</script>

<style lang="scss" scoped>
.chan-box {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: -1;
}
</style>
