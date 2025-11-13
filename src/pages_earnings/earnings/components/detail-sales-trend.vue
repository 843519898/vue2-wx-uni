<template>
  <div class="box">
    <div class="flex justify-content-space-between">
      <div class="flex">
        <div class="fs28 c333 font-weight-600">销售趋势</div>
        <div @click="showOrHide">
          <img
            v-if="showEcharts"
            style="width: 36rpx; height: 36rpx; margin-left: 8rpx"
            src="@cdn?2e060cf312d0"
            alt=""
          />
          <img v-else style="width: 36rpx; height: 36rpx; margin-left: 8rpx" src="@cdn?9bd7f3a33e89" alt="" />
        </div>
      </div>
      <div class="flex align-items-center">
        <div class="c666 font-weight-400 fs24">只看有效</div>
        <div class="ml8">
          <u-switch
            v-model="validBtn"
            size="16"
            space="2"
            active-color="#FF5628"
            inactive-color="#E6E6E6"
            @change="validChange"
          >
          </u-switch>
        </div>
      </div>
    </div>
    <div
      style="width: 100%; height: 468rpx; margin-top: 40rpx"
      class="flex justify-content-center align-items-center flex-direction-column"
    >
      <div v-show="showEcharts" style="width: 100%; height: 468rpx">
        <div style="width: 100%; height: 368rpx" class="relative">
          <uni-ec-canvas
            v-if="data.length"
            :key="dateType"
            ref="uni-ec-canvas"
            class="uni-ec-canvas"
            :canvas-id="'uni-ec-canvas'"
            :ec="echartOptions"
            :is-custom-tooltip="isCustomTooltip()"
          />
          <img src="@cdn?9dd4541a30ff" class="absolute right-1/10 bottom-1/5 w-214 h-84 opacity-10" alt="" />
        </div>
        <div v-if="!validBtn" class="grid grid-cols-3 gap-18 mt40">
          <div
            :class="['bottom-btn', validSale ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('总销售额')"
          >
            <div>总销售额</div>
            <div class="point-icon" style="background-color: #ff5628"></div>
          </div>
          <div
            :class="['bottom-btn', validOrder ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('总订单数')"
          >
            <div>总订单数</div>
            <div class="point-icon" style="background-color: #0c99ff"></div>
          </div>
          <div
            :class="['bottom-btn', validCommission ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('总预估佣金')"
          >
            <div>总预估佣金</div>
            <div class="point-icon" style="background-color: #03d696"></div>
          </div>
        </div>
        <div v-else class="mt40 grid grid-cols-3 gap-18">
          <div
            :class="['bottom-btn', validSale ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('有效销售额')"
          >
            <div>有效销售额</div>
            <div class="point-icon" style="background-color: #ff5628"></div>
          </div>
          <div
            :class="['bottom-btn', validOrder ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('有效订单')"
          >
            <div>有效订单</div>
            <div class="point-icon" style="background-color: #0c99ff"></div>
          </div>
          <div
            :class="['bottom-btn', validCommission ? 'bottom-btn-active' : 'bottom-btn-inactive']"
            @click="bottomChange('有效佣金')"
          >
            <div>有效佣金</div>
            <div class="point-icon" style="background-color: #03d696"></div>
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
  computed: {
    echartOptions() {
      return echartOption(this.data, this.dateType, this.validBtn)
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
      this.$refs['uni-ec-canvas'].$curChart?.dispatchAction?.({
        type: 'legendToggleSelect',
        // 图例名称
        name: bl
      })
    },
    // setData() {
    //   return echartOption(this.data, this.dateType, this.validBtn)
    // },
    initValidVal() {
      this.validSale = true
      this.validOrder = true
      this.validCommission = true
      const arr = this.validBtn ? this.validArr : this.totalValidArr
      arr.forEach((item) => {
        this.$refs['uni-ec-canvas'].$curChart?.dispatchAction?.({
          type: 'legendSelect',
          // 图例名称
          name: item
        })
      })
    },
    validChange() {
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
    width: 100%;
    height: 60rpx;
    font-size: 24rpx;
    font-weight: 400;
    color: #333;
    cursor: pointer;
    background-color: #fff;
    //padding-right: 20rpx;
    border-radius: 8rpx;
    justify-content: center;
    align-items: center;
  }

  .bottom-btn-inactive {
    border: 2rpx solid #e3e4e5;
  }

  .bottom-btn-active {
    border: 2rpx solid #ff7752;

    &::after {
      position: absolute;
      top: 0;
      left: 0;
      width: 36rpx;
      height: 36rpx;
      background-image: url('https://cdn-static.chanmama.com/sub-module/static-file/f/0/b8dbbb0ee9');
      background-repeat: no-repeat;
      background-size: contain;
      content: '';
    }
  }

  .point-icon {
    width: 8rpx;
    height: 8rpx;
    margin-left: 8rpx;
    border-radius: 4rpx;
  }
}
</style>
