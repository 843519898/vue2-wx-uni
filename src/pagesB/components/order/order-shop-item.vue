<template>
  <div class="bg-f mb24 br24 p24" @click="onClickDetail(item)">
    <div class="flex">
      <div
        class="flex-shrink-0 relative br10 flex-center"
        style="width: 110rpx; height: 110rpx; border: 1rpx solid #ebedf0"
        :class="showDesc ? '' : 'fill-image'"
      >
        <cmm-image
          :src="item.cover | cdnImgResize(105)"
          width="108rpx"
          height="108rpx"
          border-radius="10rpx"
        ></cmm-image>
      </div>
      <div class="flex-1 ml32 relative">
        <div :class="[showDesc ? '' : 'fill-image']">
          <div class="ellipsis-1 fs28 c000 font-weight-500">
            {{ item.shop_title }}
          </div>
        </div>
        <div class="mt32">
          <span class="c999 fs24 font-weight-500">商家体验分</span>
          <span class="ml4 fs24 num-font-light cff5628">{{ item.shop_score }}</span>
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
        <div class="c333 fs30 num-font-light">
          {{ getNumberSpecialShow(Math.floor(item.total_amount) / 100) }}
        </div>
      </div>
      <div class="min-w-116">
        <div class="c999 fs22">总订单数</div>
        <div class="c333 fs30 num-font-light">{{ getNumberShow(item.total_order_count) }}</div>
      </div>
      <div class="min-w-116">
        <div class="c999 fs22">预估佣金</div>
        <div class="c333 fs30 num-font-light">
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
  name: 'OrderShopItem',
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
      if (this.isFormPage === 'accountIndex') {
        trackEvent('AccountAnalysisStoreCard', 'Click', 'LookStoreData')
      }
      if (this.isFormPage === 'orderIndex') {
        trackEvent('IncomeStoreCard', 'Click', 'EnterStoreAnalysis')
      }
      uni.navigateTo({
        url: '/pagesB/goodsAnalysis/store-index?shop_id=' + item.shop_id
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.fill-image {
  filter: blur(15rpx);
}
</style>
