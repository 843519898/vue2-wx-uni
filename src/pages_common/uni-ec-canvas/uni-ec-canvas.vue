<template>
  <canvas
    ref="canvas"
    type="2d"
    class="ec-canvas"
    :canvas-id="canvasId"
    @init="init"
    @touchstart="touchStart"
    @touchmove="touchMove"
    @touchend="touchEnd"
  >
  </canvas>
</template>

<script>
import WxCanvas from './wx-canvas'
import * as echarts from './echarts'
import { mergeDeepLeft } from 'ramda'
import { getNumberShow } from '@/utils/tools'

let ctx
let _canvasNode

const defaultEchartWatermark = 'https://cdn-static.chanmama.com/sub-module/static-file/2/d/6ad57b0ba7'

function wrapTouch(event) {
  for (let i = 0; i < event.touches.length; ++i) {
    const touch = event.touches[i]
    touch.offsetX = touch.x
    touch.offsetY = touch.y
  }
  return event
}

export default {
  props: {
    canvasId: {
      type: String,
      default: () => {
        return 'ec-canvas'
      }
    },
    ec: {
      type: [Object, Array]
    },
    isCustomTooltip: {
      type: Function,
      default: () =>
        function (params) {
          let res = ''
          res +=
            params[0].name +
              `
` +
              params[0].seriesName +
              ': ' +
              getNumberShow(params[0].data) ?? params[0].data
          return res
        }
    }
  },
  data() {
    return {
      $curChart: {},
      toHandleList: []
    }
  },
  watch: {
    'ec.option': {
      deep: true,
      handler(val, oldVal) {
        this.setOption(val)
      }
    }
  },
  mounted() {
    //#ifdef H5
    this.init()
    //#endif
  },
  onReady: function () {
    if (!this.ec) {
      console.warn(
        '组件需绑定 ec 变量，例：<ec-canvas id="mychart-dom-bar" ' +
          'canvas-id="mychart-bar" ec="{{ ec }}"></ec-canvas>'
      )
      return
    }
    if (!this.ec.lazyLoad) {
      this.init()
    }
  },
  methods: {
    addGraphic(option) {
      return option
      // if (option) {
      //   option = option |> clone
      //   if (Array.isArray(option.graphic)) {
      //     for (let i = 0; i < option.graphic.length; i++) {
      //       option.graphic[i] = this.margeOptions(option.graphic[i])
      //     }
      //   } else {
      //     option.graphic = this.margeOptions(option.graphic)
      //   }
      // }
      // return option
    },
    margeOptions(optionGraphic) {
      const echartWatermark = _canvasNode.createImage()
      const graphic = {
        type: 'image',
        id: 'logo',
        left: '15%',
        bottom: '40%',
        z: -1,
        origin: [10, 10],
        cursor: 'auto',
        style: {
          image: defaultEchartWatermark,
          width: 90,
          height: 34,
          option: 1
        }
      }
      if (optionGraphic) {
        optionGraphic = mergeDeepLeft(graphic, optionGraphic)
        const type = typeof optionGraphic.style.image
        if (type == 'string') {
          echartWatermark.src = optionGraphic.style.image
        }
      } else {
        echartWatermark.src = defaultEchartWatermark
        optionGraphic = graphic
      }
      optionGraphic.style.image = echartWatermark
      const {
        style: { width, height }
      } = optionGraphic
      echartWatermark.height = width
      echartWatermark.width = height
      return optionGraphic
    },
    init(callback) {
      //#ifdef H5
      this.initByH5()
      return
      //#endif
      // eslint-disable-next-line no-unreachable
      console.log('使用新版canvas，<canvas type="2d"/>')
      this.initByNewWay(callback)
    },
    initByH5(callback) {
      const canvas = this.$refs.canvas.$el
      this.$curChart = echarts.init(canvas)
      this.$curChart.setOption(this.ec.option)
      this.$emit('inited', this.$curChart)
    },
    initByNewWay(callback) {
      const that = this
      // version >= 2.9.0：使用新的方式初始化
      const query = wx.createSelectorQuery().in(this)
      query
        .select('.ec-canvas')
        .fields({
          node: true,
          size: true
        })
        .exec((res) => {
          if (res[0] === null) {
            return
          }
          const canvasNode = res[0].node
          _canvasNode = canvasNode
          const canvasDpr = wx.getSystemInfoSync().pixelRatio
          const canvasWidth = res[0].width
          const canvasHeight = res[0].height

          const ctx = canvasNode.getContext('2d')

          const canvas = new WxCanvas(ctx, that.canvasId, true, canvasNode)
          echarts.setCanvasCreator(() => {
            return canvas
          })

          if (typeof callback === 'function') {
            that.$curChart = callback(canvas, canvasWidth, canvasHeight, canvasDpr)
          } else if (that.ec) {
            that.$curChart = that.initChart(canvas, canvasWidth, canvasHeight, canvasDpr)
          } else {
            that.triggerEvent('init', {
              canvas: canvas,
              width: canvasWidth,
              height: canvasHeight,
              devicePixelRatio: canvasDpr
            })
          }
        })
    },
    setOption(val) {
      if (!this.$curChart || !this.$curChart.setOption) {
        this.toHandleList.push(val)
      } else {
        const option = this.addGraphic(val)
        try {
          if (option && option.tooltip) {
            option.tooltip.formatter = this.isCustomTooltip
          }
          this.$curChart.setOption(option)
        } catch (e) {
          console.log(e)
        }
      }
    },
    canvasToTempFilePath(opt) {
      const query = wx.createSelectorQuery().in(this)
      query
        .select('.ec-canvas')
        .fields({
          node: true,
          size: true
        })
        .exec((res) => {
          const canvasNode = res[0].node
          opt.canvas = canvasNode
          wx.canvasToTempFilePath(opt)
        })
    },

    touchStart(e) {
      if (this.ec.stopTouchEvent) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      this.$emit('touchstart', e)
      if (this.$curChart && e.touches.length > 0) {
        var touch = e.touches[0]
        var handler = this.$curChart.getZr().handler
        if (handler) {
          handler.dispatch('mousedown', {
            zrX: touch.x,
            zrY: touch.y
          })
          handler.dispatch('mousemove', {
            zrX: touch.x,
            zrY: touch.y
          })
          handler.processGesture(wrapTouch(e), 'start')
        }
      }
    },

    touchMove(e) {
      if (this.ec.stopTouchEvent) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      this.$emit('touchmove', e)
      if (this.$curChart && e.touches.length > 0) {
        var touch = e.touches[0]
        var handler = this.$curChart.getZr().handler
        if (handler) {
          handler.dispatch('mousemove', {
            zrX: touch.x,
            zrY: touch.y
          })
          handler.processGesture(wrapTouch(e), 'change')
        }
      }
    },

    touchEnd(e) {
      if (this.ec.stopTouchEvent) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      this.$emit('touchend', e)
      if (this.$curChart) {
        const touch = e.changedTouches ? e.changedTouches[0] : {}
        var handler = this.$curChart.getZr().handler
        if (handler) {
          handler.dispatch('mouseup', {
            zrX: touch.x,
            zrY: touch.y
          })
          handler.dispatch('click', {
            zrX: touch.x,
            zrY: touch.y
          })
          handler.processGesture(wrapTouch(e), 'end')
        }
      }
    },

    initChart(canvas, width, height, canvasDpr) {
      const option = this.addGraphic(this.ec.option)
      if (!option) return
      this.$curChart = echarts.init(canvas, null, {
        width: width,
        height: height,
        devicePixelRatio: canvasDpr
      })
      canvas.setChart(this.$curChart)

      this.$curChart.setOption(option)
      this.$emit('inited', this.$curChart)
      return this.$curChart
    }
  }
}
</script>

<style lang="scss">
.ec-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
