<template>
  <view>
    <view class="item" :style="{ maxWidth: width }" @click="onClickDetail(item)">
      <view :class="type === 'mini' ? 'image-radius' : ''">
        <u--image :width="width" :height="width" radius="16rpx" :src="item.cover | cdnImgResize(100)"></u--image>
      </view>
      <view v-if="type === 'large'">
        <view class="item-title c666 fs24 mt16 mr16">{{ item.title }}</view>
        <view class="flex justify-content-space-between align-items-end">
          <view class="c666 fs22">
            <text class="fs20 font-weight-bold">¥</text>
            <text class="num-font">{{
              hasPath(['activity_cos_fee'], item) ? formatPenny(item.activity_cos_fee) : '--'
            }}</text>
          </view>
          <view v-if="isRelease" class="cff7752 ellipsis-1">
            <text class="fs20">赚</text>
            <text class="num-font fs20"
              >{{ hasPath(['activity_cos_ratio'], item) ? item.activity_cos_ratio : '--' }}%</text
            >
          </view>
        </view>
      </view>
      <view v-else class="flex pb16 mt8">
        <view
          class="price-button flex-1 cfff fs24 flex align-items-center justify-content-center overflow-hidden word-wrap"
        >
          <text class="font-weight-bold">¥</text>
          <text class="num-font relative" style="top: 5rpx">{{
            hasPath(['activity_cos_fee'], item) ? formatPenny(item.activity_cos_fee) : '--'
          }}</text>
        </view>
        <view
          v-if="isRelease"
          class="ratio-button flex-1 word-wrap cff7752 flex align-items-center justify-content-center"
        >
          <text class="fs22 font-weight-500">赚</text>
          <text class="num-font fs24 font-weight-bold relative" style="top: 5rpx"
            >{{ hasPath(['activity_cos_ratio'], item) ? item.activity_cos_ratio : '--' }}%</text
          >
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { hasPath } from 'ramda'
import { formatPenny } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { platformEnum } from '@/store/modules/platform'
import { isRelease } from '@/utils/env'

export default {
  name: 'Item',
  props: {
    from_index: {
      type: String,
      required: true
    },
    width: {
      type: String,
      default: () => {
        return '155rpx'
      }
    },
    // large放大版，，mini缩小版（内容）
    type: {
      type: String,
      default: () => {
        return 'large'
      }
    },
    item: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      isRelease
    }
  },
  methods: {
    onClickDetail({ product_id, cover }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: this.from_index
        },
        {
          cover: cover ?? ''
        },
        platformEnum.KUAISHOU
      )
    },
    hasPath,
    formatPenny
  }
}
</script>

<style lang="scss" scoped>
.item {
  overflow: hidden;
  border-radius: 8rpx;

  .image-radius {
    overflow: hidden;
    border-radius: 8rpx;
  }

  .item-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .price-button {
    height: 36rpx;
    background: #ff7752;
    border-radius: 8rpx 0 0 8rpx;
  }

  .ratio-button {
    height: 36rpx;
    background: #fff;
    border: 1rpx solid #ff7752;
    border-radius: 0 8rpx 8rpx 0;
  }
}
</style>
