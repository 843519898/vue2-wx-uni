<!-- 带货商品分析 -->
<template>
  <div class="mt-28 px-24 py-34 box-border bg-gradient-to-b from-[#FF3A3B] to-[#FF6D54] rounded-24 cfff">
    <div class="flex-between">
      <div>
        <div class="fs22 opacity-70">橱窗商品数</div>
        <div class="font-500 fs28">{{ getNumberShow(product.product_store_cnt || 0) }}</div>
      </div>
      <div>
        <div class="fs22 opacity-70">出单商品数</div>
        <div class="font-500 fs28">{{ getNumberShow(product.product_order_cnt || 0) }}</div>
      </div>
      <div>
        <div class="fs22 opacity-70">平均客单价</div>
        <div class="font-500 fs28">{{ getNumberShow(round(product.avg_amount || 0)) }}</div>
      </div>
    </div>
    <div class="my-32 w-full h-1 bg-[rgba(255,255,255,0.34)]"></div>
    <template v-if="product.sales_top3.length > 0">
      <div class="font-600 fs28 cfff mb-24">销量最佳商品TOP{{ product.sales_top3.length }}</div>
      <div v-for="(item, index) in product.sales_top3" :key="index">
        <div class="flex mb-24">
          <div class="w-96 h-96 rounded-8 border-2 border-solid border-[#fff] box-border">
            <img :src="item.cover | cdnImgResize(96)" class="w-full h-full rounded-8" />
          </div>
          <div class="flex-1 ml-16 flex-column-between">
            <div class="ellipsis-1 font-600 fs28">{{ item.title }}</div>
            <div class="flex-between">
              <div class="flex-center">
                <div class="font-500 fs28">￥{{ item.price }}</div>
                <div v-if="item.activity_cos_ratio !== 0 || item.cos_ratio !== 0" class="ml-16 fs22 opacity-50">
                  {{ item.activity_cos_ratio !== 0 ? '蝉选高佣' : '公开佣金' }}
                  {{ item.activity_cos_ratio !== 0 ? item.activity_cos_ratio : item.cos_ratio }}%
                </div>
              </div>
              <div class="fs22 opacity-50">已售出 {{ getNumberShow(item.sales) }}</div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="flex-col flex-center fs28 cfff pt-20 pb-100">
        <img src="@cdn?a33c99bceee9" class="w-258 h-258" />
        <div class="mb-18">暂无数据，去添加爆品更快出单~</div>
        <u-button
          type="primary"
          shape="circle"
          color="#FFFFFF"
          :custom-style="{
            width: '192rpx',
            height: '64rpx',
            fontWeight: 500,
            color: '#FF634F',
            fontSize: '24rpx'
          }"
          @click="onClickButton"
        >
          添加爆品
        </u-button>
      </div>
    </template>
    <div v-if="!isHideCommission" class="flex-between mt-8 bg-#fff p-24 box-border rounded-20">
      <div class="c666 fs22">
        <div>橱窗有{{ goodsEstommission.canImproveProductsNum }}款商品有更高佣金</div>
        <div v-if="isRelease" class="mt-12">
          预估多赚
          <span class="fs28 font-700 cff5628 px-6">
            {{ getNumberShow(goodsEstommission.expectedImprovementIssues) }}
          </span>
          元
        </div>
      </div>
      <div
        class="bg-gradient-to-r from-[#ff8a54] to-[#ff4744] cfff w-192 h-64 flex-center rounded-32 font-500 fs24"
        @click="changeCommission"
      >
        去替换高佣
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow, round } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '@/common/event'
import { isRelease } from '@/utils/env'

export default {
  name: 'GoodsAnalysis',
  props: {
    product: {
      type: Object,
      default: () => {}
    },
    goodsEstommission: {
      type: Object,
      default: () => {}
    },
    douCurrent: {
      type: Object,
      default: () => {}
    },
    isFromHistory: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isRelease
    }
  },
  computed: {
    isHideCommission() {
      return this.goodsEstommission.canImproveProductsNum === 0 || this.isFromHistory
    }
  },
  methods: {
    getNumberShow,
    round,
    changeCommission() {
      reportWxEvent('valuationresultpage_click_changetohighercommission')
      trackEvent('Valuationresultpage', 'Click', 'Changetohighercommission')
      uni.navigateTo({
        url: `/pagesA/showcase/goods?access_id=${this.douCurrent?.access_id}`
      })
    },
    onClickButton() {
      reportWxEvent('valuationresultpage_click_explosiveaddition')
      trackEvent('Valuationresultpage', 'Click', 'Explosiveaddition')
      uni.reLaunch({
        url: '/pages/index/index'
      })
    }
  }
}
</script>
