<template>
  <div class="p-24 rounded-24 bg-f group mb-24" @click="$emit('click')">
    <!-- 顶部 -->
    <div class="">
      <div class="flex items-stretch">
        <img :src="avatarReplace(item.productView, item.shop_avatar)" class="w-108 h-108 rounded-10" alt="" />
        <div class="ml-32 flex flex-direction-column justify-content-space-between flex-1">
          <div class="flex justify-content-space-between">
            <div class="text-#333 text-28 font-500 ellipsis-1 flex-1">
              {{ nicknameReplace(item.productView, item.shop_name) }}
            </div>
            <img
              v-show="!item.productView"
              src="@cdn?75bfef889458"
              class="w-36 h-36 shrink-0"
              @click.stop="$emit('setViewBoolemWidthField', 'productView', !item.productView)"
            />
            <img
              v-show="item.productView"
              class="w-36 h-36 shrink-0"
              src="@cdn?4c7eea51b0b0)"
              @click.stop="$emit('setViewBoolemWidthField', 'productView', !item.productView)"
            />
          </div>
          <div class="text-24 text-#999 font-500">
            商家体验分 <span class="text-#FF5628 ml-8">{{ item.shop_score || '-' }}</span>
          </div>
        </div>
      </div>
    </div>
    <!-- 底部 -->
    <div class="py-20">
      <u-line color="#EBEDF0" />
    </div>
    <div class="grid grid-cols-4 gap-20">
      <div>
        <div class="text-#999 text-22">总销售额</div>
        <div class="num-font text-30 text-#202629 font-500 mt-2">
          {{ getNumberShow(formatPenny(item.total_pay_amount, false)) }}
        </div>
      </div>
      <div>
        <div class="text-#999 text-22">总订单数</div>
        <div class="num-font text-30 text-#202629 font-500 mt-2">{{ getNumberShow(item.order_cnt) }}</div>
      </div>
      <div>
        <div class="text-#999 text-22">预估佣金</div>
        <div class="num-font text-30 text-#202629 font-500 mt-2">
          {{ getNumberShow(formatPenny(item.estimated_total_commission, false)) }}
        </div>
      </div>
      <div>
        <div class="text-#999 text-22 text-nowrap">有效佣金（扣）</div>
        <div class="num-font text-30 text-#202629 font-500 mt-2">
          {{ getNumberShow(formatPenny(item.efc_estimated_commission, false)) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, nicknameReplace, avatarReplace } from '../enum'
import { getNumberShow, formatPenny } from '@/utils/tools.js'
export default {
  props: {
    item: {
      default: () => {},
      type: Object
    }
  },
  data() {
    return {
      isSee: true
    }
  },

  methods: {
    amountNumSplit,
    getNumberShow,
    formatPenny,
    nicknameReplace,
    avatarReplace
  }
}
</script>

<style lang="scss" scoped></style>
