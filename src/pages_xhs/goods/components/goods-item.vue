<template>
  <div
    :id="`good-item-${item.product_id}`"
    class="relative mb24 flex items-center w-full"
    @click="onClickDetail(item)"
  >
    <div class="goods relative" :style="{ width: goodWidth }">
      <div class="pl24 pr24 pb24">
        <div class="flex flex-1 w-full">
          <u--image
            :src="item.product_cover | cdnImgResize(120)"
            width="184rpx"
            height="184rpx"
            radius="16rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="ml24 flex flex-col justify-between w-full">
            <div class="w-full">
              <div class="ellipsis-2 fs24 font-weight-500 c1D2129">{{ item.product_name }}</div>
              <div class="flex mt16">
                <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                  {{ item.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}
                  <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                    >{{ item.activity_cos_ratio || item.cos_ratio }}%</span
                  >
                </div>
                <div class="item-label2 flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                  多赚<span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                    >¥{{ item.activity_cos_fee || item.cos_fee }}</span
                  >/单
                </div>
              </div>
            </div>

            <div class="flex align-items-center nowrap" @click.stop="onJumpVolume(item)">
              <div class="fs24 c1D2129 font-weight-500 mr-16">
                ¥<span class="ml4">{{ getNumberShow(item.activity_price || item.price) }}</span>
              </div>
              <span class="fs20 cAAAABA mr16"
                >{{ itemText
                }}<span class="font-weight-600 cAAAABA fs20 ml8">{{
                  item.volume > 0 ? getNumberShow(item.volume) : '-'
                }}</span></span
              >
              <div :style="{ width: chartWidth, height: '40rpx' }">
                <uni-ec-canvas
                  v-if="hasPath(['daily_data'], item)"
                  :key="item.product_id"
                  ref="uni-ec-canvas"
                  :force-use-old-canvas="forceUseOldCanvas"
                  :canvas-id="'uni-ec-canvas'"
                  :ec="setData(item)"
                  style="height: 40rpx"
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
import echartOption from '../../chart-config/home/line-chart-option.js'
import { formatNumber, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { hasPath } from 'ramda'
import { FROMINDEX_XHS_RANK } from '@/pages_xhs/const/from-index'
import { SOURCE_POSITION_RANK_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { platformEnum } from '@/store/modules/platform'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'GoodsItem',
  components: {
    uniEcCanvas
  },
  props: {
    item: {
      type: Object,
      default: () => {
        return {}
      }
    },
    itemText: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {}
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
      return '100%'
      // #endif
      return '-webkit-fill-available'
    },
    chartWidth() {
      // #ifdef H5
      return '108rpx'
      // #endif
      return '100%'
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    setData({ daily_data } = {}) {
      return echartOption(daily_data, '#FF8260', 'volume', false)
    },
    onClickDetail({ product_id, product_cover }) {
      this.$emit('itemClickDetail')
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROMINDEX_XHS_RANK,
          source_position: SOURCE_POSITION_RANK_CARD_TO_DETAIL
        },
        {
          cover: product_cover ?? ''
        },
        platformEnum.XIAOHONGSHU
      )
    },
    onJumpVolume(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_XHS_RANK,
          isFromVolume: true
        },
        {
          cover: item.product_cover ?? ''
        },
        platformEnum.XIAOHONGSHU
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
  background: linear-gradient(265deg, rgb(255 247 241 / 50%) -14.93%, rgb(255 224 213 / 50%) 89.95%);
  border: 1rpx solid #ffd9cc;
  border-radius: 4rpx;
}

.item-label2 {
  color: #111;
  background: linear-gradient(263deg, rgb(255 221 245 / 50%) -15.13%, rgb(255 223 223 / 50%) 91.92%);
  border: 1rpx solid #ffd9cc;
  border-radius: 4rpx;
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
