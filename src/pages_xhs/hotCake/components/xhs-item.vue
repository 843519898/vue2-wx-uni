<template>
  <div :id="`good-item-${index}`" class="relative mb24 flex items-center w-full">
    <div class="goods pt20 relative" :style="{ width: goodWidth }">
      <img
        v-if="index === 0"
        :src="require('@cdn?65934051c850')"
        class="absolute"
        style="top: 70rpx; left: 32rpx; z-index: 1; width: 34rpx; height: 34rpx"
      />
      <img
        v-else-if="index === 1"
        :src="require('@cdn?69f43d6eef87')"
        class="absolute"
        style="top: 70rpx; left: 32rpx; z-index: 1; width: 34rpx; height: 34rpx"
      />
      <img
        v-else-if="index === 2"
        :src="require('@cdn?95ad37afb220')"
        class="absolute"
        style="top: 70rpx; left: 32rpx; z-index: 1; width: 34rpx; height: 34rpx"
      />
      <div
        v-else
        class="absolute c86909C text-28"
        style="top: 70rpx; left: 40rpx; z-index: 1; width: 34rpx; height: 34rpx"
      >
        {{ index + 1 }}
      </div>
      <div class="pt4 pl24 pr24 pb24 flex flex-col">
        <div class="flex pb-20 ml-70">
          <u-avatar size="128rpx" class="flex-shrink-0" :src="item.author_avatar"></u-avatar>
          <div class="ml24 flex flex-direction-column flex-1 justify-center">
            <span class="c333 fs32">{{ item.author_name }}</span>
            <span class="c4E5969 fs24 mt-8">粉丝数：{{ getNumberShow(item.fans_num) }}</span>
          </div>
        </div>
        <div class="flex pt-32 justify-between pl-50 pr-40" style="border-top: 1rpx solid #ebedf0">
          <div class="flex flex-col">
            <span class="c86909C fs24">上榜次数</span>
            <span class="c333 fs30 font-weight-500 mt-4">{{ item.ranking_times }}次</span>
            <span v-if="current === 0" class="c333 fs30 font-weight-500 mt-4">-</span>
          </div>
          <div class="flex flex-col">
            <span class="c86909C fs24">带货场次</span>
            <span class="c333 fs30 font-weight-500 mt-4">{{ item.recent_sale_live_count }}次</span>
            <span v-if="current === 0" class="c333 fs30 font-weight-500 mt-4">-</span>
          </div>
          <div class="flex flex-col">
            <span class="c86909C fs24">场均销售额</span>
            <div class="flex items-center mt-4">
              <span class="c333 fs30 font-weight-500">{{ getNumberShow(item.sale_amount_avg) }}</span>
            </div>
            <span v-if="current === 0" class="c86909C fs24 mt-4"
              >近30天
              <span class="ml4 fs24" :class="item.grow_up_rate > 0 ? 'cF42727' : 'c15b9b0'">
                {{ item.grow_up_rate > 0 ? '+' : '' }}{{ item.grow_up_rate }}%
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatNumber, getNumberShow } from '@/utils/tools'
import { hasPath } from 'ramda'

export default {
  name: 'XhsItem',
  inject: ['selectChange'],
  props: {
    item: {
      type: Object,
      default: () => {
        return {}
      }
    },
    index: {
      type: Number,
      default: () => 0
    },
    current: {
      type: Number,
      default: () => 0
    },
    itemText: {
      type: String,
      default: () => ''
    },
    currentTabs: {
      type: Number,
      default: () => 0
    }
  },
  data() {
    return {}
  },
  computed: {
    goodWidth() {
      return '-webkit-fill-available'
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath
  }
}
</script>

<style lang="scss" scoped>
.type-top {
  background: rgb(254 182 125 / 10%);
  border-radius: 12rpx;
}

.goods {
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.hot-goods {
  background: rgb(216 216 216 / 10%);
  border-radius: 16rpx;
}

.flat-button {
  width: 166rpx;
  height: 72rpx;
  border: 2rpx solid rgb(189 189 189 / 40%);
  border-radius: 36rpx;
}

.add-button {
  width: 166rpx;
  height: 72rpx;
  background: #ff5628;
  border-radius: 36rpx;
}

.item-label {
  color: #ff5628;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}

.item-no-label {
  color: #666;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}

.aweme-bg {
  position: absolute;
  top: 16rpx;
  bottom: 16rpx;
  left: 16rpx;
  z-index: 100;
  width: 82rpx;
  height: 82rpx;
  background: rgb(0 0 0 / 20%);
  border-radius: 16rpx;
}
</style>
