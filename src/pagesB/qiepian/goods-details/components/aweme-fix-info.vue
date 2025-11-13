<template>
  <div v-if="avatar && show" class="out-box">
    <div class="pl10 pr10 pt18 pb10">
      <div class="flex justify-content-space-between align-items-center">
        <img :src="avatar" class="avatar" alt="" />
        <img src="@cdn?74cebca0534b" style="width: 20rpx; height: 20rpx" alt="" @click="show = false" />
      </div>
      <div class="mt12 relative" @click="toPage">
        <img :src="cover" class="cover" alt="" />
        <div class="play-btn"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    avatar: {
      default: ''
    },
    cover: {
      default: ''
    },
    aweme_id: {
      default: ''
    }
  },
  data() {
    return {
      show: true
    }
  },
  methods: {
    toPage() {
      uni.navigateTo({
        url: `/pagesC/material/detail?aweme_id=${this.aweme_id}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.out-box {
  position: fixed;
  top: 50%;
  right: 0;
  width: 140rpx;
  background: #fff;
  border: 2rpx solid #e3e4e5;
  border-right: none;
  // height: 214rpx;
  border-radius: 20rpx 0 0 20rpx;
  box-shadow: 0 -2rpx 20rpx rgb(0 0 0 / 5%);
}

.avatar {
  width: 28rpx;
  height: 28rpx;
  border: 2rpx solid #f2f2f2;
  border-radius: 50%;
}

.cover {
  width: 120rpx;
  height: 148rpx;
  border-radius: 8rpx;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 36rpx;
  height: 40rpx;
  background: url('~@cdn?ab444f412aa7');
  background-size: cover;
  transform: translateX(-50%) translateY(-50%);
}
</style>
