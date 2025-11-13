<template>
  <view class="swiper-com">
    <swiper class="swiper" :indicator-dots="false" @change="onChange">
      <swiper-item>
        <view class="swiper-item">
          <image :src="require('@cdn?6bc061bfb603')" class="image-bg" />
          <u-grid :col="3" :border="false">
            <u-grid-item
              v-for="(item, index) in statisticalList.slice(0, 6)"
              :key="index"
              :index="index"
              bg-color="unset"
              :custom-style="{ padding: '60rpx 0 0 0' }"
            >
              <text class="grid-value cfff fs40 num-font">
                <text v-if="item.isDealWith && item.key !== 'refund_rate'" class="fs24 mr2">¥</text>
                {{ item.value }}
              </text>
              <text class="grid-name cffc6af fs24">{{ item.name }}</text>
            </u-grid-item>
          </u-grid>
        </view>
      </swiper-item>
      <swiper-item>
        <view class="swiper-item">
          <image :src="require('@cdn?6bc061bfb603')" class="image-bg" />
          <u-grid :col="3" :border="false">
            <u-grid-item
              v-for="(item, index) in statisticalList.slice(6, 10)"
              :key="index"
              :index="index"
              bg-color="unset"
              :custom-style="{ padding: '60rpx 0 0 0' }"
            >
              <text class="grid-value cfff fs40 num-font">
                <text v-if="item.isDealWith && item.key !== 'refund_rate'" class="fs24 mr2">¥</text>
                {{ item.value }}
              </text>
              <text class="grid-name cffc6af fs24">{{ item.name }}</text>
            </u-grid-item>
          </u-grid>
        </view>
      </swiper-item>
    </swiper>
    <view class="swiper-dots">
      <view class="swiper-dots-item" :class="{ actionDots: current === 0 }"></view>
      <view class="swiper-dots-item" :class="{ actionDots: current === 1 }"></view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'SwiperCom',
  props: {
    statisticalList: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {
      current: 0
    }
  },
  methods: {
    onChange(item) {
      this.current = item.detail.current
    }
  }
}
</script>

<style lang="scss" scoped>
.swiper-com {
  position: relative;

  .swiper {
    position: relative;
    left: 0;
    width: 100%;
    height: 426rpx;
    box-shadow: 0rpx 10rpx 100rpx -10rpx rgb(255 119 82 / 28%);

    .swiper-item {
      height: 378rpx;
      margin: 24rpx;
      background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
      border-radius: 16rpx;
      box-shadow: 0rpx 10rpx 100rpx -10rpx rgb(255 119 82 / 50%);

      .image-bg {
        position: absolute;
        top: 154rpx;
        right: 60rpx;
        width: 236rpx;
        height: 194rpx;
      }
    }
  }

  .swiper-dots {
    position: absolute;
    bottom: 40rpx;
    display: flex;
    width: 100%;
    flex-direction: row;
    justify-content: center;

    .swiper-dots-item {
      width: 8rpx;
      height: 8rpx;
      margin: 0 6rpx;
      background-color: rgb(255 255 255 / 30%);
      border-radius: 20rpx;
      transition: all 0.5s;
    }

    .actionDots {
      width: 16rpx;
      background-color: #fff;
    }
  }
}
</style>
