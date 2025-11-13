<template>
  <div class="bg-f pt20 pl24 pr24">
    <div style="background: linear-gradient(156deg, #ff9477 0%, #ff5c31 100%)" class="br24">
      <div class="flex justify-content-space-between cfff pt40 pl40 pr40" :class="[showDesc ? 'pb60' : '']">
        <div class="flex-1">
          <div class="fs36">总销售额</div>
          <div class="font-weight-600 fs52 num-font">
            {{ getNumberSpecialShow(Math.floor(hasPath(['amount'], topInfo) ? topInfo.amount : 0) / 100) }}
          </div>
          <div class="flex mt30">
            <div class="flex-1">
              <div class="fs24" style="color: rgb(255 255 255 / 70%)">总订单</div>
              <div class="fs32 num-font-light mt8">{{ getNumberShow(topInfo.order_count) }}</div>
            </div>
            <div class="flex-1">
              <div class="fs24" style="color: rgb(255 255 255 / 70%)">预估佣金</div>
              <div class="fs32 num-font-light mt8">
                {{ getNumberSpecialShow(Math.floor(topInfo.estimated_commission) / 100) }}
              </div>
            </div>
          </div>
        </div>
        <div class="flex-shrink pt4" style="width: 332rpx">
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
            <div class="w-300 h-134 mt72">
              <uni-ec-canvas
                ref="orderEchartRef"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData"
              />
            </div>
          </div>
          <div v-else class="flex justify-content-end mt80 mr22">
            <img src="@cdn?e0cceb2a86dd" class="w-200 h-80" />
          </div>
        </div>
      </div>
      <div
        class="overflow-hidden cfff"
        :style="{
          transition: 'height 300ms',
          height: showDesc ? '380rpx' : '62rpx',
          background: showDesc ? 'linear-gradient(180deg, #FC7648 0%, #FF6F48 100%)' : 'rgba(255, 255, 255, 0)',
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
              <div class="min-w-176 flex-shrink">
                <div class="fs24 cfff6">有效销售额</div>
                <div class="num-font fs32">{{ getNumberShow(Math.floor(topInfo.vaild_amount) / 100) }}</div>
              </div>
              <div class="min-w-176 flex-shrink">
                <div class="fs24 cfff6">有效订单</div>
                <div class="num-font fs32">{{ getNumberShow(topInfo.vaild_order_count) }}</div>
              </div>
              <div class="min-w-176 flex-shrink">
                <div class="fs24 cfff6">有效佣金</div>
                <div class="num-font fs32">
                  {{ getNumberShow(Math.floor(topInfo.vaild_estimated_commission) / 100) }}
                </div>
              </div>
            </div>
            <div class="flex mt40 justify-content-space-between pb50">
              <div class="w-176 flex-shrink">
                <div class="fs24 cfff6">退款销售额</div>
                <div class="num-font fs32">{{ getNumberShow(Math.floor(topInfo.invaild_amount) / 100) }}</div>
              </div>
              <div class="w-176 flex-shrink">
                <div class="fs24 cfff6">退款订单</div>
                <div class="num-font fs32">{{ getNumberShow(topInfo.invaild_order_count) }}</div>
              </div>
              <div class="w-176 flex-shrink">
                <div class="fs24 cfff6">退款率</div>
                <div class="num-font fs32">{{ getNumberShow(topInfo.order_refund_ratio) }}%</div>
              </div>
            </div>
          </div>
        </template>
        <div class="flex-center h-62" @click="onOpenDesc">
          <div style="width: 120rpx; height: 30rpx; background: rgb(255 255 255 / 26%)" class="br14 flex-center">
            <img
              src="@cdn?66f40d8259d2"
              style="width: 12rpx; height: 9rpx; transition: all 300ms"
              :class="showDesc ? 'ani-icon' : ''"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../pages_earnings/chart-config/order/line-chart-option'
import { getNumberShow, getNumberSpecialShow } from '@/utils/tools'
import { hasPath } from 'ramda'
import { trackEvent } from '@/common/event'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'OrderDetail',
  components: {
    uniEcCanvas
  },
  props: {
    topInfo: {
      type: Object,
      default: () => {}
    },
    currentDate: {
      type: Number,
      default: () => 0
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
    setData() {
      return echartOption(this.topInfo?.trends, this.currentDate)
    },
    isDateText() {
      const j = {
        0: '今天销售趋势',
        1: '昨天销售趋势',
        2: '近7天销售趋势',
        3: '近30天销售趋势',
        4: '近60天销售趋势',
        5: '近90天销售趋势',
        '-1': '自定义周期销售趋势'
      }
      return j[this.currentDate]
    }
  },
  methods: {
    getNumberShow,
    getNumberSpecialShow,
    hasPath,
    onOpenDesc() {
      if (!this.showDesc) {
        trackEvent('IncomeExpansionIndicatorCard', 'Click', 'LookMore')
      }
      this.showDesc = !this.showDesc
    },
    initEchart() {
      this.$nextTick(() => {
        this.$refs.orderEchartRef.init()
      })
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
