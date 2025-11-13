<template>
  <div class="details-card">
    <div class="flex justify-content-space-between align-items-center">
      <div class="details-title">30天数据概览</div>
      <div
        v-if="isShowInventoryUpdate"
        class="ml-16 flex align-items-center text-#ff5628"
        @click="toUpdateProductInfo"
      >
        <div class="text-24">更新数据</div>
        <img src="@cdn?493aa9ccc93c" class="w-24 h-24 ml-4" />
      </div>
    </div>

    <div class="tab-bar flex justify-content-space-between mt30 relative">
      <div class="tab-bar-item" :class="{ check: checkIndex === 0 }" @click="chartChange(0)">
        <div>
          <div class="text-align-center font-weight-600 fs24 num-font">
            {{
              isWhiteUser ? getNumberShow(statistics.total_volume) || '-' : statistics.total_volume_value || '-'
            }}
          </div>
          <div class="fs24 font-weight-400 sale">总销量</div>
        </div>
      </div>
      <div class="tab-bar-item" :class="{ check: checkIndex === 1 }" @click="chartChange(1)">
        <div>
          <div class="text-align-center font-weight-600 fs24 num-font">
            {{ isWhiteUser ? getNumberShow(statistics.kol_num) || '-' : statistics.kol_num_value || '-' }}
          </div>
          <div class="fs24 font-weight-400 sale">推广人数</div>
        </div>
      </div>
      <div class="tab-bar-item" :class="{ check: checkIndex === 2 }" @click="chartChange(2)">
        <div>
          <div class="text-align-center font-weight-600 fs24 num-font">
            {{
              isWhiteUser
                ? statistics.trans_rate
                  ? statistics.trans_rate + '%'
                  : '-'
                : statistics.order_rate_value || '-'
            }}
          </div>
          <div class="fs24 font-weight-400 sale">出单率</div>
        </div>
      </div>
      <div v-if="isInJx" class="tab-bar-item" :class="{ check: checkIndex === 3 }" @click="chartChange(3)">
        <div>
          <div class="text-align-center font-weight-600 fs24 num-font">{{ dataInfo.product_score || '-' }}</div>
          <div class="fs24 font-weight-400 sale">商品体验</div>
        </div>
      </div>
      <img
        v-show="checkIndex !== 1"
        src="@cdn?eb12cbf735fd"
        style="top: -20rpx; left: 276rpx; width: 56rpx; height: 36rpx"
        class="absolute"
      />
      <img
        v-show="checkIndex === 1"
        src="@cdn?9de6749a53de"
        style="top: -20rpx; left: 276rpx; width: 56rpx; height: 36rpx"
        class="absolute"
      />
    </div>
    <div class="mt10 cmm-watermark">
      <uni-ec-canvas
        v-if="chartData.length"
        :key="getRandomNumber()"
        ref="uni-ec-canvas"
        :force-use-old-canvas="forceUseOldCanvas"
        class="uni-ec-canvas"
        :canvas-id="'uni-ec-canvas'"
        :ec="setData()"
      />
      <!-- <img src="@cdn?8dc954b20b82" style="width:133rpx;height:50rpx;" class="l0 b0 absolute" alt=""> -->
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../chart-config/good/line-chart-option'
import { getSpread } from '@/services/module/person.js'
import { getNumberShow } from '@/utils/tools.js'
import { lastNDay } from '@/utils/date.js'
import { mapGetters } from 'vuex'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'DataInfo',
  components: {
    uniEcCanvas
  },
  props: {
    product_id: {
      type: String
    },
    dataInfo: {
      type: Object
    },
    isInJx: {
      type: Boolean,
      default: () => true
    }
  },
  data() {
    return {
      statistics: {
        kol_num: 0,
        order_num: 0
      },
      chartData: [],
      chartShopData: [],
      checkIndex: 0,
      isShowInventoryUpdate: 0
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  mounted() {
    this.getSoreadMet()
    // this.getShopDetailMet()
  },
  methods: {
    getRandomNumber() {
      return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + ''
    },
    getNumberShow,
    async getSoreadMet() {
      const start_date = lastNDay(30)[0]
      const end_date = lastNDay(30)[1]
      const {
        data: { data, errCode, errMsg }
      } = await getSpread({
        product_id: this.product_id,
        start_date,
        end_date,
        day_type: 3
      })
      if (!errCode) {
        this.statistics = data.dy_overview
        this.statistics.trans_rate = data.dy_overview.order_rate
        this.isShowInventoryUpdate = data.show_hand_update
        this.chartData = data.daily_data.map((item) => {
          let trans_rate = Math.round((item.order_num / (item.view_num || 1)) * 1000) / 10 || 0
          if (trans_rate > 100) {
            trans_rate = 100
          }
          return {
            ...item,
            trans_rate
          }
        })
        console.log(this.chartData)
      }
    },
    getShopDetailMet(data) {
      console.log({ data })
      this.chartShopData = data.charts.map((item) => {
        return {
          ...item,
          date: item.day
        }
      })
    },
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
    },
    setData() {
      console.log(this.chartData, this.chartShopData)
      if (this.checkIndex == 0) return echartOption(this.chartData, 'sales_num', '商品销量')
      if (this.checkIndex == 1) return echartOption(this.chartData, 'kol_num', '推广人数')
      if (this.checkIndex == 2) return echartOption(this.chartData, 'trans_rate', '出单率', '%')
      return echartOption(this.chartShopData, 'product_desc', '体验分')
    },
    chartChange(index) {
      this.checkIndex = index
    },
    toUpdateProductInfo() {
      this.$emit('toUpdateProductInfo')
    }
  }
}
</script>

<style lang="scss" scoped>
.details-card {
  position: relative;
  z-index: 1;
  isolation: isolate;
}

.tab-bar {
  gap: 22rpx;

  .tab-bar-item {
    display: flex;
    height: 100rpx;
    color: #333;
    border: 2rpx solid #e3e4e5;
    border-radius: 8rpx;
    flex: 1;
    justify-content: center;
    align-items: center;

    &.check {
      color: #ff5628;
      border: 2rpx solid #ff7752;

      .sale {
        font-weight: 600;
      }
    }
  }
}

.uni-ec-canvas {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 340rpx;
}
</style>
