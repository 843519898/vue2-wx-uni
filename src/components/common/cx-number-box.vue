<template>
  <div class="flex br8" :style="{ border: '2rpx solid ' + borderColor }" :class="{ disabled: disabled }">
    <div
      ref="reduceRef"
      class="reduce-box"
      :style="{ width: inputHeight + 'rpx', height: inputHeight + 'rpx', 'background-color': bgColor }"
      :class="{ disabled: value <= min }"
      @touchstart="reduceTouchStart"
      @touchend="reduceTouchEnd"
    >
      <u-icon name="minus" :size="inputHeight / 3"></u-icon>
    </div>
    <input
      :value="value"
      type="number"
      :style="{ width: inputWidth + 'rpx', height: inputHeight + 'rpx' }"
      class="pl8 pr8 fs20"
      :custom-style="{ padding: '0 8rpx' }"
      :disabled="disabled"
      :adjust-position="false"
      maxlength="5"
      placeholder=""
      bindlur="inputBlur"
      @input="inputChange"
      @focus="inputFocus"
      @blur="inputBlur"
    />
    <div
      ref="addRef"
      class="add-box"
      :style="{ width: inputHeight + 'rpx', height: inputHeight + 'rpx', 'background-color': bgColor }"
      :class="{ disabled: value >= max }"
      @touchstart="addTouchStart"
      @touchend="addTouchEnd"
    >
      <u-icon name="plus" :size="inputHeight / 3"></u-icon>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CxNumberBox',
  model: {
    // value
  },
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    inputHeight: {
      default: 60,
      type: [Number, String]
    },
    inputWidth: {
      default: 100,
      type: [Number, String]
    },
    bgColor: {
      default: '#f2f3f5',
      type: String
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      default: 99999,
      type: Number
    },
    color: {
      default: '#323233',
      type: String
    },
    borderColor: {
      default: '#e9ebf0',
      type: String
    },
    disabled: {
      default: false,
      type: Boolean
    },
    step: {
      type: Number,
      default: 50
    }
  },
  data() {
    return {
      touchTime: 0,
      intervalMet: null
    }
  },
  mounted() {
    //#ifdef H5
    this.$refs.reduceRef.addEventListener('contextmenu', function (e) {
      e.preventDefault()
    })
    this.$refs.addRef.addEventListener('contextmenu', function (e) {
      e.preventDefault()
    })
    //#endif
  },
  beforeDestroy() {
    clearInterval(this.intervalMet)
    //#ifdef H5
    this.$refs.reduceRef.removeEventListener('contextmenu', function (e) {})
    this.$refs.addRef.removeEventListener('contextmenu', function (e) {})
    //#endif
  },
  methods: {
    inputChange(e) {
      this.$emit('input', e.target.value)
    },
    reduceTouchComputed() {
      let val = this.value - 0 - this.step
      if (val < this.min) {
        val = this.min
        clearInterval(this.intervalMet)
      }
      this.$emit('input', val)
    },
    addTouchComputed() {
      let val = this.value - 0 + this.step
      if (val > this.max) {
        val = this.max
        clearInterval(this.intervalMet)
      }
      this.$emit('input', val)
    },
    continueTouch(touchType) {
      clearInterval(this.intervalMet)
      this.intervalMet = setInterval(() => {
        if (touchType === 'reduce') {
          this.reduceTouchComputed()
        } else {
          this.addTouchComputed()
        }
      }, 250)
    },
    reduceTouchStart(e) {
      this.reduceTouchComputed()
      this.touchTime = e.timeStamp.toFixed(2)
      this.continueTouch('reduce')
    },
    reduceTouchEnd(e) {
      this.touchTime = 0
      clearInterval(this.intervalMet)
    },
    addTouchStart(e) {
      this.addTouchComputed()
      this.touchTime = e.timeStamp.toFixed(2)
      this.continueTouch('add')
    },
    addTouchEnd(e) {
      this.touchTime = 0
      clearInterval(this.intervalMet)
    },
    inputFocus(e) {
      console.log('insede', e)
      this.$emit('inputFocus', e.detail.height)
    },
    inputBlur(e) {
      this.$emit('inputBlur', 0)
    }
  }
}
</script>

<style lang="scss" scoped>
.disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.reduce-box {
  display: flex;
  border-right: 2rpx solid #e9ebf0;
  border-radius: 8rpx 0 0 8rpx;
  user-select: none;
  justify-content: center;
  align-items: center;
}

.add-box {
  display: flex;
  border-left: 2rpx solid #e9ebf0;
  border-radius: 0 8rpx 8rpx 0;
  user-select: none;
  justify-content: center;
  align-items: center;
}

* {
  -webkit-touch-callout: none;
  user-select: none;
}
</style>
