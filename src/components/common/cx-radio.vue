<template>
  <div class="flex align-items-center" :class="{ disabled: disabled }" @click="btnClick">
    <img v-show="value" src="@cdn?2dba8100fea9" :style="{ width: width + 'rpx', height: width + 'rpx' }" alt="" />
    <img v-show="!value" src="@cdn?6b6c015d7f00" :style="{ width: width + 'rpx', height: width + 'rpx' }" alt="" />
    <div :style="{ 'margin-left': left + 'rpx' }">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: 'CxRadio',
  props: {
    value: {
      default: false,
      type: Boolean
    },
    disabled: {
      default: false,
      type: Boolean
    },
    left: {
      default: 16,
      type: [String, Number]
    },
    width: {
      default: 46,
      type: [String, Number]
    }
  },
  methods: {
    btnClick() {
      if (this.disabled) return false
      this.$emit('change', !this.value)
    }
  }
}
</script>

<style lang="scss" scoped>
.disabled {
  cursor: not-allowed;
  filter: brightness(50%);
}
</style>
