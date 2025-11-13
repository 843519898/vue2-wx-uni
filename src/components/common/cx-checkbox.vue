<template>
  <div :style="{ width: width + 'rpx', height: height + 'rpx' }">
    <div
      :class="[isCheck ? 'select' : 'border', 'flex-center']"
      :style="{
        width: isCheck ? width + 'rpx' : width - 3 + 'rpx',
        height: isCheck ? height + 'rpx' : height - 3 + 'rpx'
      }"
    >
      <div class="relative" :style="{ top: width === 36 ? '2rpx' : '1rpx' }">
        <u-icon name="checkmark" :size="12" color="#FFFFFF"></u-icon>
      </div>
    </div>
  </div>
</template>

<script>
import { pluck } from 'ramda'

export default {
  name: 'CxCheckbox',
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
