<template>
  <div :style="{ width: width + 'rpx', height: height + 'rpx' }">
    <div
      :class="['flex-center box-sizing-border-box']"
      :style="{
        width: isCheck ? width + 'rpx' : width + 'rpx',
        height: isCheck ? height + 'rpx' : height + 'rpx',
        borderRadius: '50%',
        border: isCheck ? 'none' : `${borderLine}rpx solid #d8d8d8`,
        background: isCheck ? backgroundColor : ''
      }"
    >
      <img src="@cdn?213bcb819fc0" class="w-24 h-18" />
    </div>
  </div>
</template>

<script>
import { pluck } from 'ramda'

export default {
  name: 'CxACheckbox',
  props: {
    checkId: {
      type: [Number, String],
      default: () => 0
    },
    list: {
      type: Array,
      default: () => []
    },
    width: {
      type: Number,
      default: () => 36
    },
    height: {
      type: Number,
      default: () => 36
    },
    borderLine: {
      type: Number,
      default: () => 3
    },
    backgroundColor: {
      type: String,
      default: () => '#ff5628'
    }
  },
  computed: {
    isCheck() {
      const idx = this.list |> pluck('id')
      return idx.indexOf(this.checkId) !== -1
    }
  }
}
</script>

<style lang="scss" scoped>
.border {
  border: 3rpx solid #d8d8d8;
  border-radius: 50%;
}

.select {
  background: #ff5628;
  border-radius: 50%;
}
</style>
