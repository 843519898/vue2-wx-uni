<template>
  <div>
    <scroll-view id="scrollView" class="w-full py-24" scroll-x @scroll="onScroll">
      <div class="flex no-wrap px-24">
        <div v-for="(data, index) in dataList.slice(0, 7)" :key="index" class="flex-none mr-16">
          <div
            v-for="(item, itemIndex) in dataList[index + 7] ? [data, dataList[index + 7]] : [data]"
            :key="item.title"
          >
            <div
              v-if="item.condition || item.condition === undefined"
              :class="[index === 0 ? 'w-300' : 'w-224', itemIndex === 0 && 'mb-32']"
              @click="handleToggleShow(itemIndex === 0 ? index : index + 7)"
            >
              <div class="text-24 text-white/75">{{ item.title }}</div>
              <div class="text-32 font-500 text-white">
                {{ item.show ? item.value : '****' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </scroll-view>
    <div class="flex-center">
      <div class="relative w-48 h-8 rounded-full bg-white/16">
        <div
          class="absolute top-0 left-0 h-8 w-16 bg-white rounded-full transition-transform duration-50"
          :style="{
            transform: `translateX(${scrollPosition * 32}rpx)`
          }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script>
import { hasPath, isNil } from 'ramda'
import { trackEvent } from '@/common/event'
import { dateList, getIsShowRealPay } from '@/pagesB/earnings/enum.js'
import { formatBigNum, formatNumber, formatPenny } from '@/utils/tools'
export default {
  name: 'OrderDetail',
  props: {
    topInfo: {
      type: Object,
      default: () => {}
    },
    trendList: {
      type: Array,
      default: () => []
    },
    currentDate: {
      type: Number,
      default: () => 0
    },
    chainRatio: {
      type: [Number, null],
      default: () => null
    },
    loading: {
      type: Boolean,
      default: () => false
    },
    detailType: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      showDesc: false,
      isShowRealPay: getIsShowRealPay(),
      scrollPosition: 0,
      screenWidth: 375
    }
  },
  computed: {
    payAmountRatio() {
      if (isNil(this.chainRatio)) return '-'
      let sybolIcon = this.chainRatio >= 0 ? ' +' : ' '
      return sybolIcon + this.chainRatio + '%'
    },
    isDateText() {
      let name = ''
      if (this.currentDate >= 0) {
        name = dateList[this.currentDate].name
      } else {
        name = '自定义周期'
      }
      return `${name}数据`
    },
    dataList() {
      let list = [
        {
          title: '总销售额',
          value: this.hasPath(['total_pay_amount'], this.topInfo)
            ? this.formatNumber(this.topInfo.total_pay_amount / 100)
            : '-'
        },
        {
          title: '总订单',
          value: this.hasPath(['order_cnt'], this.topInfo) ? this.formatBigNum(this.topInfo.order_cnt) : '-'
        },
        {
          title: '预估佣金',
          value: this.hasPath(['estimated_total_commission'], this.topInfo)
            ? this.formatBigNum(Math.floor(this.topInfo.estimated_total_commission) / 100, 2)
            : '-'
        },
        {
          title: '有效佣金',
          value: this.formatBigNum(Math.floor(this.topInfo.efc_estimated_total_commission) / 100, 2)
        },
        {
          title: '结算佣金',
          value: this.formatBigNum(this.formatPenny(this.topInfo.real_commission, false), 2)
        },
        {
          title: '退款率',
          value: this.topInfo.refund_ratio ? Math.floor(this.topInfo.refund_ratio) / 100 + '%' : '-'
        },
        {
          title: '实付金额',
          value: this.isShowRealPay ? this.formatBigNum(Math.floor(this.topInfo.pay_goods_amount) / 100, 2) : null,
          condition: this.isShowRealPay
        },
        {
          title: '有效销售额',
          value: this.formatBigNum(Math.floor(this.topInfo.efc_total_pay_amount) / 100, 2)
        },
        {
          title: '有效订单',
          value: this.formatBigNum(this.topInfo.efc_order_cnt)
        },
        {
          title: '有效净佣金',
          value: this.formatBigNum(Math.floor(this.topInfo.efc_estimated_commission) / 100, 2)
        },
        {
          title: '退款销售额',
          value: this.formatBigNum(Math.floor(this.topInfo.refund_amount) / 100, 2)
        },
        {
          title: '退款订单',
          value: this.formatBigNum(this.topInfo.refund_order_cnt)
        },
        {
          title: '退款佣金',
          value: this.formatBigNum(this.formatPenny(this.topInfo.refund_commission, false), 2)
        }
      ]
      return list.map((item) => ({ ...item, show: true }))
    }
  },
  watch: {
    isDateText: {
      handler(newVal) {
        this.$emit('updateDateText', newVal)
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    const systemInfo = uni.getSystemInfoSync()
    this.screenWidth = systemInfo.screenWidth
  },
  methods: {
    formatBigNum,
    formatNumber,
    hasPath,
    formatPenny,
    emptyFormatNull(value = null) {
      return isNil(value) ? '-' : value
    },
    onOpenDesc() {
      if (!this.showDesc) {
        trackEvent('IncomeExpansionIndicatorCard', 'Click', 'LookMore')
      }
      this.showDesc = !this.showDesc
    },
    onScroll(e) {
      const scrollLeft = e.detail.scrollLeft
      const maxScrollLeft = e.detail.scrollWidth - this.screenWidth
      if (maxScrollLeft > 0) {
        const scrollPercent = Math.ceil((scrollLeft / maxScrollLeft) * 10) / 10
        if (scrollPercent !== this.scrollPosition) {
          this.scrollPosition = scrollPercent
        }
      } else {
        this.scrollPosition = 0
      }
    },
    handleToggleShow(index) {
      this.dataList[index].show = !this.dataList[index].show
      this.$forceUpdate()
    }
  }
}
</script>

<style lang="scss" scoped>
.ani-icon {
  transform: rotate(180deg);
}

.cfff6 {
  color: rgb(255 255 255 / 60%);
}
</style>
