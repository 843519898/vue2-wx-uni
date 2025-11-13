<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    round="16rpx"
    :overlay-style="{
      zIndex: 11111
    }"
    :z-index="11112"
    close-on-click-overlay
    @close="onClose"
  >
    <div class="task-finish-popup flex flex-direction-column align-items-center relative">
      <img
        src="@cdn?0fe8da9314be"
        class="absolute"
        style="top: 32rpx; right: 32rpx; width: 24rpx; height: 24rpx"
        @click="onClose"
      />
      <img src="@cdn?4997479c0437" class="mt16" style="width: 324rpx; height: 310rpx" />
      <div class="c333 fs32 font-weight-500">任务完成</div>
      <div class="c999 fs24 mt13">恭喜你获得抽奖机会</div>
      <div class="cfff confirm flex justify-content-center align-items-center fs32 mt90" @click="returnLottery">
        去抽奖
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'TaskFinishPopup',
  props: {
    isTabBar: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      show: false,
      cb: null
    }
  },
  methods: {
    onOpen(cb = null) {
      this.show = true
      if (cb) {
        this.cb = cb
      }
    },
    onClose() {
      this.show = false
    },
    returnLottery() {
      this.onClose()
      if (this.cb) {
        this.cb()
        return
      }
      if (this.isTabBar) {
        uni.navigateTo({
          url: '/pages_activity/lottery/index'
        })
        return
      }
      uni.navigateBack({ delta: 1 })
    }
  }
}
</script>

<style scoped lang="scss">
.task-finish-popup {
  width: 574rpx;
  height: 658rpx;
  background: #fff;
  border-radius: 24rpx;

  .confirm {
    width: 300rpx;
    height: 80rpx;
    background: linear-gradient(111.51deg, #ffea9e -48.82%, #ff582a 100.43%);
    border-radius: 88rpx;
  }
}
</style>
