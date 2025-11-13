<template>
  <view class="mt24">
    <detail-title title="商品详情" :title-style="{ color: '#999', fontSize: '28rpx', opacity: 0.66 }" />
    <template v-if="hasImage">
      <view v-for="(item, index) in imageList" :key="index" style="line-height: 0">
        <image :src="safariWebpCompatible(item)" style="width: 100%" mode="widthFix" lazy-load />
      </view>
    </template>
    <view v-else>
      <view class="box">
        <no-data-com title="暂无内容" />
      </view>
      <view class="w100p" style="height: 400rpx"></view>
    </view>
  </view>
</template>

<script>
import DetailTitle from './detail-title'
import { safariWebpCompatible } from '../../../utils/tools'

export default {
  name: 'GoodsImage',
  components: { DetailTitle },
  props: {
    introInfo: {
      type: Object,
      default: () => {}
    },
    isInJx: {
      type: Boolean,
      default: () => true
    },
    goodInfo: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    imageList() {
      if (this.isInJx) {
        return this?.introInfo?.desc_imgs ?? []
      } else {
        return this?.goodInfo?.cover ? [this.goodInfo.cover] : []
      }
    },
    hasImage() {
      return (this?.imageList?.length ?? 0) > 0
    }
  },
  methods: {
    safariWebpCompatible
  }
}
</script>

<style scoped lang="scss">
.box {
  padding: 24rpx 24rpx 62rpx;
  margin: 0 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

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
