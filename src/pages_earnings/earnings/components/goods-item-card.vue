<template>
  <div class="rounded-24 bg-f mb-24 relative" @click="$emit('click')">
    <div class="p-24">
      <div>
        <div class="flex items-stretch">
          <cmm-image
            class="shrink-0"
            :src="avatarReplace(item.productView, item.product_img)"
            width="76"
            height="76"
            border-radius="10"
          />
          <div class="ml-22 flex-1 relative flex flex-direction-column justify-content-space-between">
            <div>
              <div class="flex align-items-center">
                <div class="text-28 font-400 leading-44 ellipsis-1 flex-1">
                  {{ nicknameReplace(item.productView, item.product_name) }}
                </div>
                <div
                  class="ml-20 shrink-0 flex align-items-center justify-content-center w-40 h-40"
                  @click.stop="$emit('setViewBoolemWidthField', 'productView', !item.productView)"
                >
                  <img v-show="item.productView" src="@cdn?4c7eea51b0b0" class="w-36 h-36" alt="" />
                  <img v-show="!item.productView" src="@cdn?ac3c4f9196cd" class="w-24 h-24" alt="" />
                </div>
              </div>
            </div>
            <div class="flex">
              <div class="text-24 leading-46 num-font">¥</div>
              <div class="num-font text-28 leading-46 ml-4">{{ amountNumSplit(item.product_price) }}</div>
            </div>

            <!-- <div class="flex">
              <div class="py-4 px-12 rounded-8 bg-#FFF2F2 flex align-items-center text-#ff5628 bg-#FFF2F2">
                <div class="text-24">蝉选高佣</div>
                <div class="ml-8 font-600 text-28 leading-40">{{ ratioFormat(item.cx_cos_ratio) }}</div>
              </div>
            </div> -->
          </div>
        </div>
        <div class="mt-24">
          <u-line color="#EBEDF0" />
        </div>
        <div class="mt-24 flex justify-content-space-between">
          <div class="w-120">
            <div class="text-#999 text-22">总销售额</div>
            <div class="mt-2 num-font leading-50 font-500 text-30 text-#202629">
              {{ getNumberShow(formatPenny(item.total_pay_amount, false)) }}
            </div>
          </div>
          <div class="w-120">
            <div class="text-#999 text-22">总订单数</div>
            <div class="mt-2 num-font leading-50 font-500 text-30 text-#202629">
              {{ getNumberShow(item.order_cnt) }}
            </div>
          </div>
          <div class="w-120">
            <div class="text-#999 text-22">预估佣金</div>
            <div class="mt-2 num-font leading-50 font-500 text-30 text-#202629">
              {{ getNumberShow(formatPenny(item.estimated_total_commission, false)) }}
            </div>
          </div>
          <div class="w-152">
            <div class="text-#999 text-22 whitespace-nowrap">有效佣金（扣）</div>
            <div class="mt-2 num-font leading-50 font-500 text-30 text-#202629">
              {{ getNumberShow(formatPenny(item.efc_estimated_commission, false)) }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat, nicknameReplace, avatarReplace } from '../enum'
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
      isView: true
    }
  },
  methods: {
    amountNumSplit,
    getNumberShow,
    formatPenny,
    ratioFormat,
    nicknameReplace,
    avatarReplace
  }
}
</script>

<style lang="scss" scoped></style>
