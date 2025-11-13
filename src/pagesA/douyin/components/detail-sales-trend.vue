<template>
  <div class="box">
    <div class="w-full h-468 mt-40 flex justify-content-center align-items-center flex-direction-column">
      <div class="w-full h-full">
        <div class="w-full h-368 relative">
          <uni-ec-canvas
            v-if="data.length"
            ref="uni-ec-canvas"
            class="uni-ec-canvas"
            :canvas-id="'uni-ec-canvas'"
            :ec="setData()"
          />
          <img src="@cdn?9dd4541a30ff" class="absolute right-1/10 bottom-1/5 w-214 h-84 opacity-10" alt="" />
        </div>
        <div class="flex-center gap-24 mt40">
          <div
            v-for="(item, index) in chartButtons"
            :key="index"
            :class="['bottom-btn', isButtonActive(item.type) ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange(item.label)"
          >
            <div class="point-icon" :style="{ backgroundColor: item.color }"></div>
            <div class="leading-40">{{ item.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import echartOption from './line-chart-option'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'GoodsChart',
  components: {
    uniEcCanvas
  },
  props: {
    data: {
      type: Array,
      default: () => []
    },
    dateType: {
      type: String,
      default: '日'
    }
  },
  data() {
    return {
      validSale: true,
      validOrder: true,
      validCommission: true,
      totalValidArr: ['总销售额', '总订单数', '总预估佣金'],
      chartButtons: [
        { type: 'sale', label: '总销售额', color: '#fec6c6' },
        { type: 'commission', label: '总预估佣金', color: '#b8acff' },
        { type: 'order', label: '总订单数', color: '#fcebb0' }
      ]
    }
  },
  created() {},
  methods: {
    isButtonActive(type) {
      switch (type) {
        case 'sale':
          return this.validSale
        case 'commission':
          return this.validCommission
        case 'order':
          return this.validOrder
        default:
          return false
      }
    },
    setData() {
      return echartOption(this.data, this.dateType)
    },
    initValidVal() {
      this.validSale = true
      this.validOrder = true
      this.validCommission = true
      const arr = this.totalValidArr
      arr.forEach((item) => {
        this.$refs['uni-ec-canvas'].$curChart.dispatchAction({
          type: 'legendSelect',
          // 图例名称
          name: item
        })
      })
    },
    bottomChange(bl) {
      switch (bl) {
        case '总销售额':
          this.validSale = !this.validSale
          break
        case '总订单数':
          this.validOrder = !this.validOrder
          break
        case '总预估佣金':
          this.validCommission = !this.validCommission
          break
        default:
          break
      }
      this.$refs['uni-ec-canvas'].$curChart.dispatchAction({
        type: 'legendToggleSelect',
        // 图例名称
        name: bl
      })
    },
    isCustomTooltip() {}
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding: 32rpx 24rpx 40rpx;
  background-color: #fff;

  .bottom-btn {
    position: relative;
    display: flex;
    padding: 8rpx 24rpx;
    font-size: 24rpx;
    font-weight: 400;
    color: #1d2129;
    cursor: pointer;
    //padding-right: 20rpx;
    border-radius: 80rpx;
    justify-content: center;
    align-items: center;

    .point-icon {
      width: 18rpx;
      height: 18rpx;
      margin-right: 8rpx;
      border-radius: 50%;
    }
  }

  .bottom-btn-inactive {
    opacity: 0.5;

    .point-icon {
      background: #f2f3f5 !important;
    }
  }

  .bottom-btn-active {
    background: #f7f8fa;
  }
}
</style>
