<template>
  <div class="flex justify-content-center align-items-center">
    <div
      v-for="(item, index) in list"
      :key="index"
      class="flex flex-direction-column align-items-center mr16 ml16 relative"
      :style="[current === index ? activeStyle : inactiveStyle]"
      @click="onClickItem(item, index)"
    >
      <div>{{ item.name }}</div>
      <div v-if="current === index" class="tabs-line" :style="{ background: activeStyle.color }"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CxTabs',
  props: {
    current: {
      type: Number,
      default: () => 0
    },
    list: {
      type: Array,
      default: () => []
    },
    activeStyle: {
      type: Object,
      default: () => ({ fontSize: '44rpx', color: '#333', fontWeight: 600 })
    },
    inactiveStyle: {
      type: Object,
      default: () => ({ fontSize: '32rpx', color: '#666', fontWeight: 500 })
    }
  },
  methods: {
    onClickItem(item, index) {
      this.$emit('change', {
        ...item,
        index
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.tabs-line {
  position: absolute;
  bottom: -8rpx;
  left: 50%;
  width: 32rpx;
  height: 8rpx;
  background: #333;
  border-radius: 8rpx;
  transform: translateX(-50%);
}
</style>
