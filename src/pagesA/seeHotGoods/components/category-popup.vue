<template>
  <u-popup
    :show="show"
    mode="top"
    :z-index="10"
    :round="24"
    :overlay="false"
    @open="onClickOpen"
    @close="onClickClose"
  >
    <div>
      <!-- #ifdef H5 -->
      <div :style="{ height: top + 90 + 'rpx' }"></div>
      <!-- #endif -->
      <!-- #ifdef MP -->
      <div :style="{ height: top + 'rpx' }"></div>
      <!-- #endif -->
      <div class="pl24 pr12 flex flex-flow-row-wrap">
        <div
          v-for="(item, index) in options"
          :key="index"
          class="br30 mb24 pt10 pb10 pl24 pr24 mr12"
          :style="{ border: value === index ? '1rpx solid #FF5628' : '1rpx solid #D1D1D1' }"
          @click="onClickItem(item, index)"
        >
          <div :class="['fs24', value === index ? 'cff5628' : item.disabled ? 'c999' : 'c333']">
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'CategoryPopup',
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    value: {
      type: Number,
      default: 0
    },
    options: {
      type: Array,
      default: () => []
    },
    top: {
      type: Number,
      default: () => 300
    }
  },
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onClickItem({ value, disabled }, index) {
      if (disabled) return
      this.show = false
      this.$emit('input', index)
      this.$emit('ok', value)
    },
    onClickOpen() {
      this.$emit('open', this.value)
    },
    onClickClose() {
      this.$emit('close', this.value)
    }
  }
}
</script>

<style scoped></style>
