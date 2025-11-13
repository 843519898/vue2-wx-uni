<template>
  <u-popup :show="show" mode="top" round="24rpx" :safe-area-inset-bottom="false" @close="close">
    <div class="pl24 pr24">
      <div :style="{ height }"></div>
      <scroll-view :style="{ maxHeight: `calc(100vh - ${height})` }" scroll-y>
        <div class="mt28">
          <div class="flex align-items-center mb12">
            <div class="c333 fs28">到手价</div>
            <div class="box flex align-items-center justify-content-center" style="margin-left: 148rpx">
              <span class="c333 num-font fs24 font-weight-600 relative" style="top: 2rpx">
                ¥{{ queryInfo.min_activity_price }}-¥{{ queryInfo.max_activity_price
                }}{{ queryInfo.max_activity_price === 100 ? '+' : '' }}
              </span>
            </div>
          </div>
          <vue-region-slider
            ref="vue-region-slider1"
            :fill-min-value="0"
            :min-value="queryInfo.min_activity_price"
            :fill-value="100"
            :max-value="queryInfo.max_activity_price"
            :step="1"
            @move="move($event, 'activity_price')"
          />
          <div class="flex justify-content-space-between w100p mt6 fs24 c999">
            <span>¥0</span>
            <span>¥100+</span>
          </div>
          <div class="flex align-items-center mb12 mt60">
            <div class="c333 fs28">佣金率</div>
            <div class="box flex align-items-center justify-content-center" style="margin-left: 148rpx">
              <span class="c333 num-font fs24 font-weight-600 relative" style="top: 2rpx">
                {{ queryInfo.min_cos_ratio }}%-{{ queryInfo.max_cos_ratio }}%
              </span>
            </div>
          </div>
          <vue-region-slider
            ref="vue-region-slider2"
            type="rate"
            :fill-min-value="0"
            :min-value="queryInfo.min_cos_ratio"
            :fill-value="100"
            :max-value="queryInfo.max_cos_ratio"
            :step="1"
            @move="move($event, 'cos_ratio')"
          />
          <div class="flex justify-content-space-between w100p mt6 fs24 c999">
            <span>0%</span>
            <span>100%</span>
          </div>
          <div class="flex align-items-center mb12 mt60">
            <div class="c333 fs28">服务费率</div>
            <div class="box flex align-items-center justify-content-center" style="margin-left: 120rpx">
              <span class="c333 num-font fs24 font-weight-600 relative" style="top: 2rpx">
                {{ queryInfo.min_service_ratio }}%-{{ queryInfo.max_service_ratio }}%
              </span>
            </div>
          </div>
          <vue-region-slider
            ref="vue-region-slider3"
            type="rate"
            :fill-min-value="0"
            :min-value="queryInfo.min_service_ratio"
            :fill-value="100"
            :max-value="queryInfo.max_service_ratio"
            :step="1"
            @move="move($event, 'service_ratio')"
          />
          <div class="flex justify-content-space-between w100p mt6 fs24 c999">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
        <div class="mt60">
          <div class="c333 fs28">免费领样</div>
          <div class="flex mt24">
            <div
              class="take-sample-box flex justify-content-center align-items-center"
              :class="queryInfo.is_free_sample === 2 ? 'active' : ''"
              @click="setIsFreeSample(2)"
            >
              免费领样
            </div>
            <div
              class="take-sample-box ml16 flex justify-content-center align-items-center"
              :class="queryInfo.is_free_sample === 1 ? 'active' : ''"
              @click="setIsFreeSample(1)"
            >
              自助购样
            </div>
          </div>
        </div>
        <div class="flex mt40 mb40">
          <div class="reset-btn w50p flex justify-content-center align-items-center" @click="reset">
            <span class="cff7752 fs28">重置</span>
          </div>
          <div class="confirm-btn w50p flex justify-content-center align-items-center" @click="confirm">
            <span class="cfff fs28">确认</span>
          </div>
        </div>
      </scroll-view>
    </div>
  </u-popup>
</template>

<script>
import vueRegionSlider from '@/pages_instool/components/vue-region-slider'
import { clone } from 'ramda'

export default {
  name: 'InstoolGoodsScreenPopup',
  components: {
    vueRegionSlider
  },
  props: {
    height: {
      type: String,
      default: '0px'
    }
  },
  data() {
    return {
      show: false,
      queryInfo: {
        // sort_column: 'base_score', //初始值综合
        // order_by: 'desc',
        // search_str: '',
        category: '',
        second_category: '',
        day_type: 3,
        min_cos_ratio: 0,
        max_cos_ratio: 100,
        min_activity_price: 0,
        max_activity_price: 100,
        min_service_ratio: 0,
        max_service_ratio: 100,
        is_free_sample: 2
      }
    }
  },
  methods: {
    open(queryInfo) {
      this.$emit('change', 'all', true)
      this.queryInfo = clone(queryInfo)
      this.show = true
      this.$nextTick().then(() => {
        this.init()
      })
    },
    init() {
      this.$refs['vue-region-slider1'].mount()
      this.$refs['vue-region-slider2'].mount()
      this.$refs['vue-region-slider3'].mount()
    },
    close() {
      this.show = false
      this.$emit('change', 'all', false)
    },
    confirm() {
      this.$emit('confirm', this.queryInfo)
      this.close()
    },
    move(e, k) {
      const key = `${e.custom.type}_${k}`
      this.queryInfo[key] = e.custom.curValue
    },
    setIsFreeSample(k) {
      if (k === this.queryInfo.is_free_sample) {
        this.queryInfo.is_free_sample = 0
      } else {
        this.queryInfo.is_free_sample = k
      }
    },
    reset() {
      this.queryInfo = {
        // sort_column: 'base_score', //初始值综合
        // order_by: 'desc',
        // search_str: '',
        category: '',
        second_category: '',
        day_type: 3,
        min_cos_ratio: 0,
        max_cos_ratio: 100,
        min_activity_price: 0,
        max_activity_price: 100,
        min_service_ratio: 0,
        max_service_ratio: 100,
        is_free_sample: 0
      }
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  width: 240rpx;
  height: 48rpx;
  background: #ebebeb;
  border-radius: 24rpx;
}

.take-sample-box {
  width: 160rpx;
  height: 60rpx;
  color: #333;
  background: #fff;
  border: 1rpx solid #d1d1d1;
  border-radius: 4rpx;

  &.active {
    color: #ff5110;
    background: #fff6f3;
    border: 1rpx solid #ff5110;
  }
}

.reset-btn {
  height: 86rpx;
  background: linear-gradient(90deg, rgb(255 135 85 / 25%) 0%, rgb(255 178 100 / 25%) 100%);
  border-radius: 50rpx 0rpx 0rpx 50rpx;
}

.confirm-btn {
  height: 86rpx;
  background: linear-gradient(90deg, #ff855a 0%, #ff5110 100%);
  border-radius: 0rpx 50rpx 50rpx 0rpx;
}
</style>
