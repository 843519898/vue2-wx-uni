<template>
  <div class="bg-f mb24 br24 p24" @click="onClickDetail(item)">
    <div class="flex align-items-center justify-content-space-between">
      <div class="flex-center" :class="[showDesc ? '' : 'fill-image', 'flex-shrink-0']">
        <div style="border: 1rpx solid #ebedf0; border-radius: 50%" class="overflow-hidden">
          <u--image
            :src="item.author_avatar | cdnImgResize(56)"
            width="80rpx"
            height="80rpx"
            radius="50%"
          ></u--image>
        </div>
        <div :class="[showDesc ? '' : 'fill-image', 'flex-1', 'c000', 'fs28', 'font-weight-500', 'ml20']">
          {{ item.author_nickname }}
        </div>
      </div>
      <div style="width: 36rpx" class="flex-shrink-0" @click.stop="showDesc = !showDesc">
        <img v-if="showDesc" src="@cdn?4c7eea51b0b0" style="width: 36rpx; height: 36rpx" />
        <img v-else src="@cdn?484ac1cc44ea" style="width: 36rpx; height: 36rpx" />
      </div>
    </div>
    <div class="h-1 bg-[#EBEDF0] mt20"></div>
    <div class="flex mt24 justify-content-space-between">
      <div class="min-w-116">
        <div class="c999 fs22">总销售额</div>
        <div class="num-font-light color-[#202629] fs30">
          {{ getNumberSpecialShow(Math.floor(item.total_amount) / 100) }}
        </div>
      </div>
      <div class="min-w-116">
        <div class="c999 fs22">总订单数</div>
        <div class="num-font-light color-[#202629] fs30">{{ getNumberShow(item.total_order_count) }}</div>
      </div>
      <div class="min-w-116">
        <div class="c999 fs22">预估佣金</div>
        <div class="num-font-light color-[#202629] fs30">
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
  name: 'OrderAuthorItem',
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
      if (this.isFormPage === 'storeIndex') {
        trackEvent(
          do {
            if (this.isFormPage === 'storeIndex') {
              ;('StoreAnalysisAccountCard')
            } else if (this.isFormPage === 'GoodsIndex') {
              ;('GoodsAnalysisAccountCard')
            }
          },
          'Click',
          'LookAccountData'
        )
      }
      if (this.isFormPage === 'orderIndex') {
        trackEvent('IncomeAccountCard', 'Click', 'EnterAccountAnalysis')
      }
      uni.navigateTo({
        url: '/pagesB/goodsAnalysis/account-index?author_openid=' + item.id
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
