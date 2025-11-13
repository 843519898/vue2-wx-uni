<template>
  <u-popup :show="show" mode="center" round="24rpx" :safe-area-inset-bottom="false">
    <view class="bg overflow-hidden" style="width: 610rpx; height: 536rpx">
      <view class="c333 font-weight-600 fs42 mt56 ml107">作业要求</view>
      <view class="c666 fs28 mt32 ml107">1、发布短视频，该商品挂小黄车；</view>
      <view class="c666 fs28 mt8 ml107">2、该商品挂车开播；</view>
      <view class="c666 fs28 mt8 ml107" style="width: 438rpx"
        >系统自动检测，两种方式选择1种完成即可， 完成作业需申样是同个抖音号。</view
      >
      <view class="btn cfff fs28 flex justify-content-center align-items-center mt50 ml180" @click.stop="onClose"
        >知道了</view
      >
    </view>
  </u-popup>
</template>

<script>
export default {
  name: 'WorkRequire',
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
    }
  }
}
</script>

<style scoped lang="scss">
.bg {
  background: linear-gradient(135deg, #fff 0%, #fffbfa 100%);

  .btn {
    width: 236rpx;
    height: 85rpx;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border-radius: 100px;
  }
}
</style>
