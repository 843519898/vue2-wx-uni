<template>
  <div>
    <div class="w-260 h-340 relative rounded-24 overflow-hidden" @click="goGoodsDetail">
      <img :src="goodsInfo.cover | cdnImgResize(260)" class="w-260 h-340" />
      <div class="w-full h-full absolute left-0 top-0 bg-gradient-to-b from-[rgba(0,0,0,0.01)] to-[#000]">
        <div class="cfff pt-200 pl-28 box-border">
          <div class="font-600 fs24">高佣 {{ goodsInfo.cos_ratio }}%</div>
          <div v-if="isRelease" class="c-[rgba(255,255,255,0.5)] fs20">
            赚<span class="num-font ml-8">{{ goodsInfo.cos_fee / 100 }}</span>
          </div>
          <div class="bg-[rgba(255,255,255,0.3)] w-fit px-10 py-2 fs20 rounded-40 mt-14">
            <span class="c-[rgba(255,255,255,0.5)]">30日销售</span>
            <span class="ml-8">{{ getNumberShow(goodsInfo.day30_volume) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { FROM_INDEX_FIND_SIMILAR_COMMISSION } from '@/utils/const/from-index'
import { isRelease } from '@/utils/env'

export default {
  name: 'SimilarGoods',
  props: {
    goodsInfo: {
      type: Object,
      default: () => {}
    },
    isGoodsType: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isRelease
    }
  },
  methods: {
    getNumberShow,
    goGoodsDetail() {
      uni.navigateTo({
        url: `/pagesA/goods/detail?product_id=${this.goodsInfo.product_id}&from_index=${FROM_INDEX_FIND_SIMILAR_COMMISSION}`
      })
    }
  }
}
</script>
