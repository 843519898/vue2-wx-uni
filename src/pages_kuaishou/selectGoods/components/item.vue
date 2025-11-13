<template>
  <view :id="domId" :class="['homeGoodsListRef' + index, 'demo-warter', 'relative']" @click="onClickDetail(item)">
    <div class="h-339">
      <u--image
        width="100%"
        height="339rpx"
        :src="item.cover | cdnImgResize(300)"
        radius="16rpx 16rpx 0 0"
      ></u--image>
    </div>
    <div
      v-if="showEdit && isEditStatus"
      class="w-72 h-72 absolute left-0 top-0 flex-center"
      @click.stop="selectChangeItem"
    >
      <!-- <template v-if="item.shelf_status === 0 && item.promotion_status === 2"> -->
      <img v-if="item.is_select" class="w-36 h-36" src="@cdn?d096184e5e25" alt="" />
      <img v-else class="w-36 h-36" src="@cdn?113b26cc9b7e" alt="" />
      <!-- </template> -->
      <!-- <img v-else class="w-36 h-36" src="@cdn?6fb66676248f" alt="" /> -->
    </div>
    <div v-if="item.stock_num === 0" class="absolute top-0 left-0 w-full h-339 rounded-t-16 bg-[rgba(0,0,0,0.2)]">
      <image :src="require('@cdn?d43213267893')" class="w-188 h-166 absolute bottom-0 right-0" />
    </div>
    <view class="pt16 pl16 pb16 pr16">
      <view class="ellipsis-2 text-24 leading-40 font-500" :class="item.stock_num === 0 ? 'caaa' : 'c333'">
        <span>{{ item.title }}</span>
      </view>
      <div class="flex justify-between text-24 nowrap">
        <div class="flex items-center" :class="item.stock_num === 0 ? 'caaa' : 'text-#333'">
          <span class="text-#727A8F">到手价</span>
          <span class="text-22 ml-6 mr-4">¥</span>
          <span class="num-font font-500">
            {{ hasPath(['activity_price'], item) ? getNumberFloorShow(item.activity_price / 100) : '--' }}
          </span>
        </div>
        <div class="flex items-center text-20" :class="item.stock_num === 0 ? 'caaa' : 'text-#AAAABA'">
          7日销量：{{ hasPath(['day7_volume'], item) ? getNumberShow(item.day7_volume) : '--' }}
        </div>
      </div>
      <div class="bg-#F1F1F5 h-1 mt-12"></div>
      <div
        v-if="
          hasPath(['high_ratio_group_info', 'original_ratio'], item)
            ? item.high_ratio_group_info.original_ratio
            : false
        "
        class="mt-16 h-40 rounded-4 relative flex items-center pl-12"
      >
        <img src="@cdn?cecf1ab3fea0" class="h-40 w-48 absolute left-100" />
        <div class="text-20 text-#fff relative z-10">
          <span class="relative -top-2">参团高佣</span>
          <span class="num-font text-24 font-600 ml-6"
            >{{
              hasPath(['high_ratio_group_info', 'target_ratio'], item)
                ? item.high_ratio_group_info.target_ratio
                : '--'
            }}%</span
          >
        </div>
        <div
          class="absolute w-152 h-36 top-2 right-2 bottom-2 flex justify-center items-center text-20"
          :class="item.jx_status === 2 ? 'text-#FF5628' : 'text-#4E5969'"
        >
          <div class="z-10 relative">
            <span class="text-decoration-line-through"
              >原佣金{{
                hasPath(['high_ratio_group_info', 'original_ratio'], item)
                  ? item.high_ratio_group_info.original_ratio
                  : '--'
              }}%</span
            >
          </div>
          <img src="@cdn?8e9c48bb8100" class="absolute h-36 w-152 top-0 right-0 bottom-0" />
        </div>
      </div>
      <div
        v-else
        class="mt-16 h-40 rounded-4 relative flex items-center pl-12"
        :class="item.jx_status === 2 ? 'bg-#FF5628' : 'bg-#F2F3F5'"
      >
        <div class="text-20" :class="item.jx_status === 2 ? 'text-#fff' : 'text-#4E5969'">
          <span class="relative -top-2">{{ item.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}</span>
          <span class="num-font text-24 font-600 ml-6">{{ isActivityRatio(item) }}%</span>
        </div>
        <div
          class="absolute w-152 h-36 top-2 right-2 bottom-2 flex justify-center items-center text-20"
          :class="item.jx_status === 2 ? 'text-#FF5628' : 'text-#4E5969'"
        >
          <div class="z-10 relative">
            <span class="mr-2">赚</span>
            <span class="font-600 ml-4 mr-4">¥</span>
            <span v-if="item.jx_status === 2" class="text-24 num-font font-600">{{
              hasPath(['activity_cos_fee'], item) ? isActivityFee(item) : '--'
            }}</span>
            <span v-else class="text-24 num-font font-600">{{
              hasPath(['cos_fee'], item) ? isActivityCosFee(item) : '--'
            }}</span>
          </div>
          <img src="@cdn?8e9c48bb8100" class="absolute h-36 w-152 top-0 right-0 bottom-0" />
        </div>
      </div>
    </view>
  </view>
</template>

<script>
import { hasPath } from 'ramda'
import { getImageInfo, getNumberFloorShow, getNumberShow } from '@/utils/tools'
import { isRelease } from '@/utils/env'

export default {
  name: 'Item',
  inject: ['selectChange'],
  props: {
    item: { type: Object },
    idPrefix: { type: String },
    index: { type: Number },
    showEdit: {
      type: Boolean,
      default: () => false
    },
    isEditStatus: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      nodesImgList: [],
      isRelease
    }
  },
  computed: {
    domId() {
      return this.idPrefix + this.index
    }
  },
  methods: {
    hasPath,
    isActivityRatio(item) {
      return item.is_demo === 1 ? '??' : item.jx_status === 2 ? item.activity_cos_ratio : item.cos_ratio
    },
    isActivityFee(item) {
      return item.is_demo === 1 ? '?' : getNumberFloorShow(item?.activity_cos_fee / 100)
    },
    isActivityCosFee(item) {
      return item.is_demo === 1 ? '?' : getNumberFloorShow(item.cos_fee / 100)
    },
    selectChangeItem() {
      // if (this.item.shelf_status === 0 && this.item.promotion_status === 2) {
      this.selectChange(this.item)
      // }
    },
    onClickDetail() {
      this.$emit('onClickDetail', this.item)
    },
    getNumberFloorShow,
    getNumberShow
  }
}
</script>

<style scoped lang="scss">
.demo-warter {
  //margin-bottom: 24rpx;
  overflow: hidden;
  background-color: #fff;
  border-radius: 16rpx;
  //width: 339rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.similar-line {
  width: 100rpx;
  height: 1rpx;
  background: #e9e9e9;
}
</style>
