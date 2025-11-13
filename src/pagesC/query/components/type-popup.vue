<template>
  <u-popup
    :show="show"
    :mode="mode"
    round="24rpx"
    :z-index="zIndex"
    :overlay-style="{ zIndex: zIndex }"
    :safe-area-inset-bottom="false"
    @open="onClickOpen"
    @close="onClickClose"
  >
    <div>
      <div v-if="mode === 'top'" :style="{ paddingTop: dropdownBottom }"></div>
      <div class="pl32 pr32 nowrap">
        <div
          v-for="(item, index) in options"
          :key="index"
          style="height: 100rpx"
          class="flex align-items-center justify-content-space-between border-bottom-1"
          @click="onClickItem(item)"
        >
          <div class="flex align-items-center flex-1">
            <div :class="['fs24', value === item.value ? 'cff5628' : item.disabled ? 'c999' : 'c333']">
              {{ item.label }}
            </div>
            <div class="fs24 c999 ellipsis ml32 flex-shrink-0" style="max-width: 550rpx">{{ item.desc }}</div>
          </div>
          <div style="width: 30rpx" class="flex-shrink-0">
            <img v-if="value === item.value" src="@cdn?2f46221d1151" style="width: 24rpx; height: 24rpx" />
          </div>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'TypePopup',
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    value: {
      type: String,
      default: ''
    },
    options: {
      type: Array,
      default: () => []
    },
    top: {
      type: Number,
      default: () => 289
    },
    mode: {
      type: String,
      default: 'top'
    },
    zIndex: {
      type: Number,
      default: 10075
    },
    dropdownBottom: {
      type: String,
      default: '0px'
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
    onClickItem({ value, disabled }) {
      if (disabled) return
      this.onClickClose()
      this.$emit('input', value)
      this.$emit('ok', value)
    },
    onClickOpen() {
      this.$emit('open', this.value)
    },
    onClickClose() {
      this.show = false
      this.$emit('close', this.value)
    }
  }
}
</script>

<style scoped></style>
