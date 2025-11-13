<template>
  <view class="item bg-f br16 p24 relative" @click="onJumpLike">
    <view class="flex justify-content-space-between align-items-center mt8">
      <view class="fs28 c333 font-weight-500">带货偏好</view>
      <view class="flex align-items-center">
        <image :src="require('@cdn?f4becc8981f4')" style="width: 32rpx; height: 32rpx"></image>
        <text class="fs24 c999 ml8">修改标签</text>
      </view>
    </view>
    <view class="mt32 flex">
      <view class="fs24 c999 nowrap">带货方向</view>
      <view class="flex flex-flow-row-wrap">
        <view
          v-for="(item, index) in flatten(carryInfo[1] || [])"
          :key="index"
          class="carry-blue ml16 pt6 pb6 pl10 pr10 mb16"
          >{{ item }}</view
        >
      </view>
    </view>
    <view class="flex">
      <view class="fs24 c999 nowrap">带货喜好</view>
      <view class="flex flex-flow-row-wrap">
        <view v-for="(item, index) in carryInfo[2]" :key="index" class="carry-green ml16 pt6 pb6 pl10 pr10 mb16">{{
          item
        }}</view>
      </view>
    </view>
    <view class="flex">
      <view class="fs24 c999 nowrap">带货禁忌</view>
      <view class="flex flex-flow-row-wrap">
        <view v-for="(item, index) in carryInfo[3]" :key="index" class="carry-red ml16 pt6 pb6 pl10 pr10 mb16">{{
          item
        }}</view>
      </view>
    </view>
  </view>
</template>

<script>
import { flatten, hasPath } from 'ramda'

export default {
  name: 'CarryingPreference',
  props: {
    carryInfo: {
      type: Object,
      default: () => {
        return {
          1: [[], '']
        }
      }
    },
    author_id: {
      type: String,
      default: () => {
        return ''
      }
    }
  },
  methods: {
    hasPath,
    flatten,
    onJumpLike() {
      uni.navigateTo({
        url: `/pages_instool/instool/talent/like?author_id=${this.author_id}`,
        success: (res) => {
          // 通过eventChannel向被打开页面传送数据
          res.eventChannel.emit('acceptDataFromOpenerPage', this.carryInfo)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.item {
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .carry-blue {
    height: 44rpx;
    font-size: 24rpx;
    color: #4e84ff;
    background: #ecf5ff;
    border-radius: 8rpx;
  }

  .carry-green {
    height: 44rpx;
    font-size: 24rpx;
    color: #45bd0b;
    background: #eefff1;
    border-radius: 8rpx;
  }

  .carry-red {
    height: 44rpx;
    font-size: 24rpx;
    color: #ec2d2d;
    background: #ffeaea;
    border-radius: 8rpx;
  }
}
</style>
