<template>
  <div class="box">
    <div class="flex justify-content-space-between">
      <div class="flex">
        <div class="fs28 c333 font-weight-600">销售趋势</div>
        <div @click="showOrHide">
          <img v-if="showEcharts" class="w-24 h-24 ml-8" src="@cdn?b189feaa13e1" alt="" />
          <img v-else class="w-24 h-24 ml-8" src="@cdn?82ffcd276675" alt="" />
        </div>
      </div>
      <!-- <van-checkbox v-model="validBtn" name="checked" @change="validChange">
        <div class="c666 font-weight-400 fs24"></div>
      </van-checkbox> -->
      <u-checkbox-group @change="validChange">
        <u-checkbox
          :checked="validBtn"
          active-color="#FF5628"
          size="24rpx"
          shape="square"
          label="只看有效"
          label-size="24rpx"
          label-color="#4E5969"
        ></u-checkbox>
      </u-checkbox-group>
    </div>
    <div
      style="width: 100%; height: 468rpx; margin-top: 40rpx"
      class="flex justify-content-center align-items-center flex-direction-column"
    >
      <div v-show="showEcharts" style="width: 100%; height: 468rpx">
        <div style="width: 100%; height: 368rpx" class="relative">
          <uni-ec-canvas
            v-if="data.length"
            ref="uni-ec-canvas"
            class="uni-ec-canvas"
            :canvas-id="'uni-ec-canvas'"
            :ec="setData()"
            :is-custom-tooltip="isCustomTooltip()"
          />
          <img src="@cdn?9dd4541a30ff" class="absolute right-1/10 bottom-1/5 w-214 h-84 opacity-10" alt="" />
        </div>
        <div v-if="!validBtn" class="flex-center gap-24 mt40">
          <div
            :class="['bottom-btn', validSale ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('总销售额')"
          >
            <div class="point-icon" style="background-color: #fec6c6"></div>
            <div class="leading-40">总销售额</div>
          </div>
          <div
            :class="['bottom-btn', validCommission ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('总预估佣金')"
          >
            <div class="point-icon" style="background-color: #b8acff"></div>
            <div>总预估佣金</div>
          </div>
          <div
            :class="['bottom-btn', validOrder ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('总订单数')"
          >
            <div class="point-icon" style="background-color: #fcebb0"></div>
            <div>总订单数</div>
          </div>
        </div>
        <div v-else class="mt40 grid grid-cols-3 gap-18">
          <div
            :class="['bottom-btn', validSale ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('有效销售额')"
          >
            <div class="point-icon" style="background-color: #fec6c6"></div>
            <div>有效销售额</div>
          </div>
          <div
            :class="['bottom-btn', validCommission ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('有效佣金')"
          >
            <div class="point-icon" style="background-color: #b8acff"></div>
            <div>有效佣金</div>
          </div>
          <div
            :class="['bottom-btn', validOrder ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('有效订单')"
          >
            <div class="point-icon" style="background-color: #fcebb0"></div>
            <div>有效订单</div>
          </div>
        </div>
      </div>
      <div v-show="!showEcharts" class="flex align-items-center flex-direction-column">
        <img src="@cdn?35a6c06e5e44" style="width: 200rpx; height: 70rpx" />
        <div class="c666 fs30 mt14">选品上蝉选，选爆品快人一步</div>
      </div>
    </div>
  </div>
</template>

<script>
import echartOption from '../line-chart-option'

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
      default: ''
    }
  },
  data() {
    return {
      validBtn: false,
      validSale: true,
      validOrder: true,
      validCommission: true,
      showEcharts: true,
      validArr: ['有效销售额', '有效订单', '有效佣金'],
      totalValidArr: ['总销售额', '总订单数', '总预估佣金']
    }
  },
  created() {},
  methods: {
    bottomChange(bl) {
      if (bl === '有效销售额' || bl === '总销售额') {
        this.validSale = !this.validSale
      } else if (bl === '有效订单' || bl === '总订单数') {
        this.validOrder = !this.validOrder
      } else if (bl === '有效佣金' || bl === '总预估佣金') {
        this.validCommission = !this.validCommission
      }
      this.$refs['uni-ec-canvas'].$curChart.dispatchAction({
        type: 'legendToggleSelect',
        // 图例名称
        name: bl
      })
    },
    setData() {
      return echartOption(this.data, this.dateType, this.validBtn)
    },
    initValidVal() {
      this.validSale = true
      this.validOrder = true
      this.validCommission = true
      const arr = this.validBtn ? this.validArr : this.totalValidArr
      arr.forEach((item) => {
        this.$refs['uni-ec-canvas'].$curChart.dispatchAction({
          type: 'legendSelect',
          // 图例名称
          name: item
        })
      })
    },
    validChange() {
      this.validBtn = !this.validBtn
      this.initValidVal()
    },
    showOrHide() {
      this.showEcharts = !this.showEcharts
    },
    isCustomTooltip() {}
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding: 32rpx 24rpx 40rpx;
  background-color: #fff;
  border-radius: 24rpx;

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
