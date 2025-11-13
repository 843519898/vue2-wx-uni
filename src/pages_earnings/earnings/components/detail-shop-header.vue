<template>
  <div class="flex justify-content-space-between">
    <div class="flex">
      <cmm-image
        :src="avatarDefault(shopInfo.shop_avatar)"
        width="128rpx"
        height="128rpx"
        class="rounded-8 shrink-0"
      />
      <div class="flex-1 ml-22 pr-60">
        <div class="text-#333 ellipsis-2 text-32 leading-44">
          {{ shopInfo.shop_name }}
        </div>
        <div class="flex align-items-center mt-16">
          <div class="text-#86909C text-24 leading-36">商家体验分：</div>
          <div class="text-#000 text-24 font-600 ml-4 w-64">{{ shopInfo.score || '-' }}</div>
          <!--          <div class="text-#86909C text-24 leading-36">出单商品数：</div>-->
          <!--          <div class="text-#000 text-28 font-600 ml-4 w-100">{{ getNumberShow(shopInfo.product_cnt) }}</div>-->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat, avatarDefault } from '../enum'
import { getNumberShow, formatPenny } from '@/utils/tools.js'
export default {
  props: {
    shopInfo: {
      default: () => {},
      type: Object
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    getNumberShow,
    formatPenny,
    avatarDefault
  }
}
</script>

<style lang="scss" scoped>
.tag-bg {
  background: linear-gradient(265deg, #fff7f1 -14.93%, #ffe0d5 89.95%, #ffede3 89.95%);
  border: 0.5px solid #ffd9cc;
  opacity: 0.5;
}
</style>
