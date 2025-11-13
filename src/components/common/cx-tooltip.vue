<template>
  <div class="relative">
    <div @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd">
      <slot></slot>
    </div>
    <div
      v-if="isShowToolTip"
      class="absolute text-#FFF text-24 pt-8 pb-8 pl-24 pr-24 rounded-12 bottom-50 nowrap -right-15"
      style="background: rgb(0 0 0 / 70%)"
    >
      {{ content }}
      <img src="@cdn?539707f9143a" class="absolute right-20 -bottom-6 w-20 h-8" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'CxTooltip',
  props: {
    content: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      isShowToolTip: false,
      touchTimer: ''
    }
  },
  methods: {
    handleTouchStart() {
      this.touchTimer = setTimeout(() => {
        this.isShowToolTip = true
      }, 500)
    },
    handleTouchMove() {
      this.isShowToolTip = false
      clearTimeout(this.touchTimer)
    },
    handleTouchEnd() {
      this.isShowToolTip = false
      clearTimeout(this.touchTimer)
    }
  }
}
</script>

<style scoped lang="scss"></style>
