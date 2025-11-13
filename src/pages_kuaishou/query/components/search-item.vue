<template>
  <view :id="exposureId + index" :class="['homeGoodsListRef' + index, 'demo-warter']" @click="onClickDetail">
    <u--image
      width="100%"
      height="339rpx"
      :src="item.cover | cdnImgResize(300)"
      radius="16rpx 16rpx 0 0"
    ></u--image>
    <view class="pt16 pl16 pb16 pr16">
      <view class="ellipsis-2 c333 fs28" style="min-height: 70rpx; line-height: 40rpx">
        <div
          v-if="
            hasPath(['high_ratio_group_info', 'original_ratio'], item)
              ? item.high_ratio_group_info.original_ratio
              : false
          "
          class="h-60 w-120 bg-gradient-to-r from-[#FFA086] to-[#FF5628] flex-center fs-24 cfff inline pt-3 pb-2 pl-6 pr-6 rounded-6 mr-8 font-weight-600"
        >
          高佣团
        </div>
        {{ item.title }}
      </view>
      <view class="fs24 c999 mt8">
        7日销量：{{ hasPath(['day7_volume'], item) ? getNumberShow(item.day7_volume) : '--' }}
      </view>
      <view class="cff7752 mt10">
        <text class="fs24">到手价</text>
        <text class="fs18 font-weight-bold ml5 mr5">¥</text>
        <text class="num-font fs36">
          {{ hasPath(['activity_price'], item) ? getNumberFloorShow(item.activity_price / 100) : '--' }}
        </text>
      </view>
      <div
        v-if="
          hasPath(['high_ratio_group_info', 'original_ratio'], item)
            ? item.high_ratio_group_info.original_ratio
            : false
        "
        class="h-46 rounded-tl-24 rounded-12 bg-gradient-to-r from-[#FFE0D5] to-[#FBE8DB] mt-18 flex relative"
      >
        <div
          class="rounded-tl-24 rounded-br-24 rounded-bl-12 bg-gradient-to-r from-[#FF9183] to-[#FF5628] w-160 flex-shrink-0 cfff fs-20 pl-10 flex align-items-center"
        >
          参团高佣<span class="num-font font-weight-600 ml-4">{{ item.high_ratio_group_info.target_ratio }}%</span>
        </div>
        <img src="@cdn?5702a0d9790c" class="w-60 h-60 absolute -bottom-2 left-130" />
        <div
          class="flex flex-1 align-items-center justify-content-end text-[#EA4542] fs-20 text-decoration-line-through pr-12"
        >
          原佣金{{ item.high_ratio_group_info.original_ratio }}%
        </div>
      </div>
      <view
        v-else
        class="item-bottom mt16 flex justify-content-space-between align-items-center font-weight-500 fs20 pl16 pr16"
        :class="item.jx_status === 2 ? 'cff7752' : 'c999'"
      >
        <view>
          <text>{{ item.jx_status === 2 ? '高佣' : '公开' }}</text>
          <text v-if="item.jx_status === 2" class="fs32 ml5 num-font">
            {{ hasPath(['activity_cos_ratio'], item) ? item.activity_cos_ratio : '--' }}
          </text>
          <text v-else class="fs32 ml5 num-font">{{ hasPath(['cos_ratio'], item) ? item.cos_ratio : '--' }}</text>
          <text>%</text>
        </view>
        <view>
          <text>赚</text>
          <text class="ml5">¥</text>
          <text v-if="item.jx_status === 2" class="fs32 num-font">
            {{ hasPath(['activity_cos_fee'], item) ? getNumberFloorShow(item.activity_cos_fee / 100) : '--' }}
          </text>
          <text v-else class="fs32 num-font">
            {{ hasPath(['cos_fee'], item) ? getNumberFloorShow(item.cos_fee / 100) : '--' }}
          </text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { hasPath } from 'ramda'
import { getNumberFloorShow, getNumberShow } from '@/utils/tools'
import { TrackExposure } from '@/utils/trackExposure'
import { isRelease } from '@/utils/env'

export default {
  name: 'SearchItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      required: true
    },
    showNewIndex: {
      type: Boolean,
      default: () => false
    },
    minHeight: {
      type: String,
      default: () => {
        return '0rpx'
      }
    },
    exposureId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      trackExposureInstance: null,
      isExposure: false,
      isRelease
    }
  },

  mounted() {
    setTimeout(this.trackExposure, 200)
  },
  beforeDestroy() {
    this?.trackExposureInstance?.dispose?.()
  },
  methods: {
    hasPath,
    getNumberFloorShow,
    getNumberShow,
    onClickDetail() {
      this.$emit('onClickDetail', this.item)
    },
    trackExposure() {
      const observerInstance = this.createIntersectionObserver()
      const opt = {
        observerInstance: observerInstance,
        observerTarget: `#${this.exposureId + this.index}`,
        keyItem: this.item,
        trackEvent: (list) => {
          // TODO list 合并上报
          this.$emit('goodsExposure', { item: this.item, index: this.index })
          this.trackExposureInstance?.disconnect()
        },
        visibleRatio: 0.7,
        stayTime: 1500,
        debugOption: {
          onlySuccess: true
        }
      }

      this.trackExposureInstance = new TrackExposure(opt)
      this.trackExposureInstance.track()
    }
  }
}
</script>

<style lang="scss" scoped>
.demo-warter {
  //margin-bottom: 24rpx;
  overflow: hidden;
  background-color: #fff;
  border-radius: 16rpx;
  //width: 339rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .item-bottom {
    height: 60rpx;
    background: #fff9f7;
    border-radius: 8px;
  }
}
</style>
