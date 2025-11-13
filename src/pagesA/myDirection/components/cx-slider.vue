<template>
  <div
    id="cx-slider-container"
    class="overflow-hidden relative"
    :style="{ backgroundColor, borderRadius, opacity: isOpacity ? 0.4 : 1 }"
    @touchmove.stop.prevent="touchmove"
    @touchend="touchend"
  >
    <div
      class="active absolute t0 b0 l0 z1"
      :style="{ width: `${activeWidth}%`, background: activeBackground, borderRadius }"
    ></div>
    <div class="w100p t0 b0 l0 r0 relative z3">
      <slot :percent="percent"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CxSlider',
  props: {
    index: Number,
    changedList: {
      type: Array,
      default: () => []
    },
    defaultPercent: {
      type: Number,
      default: 0
    },
    // 滑块背景
    backgroundColor: {
      type: String,
      default: '#F8F8F8'
    },
    // 滑块激活背景
    activeBackgroundColor: {
      type: String,
      default: 'linear-gradient(90deg, #FFCEC0 0%, #FFCBD5 100%)'
    },
    borderRadius: {
      type: String,
      default: '48rpx'
    },
    isOpacity: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      commentWidth: 0,
      percent: 0
    }
  },
  computed: {
    activeBackground() {
      return `${this.activeBackgroundColor} no-repeat`
    },
    activeWidth() {
      return this.percent * 100
    }
  },
  watch: {
    defaultPercent: {
      handler(v) {
        this.percent = v
      },
      immediate: true
    },
    percent(v) {
      this.$emit('percentChange', v)
    }
  },
  async mounted() {
    this.commentWidth = await this.getCommentWidth()
  },
  methods: {
    async getCommentWidth() {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery().in(this)
        query.select('#cx-slider-container').boundingClientRect()
        // query.selectViewport().scrollOffset()
        query.exec(function (res) {
          // console.log(res)
          const width = res[0].width
          resolve(width)
        })
      })
    },
    touchmove(e) {
      if (!this.changedList.includes(this.index)) {
        return
      }
      // 手指距离屏幕左边
      const touchLeft = e.touches[0].clientX
      // 组件距离左边
      const currentLeft = e.currentTarget.offsetLeft
      // 手指距离组件左边
      const leftOffset = touchLeft - currentLeft
      const percent = leftOffset / this.commentWidth
      this.percent = setPercent(percent)
    },
    touchend(e) {
      // 手指距离屏幕左边
      const touchLeft = e.changedTouches[0].clientX
      // 组件距离左边
      const currentLeft = e.currentTarget.offsetLeft
      // 手指距离组件左边
      const leftOffset = touchLeft - currentLeft
      const percent = leftOffset / this.commentWidth
      this.percent = setPercent(percent)
      this.$emit('touchEnd', this.percent)
    }
  }
}

function setPercent(percent) {
  return do {
    if (percent > 1) {
      1
    } else if (percent < 0) {
      0
    } else {
      percent
    }
  }
}
</script>

<style lang="scss" scoped></style>
