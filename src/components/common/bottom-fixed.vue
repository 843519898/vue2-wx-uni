<template>
  <div class="fix-box" :style="{ background: bgColor }">
    <slot></slot>
    <div class="u-safe-area-inset-bottom"></div>
  </div>
</template>

<script>
export default {
  name: 'BottomFixed',
  props: {
    bgColor: {
      default: '#fff'
    }
  }
}
</script>

<style lang="scss" scoped>
.fix-box {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100vw;
  box-shadow: 0 -3px 11px 4px rgb(147 147 147 / 15%);
}
</style>
