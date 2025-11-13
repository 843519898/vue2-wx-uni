<template>
  <u-popup :show="show" mode="center" round="24rpx" @close="onClose">
    <div style="width: 686rpx">
      <div class="flex justify-content-space-between align-items-center pl24 pr24 pt24">
        <div class="c333 fs24">商家体验分</div>
        <u-icon name="close" @click="onClose"></u-icon>
      </div>
      <div class="mt10 cmm-watermark p24">
        <uni-ec-canvas
          ref="shopEchartRef"
          :force-use-old-canvas="forceUseOldCanvas"
          class="uni-ec-canvas"
          :canvas-id="'uni-ec-canvas'"
          :ec="setData()"
        />
      </div>
    </div>
  </u-popup>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../../../chart-config/shop/line-chart-option'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'ScoreEchartPopup',
  components: {
    uniEcCanvas
  },
  props: {
    chartShopData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false
    }
  },
  computed: {
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    }
  },
  methods: {
    onOpen(charts) {
      this.show = true
      this.$nextTick(() => {
        this.$refs.shopEchartRef.init()
      })
    },
    onClose() {
      this.show = false
    },
    setData() {
      return echartOption(this.chartShopData)
    }
  }
}
</script>

<style lang="scss" scoped>
.uni-ec-canvas {
  display: block;
  width: 100%;
  height: 300rpx;
}
</style>
