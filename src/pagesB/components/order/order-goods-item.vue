<template>
  <div class="bg-f mb24 br24 p24" @click="onClickDetail(item)">
    <div class="flex">
      <div class="flex-shrink-0 relative" style="width: 144rpx" :class="showDesc ? '' : 'fill-image'">
        <u--image :src="item.cover | cdnImgResize(144)" width="148rpx" height="148rpx" radius="10rpx"></u--image>
      </div>
      <div class="flex-1 ml32 relative">
        <div :class="[showDesc ? '' : 'fill-image']">
          <div class="ellipsis-1 fs28 c000 font-weight-500">
            {{ item.title }}
          </div>
        </div>
        <div class="c333 fs30 font-weight-500 mt10">
          ¥
          <span class="num-font ml10">{{ item.price / 100 }}</span>
        </div>
        <div class="flex align-items-center mt16">
          <div
            v-if="item.is_jx_product"
            class="pl10 pr10 cff5628 fs20 br4 flex-center"
            style="background: #fff2f2"
            @click.stop="onClickRadio(item)"
          >
            <span>蝉选高佣</span>
            <span class="ml8 num-font">{{ item.cos_ratio / 100 }}%</span>
            <img
              v-if="item.cos_ratio_detail.length > 1"
              src="@cdn?c17538e7922c"
              style="width: 28rpx; height: 28rpx"
              class="ml4"
            />
          </div>
          <div v-else class="pl10 pr10 c999 fs20 br4 flex-center bg-[#f5f5f5]" @click.stop="onClickRadio(item)">
            <span>佣金比例</span>
            <span class="ml8 num-font">{{ item.cos_ratio / 100 }}%</span>
            <img
              v-if="item.cos_ratio_detail.length > 1"
              src="@cdn?492a8db7b8ed"
              style="width: 28rpx; height: 28rpx"
              class="ml4"
            />
          </div>
          <div v-if="item.has_higher_cos_ratio" class="ml10 flex-center" @click.stop="onJumpCommission(item)">
            <span class="cff5628 fs20">更高佣金</span>
            <img src="@cdn?a33a2de8a1a9" style="width: 28rpx; height: 28rpx" />
          </div>
        </div>
      </div>
      <div style="width: 36rpx" class="flex-shrink-0" @click.stop="showDesc = !showDesc">
        <img v-if="showDesc" src="@cdn?4c7eea51b0b0" style="width: 36rpx; height: 36rpx" />
        <img v-else src="@cdn?484ac1cc44ea" style="width: 36rpx; height: 36rpx" />
      </div>
    </div>
    <div class="h-1 bg-[#EBEDF0] mt20 mb20"></div>
    <div class="flex justify-content-space-between">
      <div class="min-w-116">
        <div class="c999 fs22">总销售额</div>
        <div class="color-[#202629] fs30 num-font-light">
          {{ getNumberSpecialShow(Math.floor(item.total_amount) / 100) }}
        </div>
      </div>
      <div class="min-w-116">
        <div class="c999 fs22">总订单数</div>
        <div class="color-[#202629] fs30 num-font-light">{{ getNumberShow(item.total_order_count) }}</div>
      </div>
      <div class="min-w-116">
        <div class="c999 fs22">预估佣金</div>
        <div class="color-[#202629] fs30 num-font-light">
          {{ getNumberSpecialShow(Math.floor(item.estimated_commission) / 100) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow, getNumberSpecialShow } from '@/utils/tools'
import { trackEvent } from '@/common/event'

export default {
  name: 'OrderGoodsItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    isFormPage: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      showDesc: true
    }
  },
  methods: {
    getNumberShow,
    getNumberSpecialShow,
    onClickDetail(item) {
      if (this.isFormPage === 'orderIndex') {
        trackEvent('IncomeGoodsCard', 'Click', 'EnterGoodstAnalysis')
      } else {
        trackEvent(
          do {
            if (this.isFormPage === 'storeIndex') {
              ;('StoreAnalysisGoodsCard')
            } else if (this.isFormPage === 'accountIndex') {
              ;('AccountAnalysisGoodsCard')
            }
          },
          'Click',
          'LookGoodsData'
        )
      }
      uni.navigateTo({
        url: '/pagesB/goodsAnalysis/good-index?product_id=' + item.product_id
      })
    },
    onJumpCommission({ product_id }) {
      // uni.navigateTo({
      //   url: `/pagesA/commission/index?keyword=${product_id}`
      // })
    },
    onClickRadio(item) {
      if (item.cos_ratio_detail.length > 1) {
        this.$emit('onClickRadio', item)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.fill-image {
  filter: blur(15rpx);
}
</style>
