<template>
  <div :id="'orderDetailItem' + index" class="mb24 bg-f br24 p24">
    <div class="flex justify-content-space-between align-items-center">
      <div class="flex-center">
        <u--image
          :src="item.author_avatar | cdnImgResize(50)"
          width="48rpx"
          height="48rpx"
          radius="50%"
        ></u--image>
        <span class="c333 fs24 ml8">{{ item.author_nickname }}</span>
      </div>
      <div class="cff5628 fs24">{{ flowPoint }}</div>
    </div>
    <div class="flex mt24">
      <u--image
        :src="item.cover | cdnImgResize(144)"
        width="144rpx"
        height="144rpx"
        class="flex-shrink-0"
        radius="20rpx"
      ></u--image>
      <div class="flex-1 ml24 flex-column-between pr18">
        <div class="c333 fs28 flex-shrink-0">
          <div class="ellipsis-1">{{ item.product_name }}</div>
        </div>
        <div class="flex justify-content-space-between mt32">
          <div>
            <div class="c999 fs20">付款金额</div>
            <div class="c333 fs28 num-font">{{ getNumberShow(Math.floor(item.total_pay_amount) / 100) }}</div>
          </div>
          <div>
            <div class="c999 fs20">佣金率</div>
            <div class="c333 fs28 num-font">{{ item.commission_rate / 100 }}%</div>
          </div>
          <div>
            <div class="c999 fs20">佣金</div>
            <div class="c333 fs28 num-font">{{ Math.floor(item.cos_fee) / 100 }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="c999 fs24 mt24">{{ item.pay_success_time_str }}</div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '../../../common/event'

export default {
  name: 'OrderDetailItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: () => 0
    }
  },
  computed: {
    flowPoint() {
      const j = {
        PAY_SUCC: '已支付',
        REFUND: '退款/退货',
        SETTLE: '已结算',
        CONFIRM: '确认收货'
      }
      return j[this.item.flow_point]
    }
  },
  mounted() {
    this.$nextTick(() => {
      const observer = uni.createIntersectionObserver(this)
      observer
        .relativeTo('.page-index')
        .relativeToViewport({ bottom: -40 })
        .observe(`#orderDetailItem${this.index}`, (res) => {
          if (res.intersectionRatio > 0) {
            trackEvent('OrderDetails', 'View', 'LookOrderDetails')
            reportWxEvent('orderdetails_view_lookorderdetails')
            observer.disconnect()
          }
        })
    })
  },
  methods: {
    getNumberShow
  }
}
</script>

<style scoped></style>
