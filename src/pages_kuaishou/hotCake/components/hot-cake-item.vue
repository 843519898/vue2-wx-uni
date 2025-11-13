<template>
  <div :id="`good-item-${index}`" class="relative mb24 flex items-center w-full" @click="onClickDetail(item)">
    <div
      v-if="showEdit && isEditStatus"
      class="w-56 h-200 box-border mr-20 flex items-center"
      @click.stop="selectChangeItem"
    >
      <!-- <template v-if="item.shelf_status === 0 && item.promotion_status === 2"> -->
      <img v-if="item.is_select" class="w-36 h-36" src="@cdn?d096184e5e25" alt="" />
      <img v-else class="w-36 h-36" src="@cdn?113b26cc9b7e" alt="" />
      <!-- </template> -->
      <!-- <img v-else class="w-36 h-36" src="@cdn?6fb66676248f" alt="" /> -->
    </div>
    <div class="goods pt20 relative" :style="{ width: goodWidth }">
      <img
        v-if="index === 0"
        :src="require('@cdn?2f480de69686')"
        class="absolute"
        style="top: 0; left: 24rpx; z-index: 1; width: 42rpx; height: 48rpx"
      />
      <img
        v-if="index === 1"
        :src="require('@cdn?7333195bbf3e')"
        class="absolute"
        style="top: 0; left: 24rpx; z-index: 1; width: 42rpx; height: 48rpx"
      />
      <img
        v-if="index === 2"
        :src="require('@cdn?305f01dfa1f2')"
        class="absolute"
        style="top: 0; left: 24rpx; z-index: 1; width: 42rpx; height: 48rpx"
      />
      <div
        v-if="item.recommend_reason"
        class="type-top pl24 pr24 flex align-items-center ml24 mr24 mb20 pt10 pb10"
      >
        <img src="@cdn?f899801e4347" style="width: 44rpx; height: 44rpx" />
        <div class="fs24 ml16" style="color: #584532">{{ item.recommend_reason }}</div>
      </div>
      <div class="pt4 pl24 pr24 pb24">
        <div class="flex">
          <u--image
            :src="item.product_cover | cdnImgResize(120)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="ml24 flex flex-direction-column flex-1">
            <div style="max-width: 378rpx">
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.product_name }}</div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ getNumberShow(item.activity_price || item.price) }}</span>
              </div>
            </div>
            <div class="flex mt36">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ item.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >{{ item.activity_cos_ratio || item.cos_ratio }}%</span
                >
              </div>
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                赚
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >¥{{ item.activity_cos_fee || item.cos_fee }}</span
                >
              </div>
            </div>
            <div class="flex align-items-center nowrap mt12" @click.stop="onJumpVolume(item)">
              <span class="fs26 c666 mr8"
                >{{ itemText
                }}<span class="font-weight-600 c333 fs28 ml8">{{
                  item.volume > 0 ? getNumberShow(item.volume) : '-'
                }}</span></span
              >
              <div :style="{ width: chartWidth, height: '74rpx' }">
                <uni-ec-canvas
                  v-if="hasPath(['daily_data'], item)"
                  :key="index"
                  ref="uni-ec-canvas"
                  :force-use-old-canvas="forceUseOldCanvas"
                  class="uni-ec-canvas flex-1"
                  :canvas-id="'uni-ec-canvas'"
                  :ec="setData(item)"
                  style="height: 74rpx"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option'

import { formatNumber, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { addFav, delFav } from '@/services/module/collect'
import { hasPath } from 'ramda'
import { addRecStoreGoods } from '@/services/module/store'
import { FROMINDEX_KUAISHOU_RANK } from '@/pages_kuaishou/const/from-index'
import { SOURCE_POSITION_RANK_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { platformEnum } from '@/store/modules/platform'
import { isRelease } from '@/utils/env'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'HotCakeItem',
  components: {
    uniEcCanvas
  },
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
    },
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
      is_fav: this.item.is_fav,
      isRelease
    }
  },
  computed: {
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    },
    goodWidth() {
      // #ifdef H5
      return this.showEdit && this.isEditStatus ? '92%' : '100%'
      // #endif
      return '-webkit-fill-available'
    },
    chartWidth() {
      return this.showEdit && this.isEditStatus ? '160rpx' : '200rpx'
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    selectChangeItem() {
      // if (this.item.shelf_status === 0 && this.item.promotion_status === 2) {
      this.selectChange(this.item)
      // }
    },
    setData({ daily_data } = {}) {
      return echartOption(daily_data, '#FF8260', 'volume')
    },
    onClickDetail({ product_id, product_cover }) {
      this.$emit('itemClickDetail')
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROMINDEX_KUAISHOU_RANK,
          source_position: SOURCE_POSITION_RANK_CARD_TO_DETAIL
        },
        {
          cover: product_cover ?? ''
        },
        platformEnum.KUAISHOU
      )
    },
    onJumpVolume(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_KUAISHOU_RANK,
          isFromVolume: true
        },
        {
          cover: item.product_cover ?? ''
        },
        platformEnum.KUAISHOU
      )
    }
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
