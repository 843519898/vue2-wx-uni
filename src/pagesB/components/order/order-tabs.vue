<template>
  <scroll-view scroll-x :style="'width: ' + tabsWidth" :scroll-into-view="timeDistance">
    <div class="fs24 flex align-items-center h-80 relative">
      <div
        v-for="(item, index) in list"
        :id="'scroll' + index"
        :key="index"
        :class="[current === index ? 'font-weight-600 cff5628' : '', 'br40 h-56 flex-center flex-shrink-0 z-10']"
        :style="'width: ' + itemWidth + 'rpx'"
        @click="onClickItem(index)"
      >
        {{ item.name }}
      </div>
      <div
        v-if="current >= 0"
        class="absolute select-item br40 h-56 z-1"
        :style="{ left: selectItemLeft + 'rpx', 'min-width': itemWidth + 'rpx' }"
      ></div>
    </div>
  </scroll-view>
</template>

<script>
export default {
  name: 'OrderTabs',
  props: {
    list: {
      type: Array,
      default: () => []
    },
    current: {
      type: Number,
      default: () => 0
    },
    tabsWidth: {
      type: String,
      default: 'calc(100vw - 100rpx)'
    },
    itemWidth: {
      type: [String, Number],
      default: 112
    }
  },
  data() {
    return {
      selectItemLeft: 0,
      timeDistance: 'scroll0'
    }
  },
  mounted() {
    this.onClickItem(this.current)
  },
  methods: {
    onClickItem(index) {
      this.timeDistance = 'scroll' + index
      this.selectItemLeft = index * Number(this.itemWidth)
      this.$emit('change', { index })
    }
  }
}
</script>

<style lang="scss" scoped>
.select-item {
  top: 12rpx;
  background: rgb(255 197 182 / 20%);
  transition: all 300ms;
}
</style>
