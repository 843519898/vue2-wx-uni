<template>
  <div class="flex justify-content-space-between">
    <div class="flex">
      <cmm-image
        :src="productInfo.product_img"
        width="152rpx"
        height="152rpx"
        border-radius="20rpx"
        class="shrink-0"
      />
      <div class="flex-1 ml-22">
        <div class="text-#111 ellipsis-2 text-28 leading-44">
          {{ productInfo.product_name }}
        </div>
        <div class="text-#86909C text-22 leading-36 ellipsis-1 mt-4">店铺: {{ productInfo.shop_name }}</div>
        <div class="flex align-items-center mt-20">
          <div class="flex align-items-center">
            <div class="text-#000 text-24 font-600 num-font">¥</div>
            <div class="text-#000 text-28 font-600 ml-4">{{ amountNumSplit(productInfo.product_price) }}</div>
            <!--            <div class="w-2 h-24 bg-#c9cdd4 mx-16"></div>-->
            <!--            <div class="text-#999 text-20">客单价</div>-->
            <!--            <div class="ml-8 text-20 num-font text-#FF6D6D">-->
            <!--              ¥ {{ amountNumSplit(productInfo.amount_per_customer) }}-->
            <!--            </div>-->
          </div>
          <div
            class="py-4 px-8 text-20 flex align-items-center border-#FFD9CC border-1 border-solid rounded-4 ml-16 comminssion-bg"
          >
            <div class="text-#111 text-20">公开佣金</div>
            <div class="text-#FF5628 text-20 ml-8 num-font">
              {{ productInfo.cos_ratio ? Math.floor(productInfo.cos_ratio) / 100 + '%' : '-' }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="text-#86909C text-22 leading-24 shrink-0" @click="toProdcutDetail">
      <div class="flex align-items-center mt-6">
        <div class="">详情</div>
        <img src="@cdn?113d2ff892cc" class="ml-4 w-28 h-28" alt="" />
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat } from '../enum'
import { cmmRoutes } from '@/routes'
import { platformEnum } from '@/store/modules/platform'
export default {
  props: {
    productInfo: {
      default: () => {},
      type: Object
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    toProdcutDetail() {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: this.productInfo.product_id
          // from_index: this.from_index,
          // source_position: this.sourcePosition
        },
        {
          cover: this.productInfo.product_img ?? ''
        },
        platformEnum.XIAOHONGSHU
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.comminssion-bg {
  background: linear-gradient(265deg, #fff7f1 -14.93%, #ffede3 89.95%);
}
</style>
