<template>
  <view>
    <view v-if="topShow" class="top flex align-items-center justify-content-center" @click="goTop()">
      <img src="@cdn?150e78ba99f2" class="w-49 h-48" />
    </view>
  </view>
</template>

<script>
export default {
  name: 'ViewTop',
  props: {
    scrollTop: {
      type: Number,
      default: 0
    },
    threshold: {
      type: Number,
      default: 600
    },
    duration: {
      type: Number,
      default: () => 300
    }
  },
  data() {
    return {
      topShow: false
    }
  },
  methods: {
    topData(e) {
      //这个e直接是滚动时候的高度
      this.topShow = e > this.threshold
    },
    goTop() {
      uni.pageScrollTo({
        scrollTop: this.scrollTop,
        duration: this.duration
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.top {
  position: fixed;
  right: 30rpx;
  bottom: 20%;
  z-index: 999;
  width: 80rpx;
  height: 80rpx;
  line-height: 86rpx;
  text-align: center;
  background-color: rgba($color: #fff, $alpha: 80%);
  border: 1rpx solid #ddd;
  border-radius: 50%;
  animation: heart 0.3s;
  @keyframes heart {
    0% {
      right: -30rpx;
    }

    100% {
      right: 30rpx;
    }
  }
}
</style>
