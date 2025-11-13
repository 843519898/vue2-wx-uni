<template>
  <div>
    <u-line color="#EBEDF0"></u-line>
    <div class="py-30 grid grid-cols-4 gap-10">
      <div>
        <div class="text-#86909C text-20">累计销售额</div>
        <div class="mt-2 num-font leading-50 font-500 text-28 text-#1D2129">
          {{ getNumberShow(formatPenny(totalInfo.total_pay_amount, false)) }}
        </div>
      </div>
      <div>
        <div class="text-#86909C text-20">累计订单</div>
        <div class="mt-2 num-font leading-50 font-500 text-28 text-#1D2129">
          {{ getNumberShow(totalInfo.order_cnt) }}
        </div>
      </div>
      <div>
        <div class="text-#86909C text-20">累计预估佣金</div>
        <div class="mt-2 num-font leading-50 font-500 text-28 text-#1D2129">
          {{ getNumberShow(formatPenny(totalInfo.estimated_total_commission, false)) }}
        </div>
      </div>
      <div>
        <div class="text-#86909C text-20 whitespace-nowrap">净佣金</div>
        <div class="mt-2 num-font leading-50 font-500 text-28 text-#1D2129">
          {{ getNumberShow(formatPenny(totalInfo.efc_estimated_commission, false)) }}
        </div>
      </div>
    </div>
    <u-line color="#EBEDF0"></u-line>
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat } from '../enum'
import { getNumberShow, formatPenny } from '@/utils/tools.js'
export default {
  props: {
    totalInfo: {
      default: () => {},
      type: Object
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    getNumberShow,
    formatPenny
  }
}
</script>

<style></style>
