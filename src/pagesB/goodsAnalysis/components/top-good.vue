<template>
  <div>
    <div
      v-if="overTop"
      :style="{
        height: topFoldHeight + 'rpx',
        boxShadow: overTop && !overTimeBottom ? '0 3px 11px rgb(147 147 147 / 15%)' : 'none'
      }"
      class="top-card-fold flex w100p"
    >
      <div
        class="flex justify-content-center align-items-center flex-1"
        :style="{ filter: topIconFlag ? 'blur(4px)' : 'none' }"
      >
        <u--image :src="item.cover | cdnImgResize(58)" width="58rpx" height="58rpx" radius="8rpx"></u--image>
        <div class="c333 fs28 font-weight-600 ellipsis-1 ml22 pr20">
          {{ item.title }}
        </div>
      </div>
      <div style="width: 32rpx; height: 32rpx" class="flex mr30" @click="toggleTopFold">
        <img v-if="!topIconFlag" class="w100p h100p" src="@cdn?2e060cf312d0" alt="" />
        <img v-else class="w100p h100p" src="@cdn?9bd7f3a33e89" alt="" />
      </div>
    </div>
    <div :style="{ height: topUnFoldHeight + 'rpx' }" class="top-card-unfold">
      <div>
        <div class="flex">
          <div>
            <img style="width: 144rpx; height: 144rpx; border-radius: 20rpx" :src="item.cover" alt="" />
          </div>
          <div class="flex flex-direction-column flex-1 justify-content-space-between ml24">
            <div class="c333 fs28 font-weight-600 ellipsis-1">
              {{ item.title }}
            </div>
            <div class="c333 font-weight-600 num-font">
              <span class="fs24">¥</span>
              <span class="fs28">{{ getNumberShow(item.price / 100) }}</span>
            </div>
            <div class="flex justify-content-space-between align-items-center cff5628 nowrap">
              <div
                v-if="item.is_jx_product"
                style="height: 60rpx; background-color: #fff2f2"
                class="br8 flex-center pr12 pl12"
              >
                <span class="fs24 font-weight-400">蝉选高佣</span>
                <span class="ml8 fs28 num-font">{{ item.cos_ratio / 100 }}%</span>
              </div>
              <div v-else class="pt7 pb7 pl12 pr12 c666 fs24 br8 flex-center" style="background: #f5f5f5">
                <span>佣金比例</span>
                <span class="ml8 num-font">{{ item.cos_ratio / 100 }}%</span>
              </div>
              <div class="fs24 font-weight-400" @click="goToDetail(item)">查看详情&nbsp;></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROM_INDEX_INCOME, FROMINDEX_MINIPROGRAM_BOMB_LIST } from '@/utils/const/from-index'
import { trackEvent } from '../../../common/event'

export default {
  name: 'TopTitle',
  props: {
    topUnFoldHeight: {
      type: Number
    },
    topFoldHeight: {
      type: Number
    },
    overTop: {
      type: Boolean
    },
    overTimeBottom: {
      type: Boolean
    },
    item: {
      type: Object
    }
  },
  data() {
    return {
      topIconFlag: false
    }
  },
  methods: {
    getNumberShow,
    toggleTopFold() {
      this.topIconFlag = !this.topIconFlag
    },
    goToDetail({ product_id, product_url }) {
      trackEvent('GoodsAnalysisLookDetails', 'Click', 'LookGoodsDetails', '', {
        product_id: product_id
      })
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROM_INDEX_INCOME
        },
        {
          cover: product_url ?? ''
        }
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.top-card-unfold {
  padding: 32rpx 24rpx 0;
  background-color: #fff;
  box-sizing: border-box;
}

.top-card-fold {
  position: fixed;
  top: 0;
  z-index: 20000;
  display: flex;
  padding: 24rpx 32rpx;
  background-color: #fff;
  box-shadow: 0 3px 11px rgb(147 147 147 / 15%);
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
  //border-radius: 0 0 24rpx 24rpx;
}

.flex-reverse {
  flex-direction: row-reverse;
}
</style>
