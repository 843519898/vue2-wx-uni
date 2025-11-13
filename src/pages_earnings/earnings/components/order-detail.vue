<template>
  <div class="bg-f pt8 pl24 pr24 pb-32 relative">
    <!-- 下阴影 -->
    <div
      class="absolute bottom-32 left-64 h-32 rounded-40"
      style="width: calc(100% - 128rpx); box-shadow: 0 8px 12px 0 rgb(255 74 62 / 25%)"
    ></div>
    <div
      style="background: linear-gradient(150deg, #ff735a 18.23%, #ff6948 48.76%); transition: all 600ms"
      class="br24 relative"
      :class="{ 'opacity-50': loading }"
    >
      <div class="cfff p-40 relative" :class="[showDesc ? 'pb-16' : 'pb-0']">
        <!-- 总销售额/echart -->
        <div class="flex flex-justify-content-space-between">
          <div class="flex-1">
            <div class="text-36">总销售额</div>
            <div class="font-weight-600 fs52 num-font relative">
              <div class="w-100 overflow-hidden opacity-0">
                {{ hasPath(['total_pay_amount'], topInfo) ? formatNumber(topInfo.total_pay_amount / 100) : '-' }}
              </div>
              <div class="absolute top-0 left-0">
                {{ hasPath(['total_pay_amount'], topInfo) ? formatNumber(topInfo.total_pay_amount / 100) : '-' }}
              </div>
            </div>
            <div class="flex mt-4 align-items-center">
              <div class="text-20">环比</div>
              <div class="text-22">
                {{ payAmountRatio }}
              </div>
            </div>
          </div>
          <div class="shrink-0 pt4" style="width: 300rpx">
            <div class="flex align-items-center justify-content-end">
              <div class="fs28 mr12 opacity-70">{{ isDateText }}</div>
              <img
                v-if="showEchart"
                src="@cdn?27682e2eeddf"
                style="width: 36rpx; height: 36rpx"
                @click="showEchart = false"
              />
              <img v-else src="@cdn?4275ff63efbf" style="width: 36rpx; height: 36rpx" @click="showEchart = true" />
            </div>
            <div v-if="showEchart" class="relative flex justify-content-end">
              <div class="w-200 h-96 mt-32">
                <uni-ec-canvas
                  ref="orderEchartRef"
                  :force-use-old-canvas="forceUseOldCanvas"
                  class="uni-ec-canvas"
                  :canvas-id="'uni-ec-canvas'"
                  :ec="setEchartsData(trendList)"
                />
              </div>
            </div>
            <div v-else class="flex justify-content-end align-items-center mt-32 h-96 mr22">
              <img src="@cdn?e0cceb2a86dd" class="w-200 h-79" />
            </div>
          </div>
        </div>
        <!-- 总订单/预估佣金 -->
        <div class="flex mt-32 relative">
          <div class="w-240">
            <div class="fs24" style="color: rgb(255 255 255 / 70%)">总订单</div>
            <div class="text-32 num-font-light mt8 font-weight-600">
              {{ hasPath(['order_cnt'], topInfo) ? formatBigNum(topInfo.order_cnt) : '-' }}
            </div>
          </div>
          <div class="flex-1">
            <div class="fs24" style="color: rgb(255 255 255 / 70%)">预估佣金</div>
            <div class="text-32 num-font-light mt8 font-weight-600">
              {{
                hasPath(['estimated_total_commission'], topInfo)
                  ? formatBigNum(Math.floor(topInfo.estimated_total_commission) / 100, 2)
                  : '-'
              }}
            </div>
          </div>
          <!-- 数据说明 -->
          <div
            class="data-declaration px-16 py-14 text-#fff text-22 leading-26 absolute -right-40 top-0"
            @click="declaOpen"
          >
            数据说明
          </div>
        </div>
      </div>
      <div
        class="overflow-hidden cfff"
        :style="{
          transition: 'height 300ms',
          height: showDesc ? 'auto' : '62rpx',
          background: showDesc ? 'linear-gradient(180deg, #FF7C4F 0%, #FF785B 100%)' : 'rgba(255, 255, 255, 0)',
          borderRadius: '0 0 24rpx 24rpx'
        }"
      >
        <template v-if="showDesc">
          <div
            style="
              height: 2rpx;
              background: linear-gradient(95.38deg, rgb(255 255 255 / 15%) 0%, rgb(255 255 255 / 7%) 95.7%);
            "
          ></div>
          <div class="pt50 pl30 pr30">
            <div class="flex justify-content-space-between">
              <div class="min-w-176 shrink-0">
                <div class="fs24 cfff6">有效销售额</div>
                <div class="num-font text-28">
                  {{ formatBigNum(Math.floor(topInfo.efc_total_pay_amount) / 100, 2) }}
                </div>
              </div>
              <div class="min-w-176 shrink-0">
                <div class="fs24 cfff6">有效订单</div>
                <div class="num-font text-28">{{ formatBigNum(topInfo.efc_order_cnt) }}</div>
              </div>
              <div class="min-w-176 shrink-0">
                <div class="fs24 cfff6">有效佣金（预估）</div>
                <div class="num-font text-28">
                  {{ formatBigNum(Math.floor(topInfo.efc_estimated_commission) / 100, 2) }}
                </div>
              </div>
            </div>
            <div class="flex mt40 justify-content-space-between pb50">
              <div class="w-176 shrink-0">
                <div class="fs24 cfff6">退款销售额</div>
                <div class="num-font text-28">
                  {{ formatBigNum(Math.floor(topInfo.refund_amount) / 100, 2) }}
                </div>
              </div>
              <div class="w-176 shrink-0">
                <div class="fs24 cfff6">退款订单</div>
                <div class="num-font text-28">{{ formatBigNum(topInfo.refund_order_cnt) }}</div>
              </div>
              <div class="w-176 shrink-0">
                <div class="fs24 cfff6">退款率</div>
                <div class="num-font text-28">
                  {{ topInfo.refund_ratio ? Math.floor(topInfo.refund_ratio) / 100 + '%' : '-' }}
                </div>
              </div>
            </div>
          </div>
        </template>
        <div class="flex-center h-62" @click="onOpenDesc">
          <div style="background: rgb(255 255 255 / 26%)" class="br14 flex-center w-96 h-30">
            <img
              src="@cdn?66f40d8259d2"
              class="w-12 h-9 transition-all-300"
              :class="[showDesc ? 'ani-icon' : '']"
            />
          </div>
        </div>
      </div>
      <div v-if="loading" class="flex-center h-full w-full absolute top-0 left-0">
        <u-loading-icon type="circle" color="#fff" size="32" />
      </div>
    </div>

    <data-declaration-popup ref="dataDeclarationPopupRef" />
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../chart-config/order/line-chart-option'
import { formatBigNum, formatNumber, formatPenny } from '@/utils/tools'
import { hasPath, isNil } from 'ramda'
import { trackEvent } from '@/common/event'
import DataDeclarationPopup from './data-declaration-popup.vue'
import { dateList } from '@/pages_earnings/earnings/enum.js'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'OrderDetail',
  components: {
    DataDeclarationPopup,
    uniEcCanvas
  },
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
      showEchart: true,
      showDesc: false
    }
  },
  computed: {
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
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
    payAmountRatio() {
      if (isNil(this.chainRatio)) return '-'
      let sybolIcon = this.chainRatio >= 0 ? ' +' : ' '
      return sybolIcon + this.chainRatio + '%'
    },
    echartsData() {
      return echartOption(this.trend, this.currentDate, 'time', 'total_pay_amount')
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
    setEchartsData(list) {
      return echartOption(list, this.currentDate, 'time', 'total_pay_amount')
    },
    initEchart() {
      this.$nextTick(() => {
        this.$refs.orderEchartRef.init()
      })
    },
    declaOpen() {
      this.$refs.dataDeclarationPopupRef.open()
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

.data-declaration {
  background: rgb(255 255 255 / 15%);
  border-radius: 200rpx 0 0 200rpx;
}
</style>
