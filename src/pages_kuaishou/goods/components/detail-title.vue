<template>
  <view class="mt24">
    <view class="image-info flex align-items-center justify-content-center c666 mb24" :style="titleStyle">
      {{ title }}
    </view>
  </view>
</template>

<script>
export default {
  name: 'DetailTitle',
  props: {
    title: {
      type: String,
      required: true
    },
    titleStyle: {
      type: Object,
      default: () => {}
    }
  }
}
</script>

<style scoped lang="scss">
.image-info {
  &::before {
    display: block;
    width: 120rpx;
    height: 1rpx;
    margin-right: 16rpx;
    background: #ccc;
    content: '';
  }

  &::after {
    display: block;
    width: 120rpx;
    height: 1rpx;
    margin-left: 16rpx;
    background: #ccc;
    content: '';
  }
}
</style>
