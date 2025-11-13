<template>
  <!--  v-if="item <= 5 || (item > 5 && !iconClick)"-->
  <div id="card" class="card-item ml24 mr24 mt24" :style="{ height: height }">
    <div class="c333 fs28 font-weight-600">数据概览</div>
    <div class="show-num-box flex flex-flow-row-wrap">
      <div class="top3">
        <div class="show-num-item flex-2 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">总销售额</div>
          <div class="c333 font-weight-500 fs28 num-font">
            {{ formatNumber(Math.floor(item.total_amount) / 100) }}
          </div>
        </div>
        <div class="show-num-item flex-2 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24 flex align-items-center" @click="goToOrder">
            总订单
            <img
              style="top: -2rpx; width: 8rpx; height: 16rpx"
              src="@cdn?8916a6678438"
              alt=""
              class="ml6 relative"
            />
          </div>
          <div class="c333 font-weight-500 fs28 num-font">{{ item.total_order_count }}</div>
        </div>
        <div class="show-num-item flex-1 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">预估佣金</div>
          <div class="c333 font-weight-500 fs28 num-font">
            {{ formatNumber(Math.floor(item.estimated_commission) / 100) }}
          </div>
        </div>
      </div>
      <div class="mid3">
        <div class="show-num-item flex-2 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">有效销售额</div>
          <div class="c333 font-weight-500 fs28 num-font">
            {{ formatNumber(Math.floor(item.effective_amount) / 100) }}
          </div>
        </div>
        <div class="show-num-item flex-2 flex flex-direction-column mt32">
          <div class="flex c999 font-weight-400 fs24">
            <div>有效订单</div>
          </div>
          <div class="c333 font-weight-500 fs28 num-font">{{ item.effective_order_count }}</div>
        </div>
        <div class="show-num-item flex-1 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">有效佣金</div>
          <div class="c333 font-weight-500 fs28 num-font">
            {{ formatNumber(Math.floor(item.effective_estimated_commission) / 100) }}
          </div>
        </div>
      </div>
      <div v-if="!iconClick" class="bottom3">
        <div class="show-num-item flex-2 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">退款销售额</div>
          <div class="c333 font-weight-500 fs28 num-font">
            {{ formatNumber(Math.floor(item.invaild_amount) / 100) }}
          </div>
        </div>
        <div class="show-num-item flex-2 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">退款订单</div>
          <div class="c333 font-weight-500 fs28 num-font">{{ item.invaild_order_count }}</div>
        </div>
        <div class="show-num-item flex-1 flex flex-direction-column mt32">
          <div class="c999 font-weight-400 fs24">退款率</div>
          <div class="c333 font-weight-500 fs28 num-font">{{ item.order_refund_ratio }}%</div>
        </div>
      </div>
    </div>
    <div :class="['icon-item']" style="width: 120rpx; height: 20rpx; background-color: #f5f5f5" @click="toggle">
      <div :class="[iconClick ? 'icon-pull-down' : 'icon-pull-up', 'icon-item']" style="position: initial">
        <u-icon name="arrow-down" size="24rpx"></u-icon>
      </div>
    </div>
    <order-detail-list ref="orderDetailListPopup"></order-detail-list>
  </div>
</template>

<script>
import { formatNumber, getNumberShow, formatTime } from '@/utils/tools'
import { trackEvent } from '../../../common/event'
import OrderDetailList from './order-detail-list'

export default {
  name: 'CardItem',
  components: { OrderDetailList },
  props: {
    item: {
      type: Object,
      required: true
    },
    field: {
      type: String,
      default() {
        return ''
      }
    },
    fieldVal: {
      type: String,
      default() {
        return ''
      }
    },
    isFormPage: {
      type: String,
      default: () => ''
    },
    begin_time: {
      type: String,
      default: () => ''
    },
    end_time: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      classArr: ['card-item'],
      height: '290rpx',
      iconClick: true,
      fieldArr: [
        '总销售额',
        '总订单',
        '预估佣金',
        '有效销售额',
        '有效订单',
        '有效佣金',
        '退款销售额',
        '退款订单',
        '退款率'
      ],
      fieldZhArr: [
        'total_amount',
        'total_order_count',
        'estimated_commission',
        'effective_amount',
        'effective_order_count',
        'effective_estimated_commission',
        'invaild_amount',
        'invaild_order_count',
        'order_refund_ratio'
      ],
      popupTitle: ''
    }
  },
  methods: {
    getNumberShow,
    formatNumber,
    toggle() {
      if (this.isFormPage === 'storeIndex' && this.iconClick) {
        trackEvent('StoreAnalysisExpansionIndicatorCard', 'Click', 'LookMore')
      }
      if (this.isFormPage === 'accountIndex' && this.iconClick) {
        trackEvent('AccountAnalysisExpansionIndicatorCard', 'Click', 'LookMore')
      }
      if (this.isFormPage === 'GoodsIndex' && this.iconClick) {
        trackEvent('GoodsAnalysisExpansionIndicatorCard', 'Click', 'LookMore')
      }
      this.iconClick = !this.iconClick
      this.$emit('cardHeightChange', this.iconClick)
      this.height = this.iconClick ? '290rpx' : '400rpx'
    },
    setTextPopup(str, current) {
      if (current === 6) {
        this.popupTitle = formatTime(this.begin_time, 'MM-DD') + '到' + formatTime(this.end_time, 'MM-DD')
        return
      }
      this.popupTitle = str
    },
    goToOrder() {
      if (this.isFormPage === 'GoodsIndex') {
        trackEvent('GoodsAnalysisOrderDetails', 'Click', 'LookGoodsOrderDetails')
      } else {
        trackEvent(
          do {
            if (this.isFormPage === 'storeIndex') {
              ;('StoreAnalysisOrderDetails')
            } else if (this.isFormPage === 'accountIndex') {
              ;('AccountAnalysisOrderDetails')
            }
          },
          'Click',
          'LookStoreOrderDetails'
        )
      }
      const j = {
        GoodsIndex: '商品',
        accountIndex: '账号',
        storeIndex: '店铺'
      }
      this.$refs.orderDetailListPopup.onOpen(
        {
          word: this.item?.shop_title || this.item?.title || '',
          product_id: this.item?.product_id || '',
          author_openid: this.item.id || '',
          begin_time: formatTime(this.begin_time, 'YYYY-MM-DD'),
          end_time: formatTime(this.end_time, 'YYYY-MM-DD')
        },
        j[this.isFormPage] + this.popupTitle + '订单'
      )
      // this.$emit('goToOrder')
      // let fieldKey = this.field
      // let fieldVal = this.fieldVal
      // uni.navigateTo({
      //   url: `/pagesA/order/detail?${fieldKey}=` + fieldVal
      // })
    }
  }
}
</script>

<style lang="scss" scoped>
.card-item {
  position: relative;
  padding: 32rpx 24rpx 16rpx;
  overflow: hidden;
  background-color: #fff;
  border-radius: 24rpx;
  transition: all 500ms ease-in-out;

  .icon-item {
    position: absolute;
    bottom: 10rpx;
    left: 50%;
    display: flex;
    border-radius: 16rpx;
    transform: translate(-50%, 0);
    transition: all 300ms ease-in-out;
    justify-content: center;
    align-items: center;
  }

  .icon-pull-up {
    transform: rotate(180deg);
  }

  .icon-pull-down {
    transform: rotate(0deg);
  }

  .show-num-box > div {
    display: flex;
    width: 100%;
  }

  .show-num-box {
    width: 100%;

    .show-num-item {
      display: flex;
      //width: calc((100%) / 3);
      height: 80rpx;
      //max-width: calc((100%) / 3); // 加入这两个后每个item的宽度就生效了
      //min-width: calc((100%) / 3); // 加入这两个后每个item的宽度就生效了
    }
  }

  .uni-ec-canvas {
    display: block;
    width: 200rpx;
    height: 74rpx;
  }
}
</style>
