<template>
  <view
    class="z-999 pl24 order-tabs-ref fixed"
    :style="{ backgroundColor: bgColor, top: fixedTop, transition: `all ease-in-out 0.15s` }"
  >
    <scroll-view scroll-x :style="'width: ' + tabsWidth" :scroll-into-view="timeDistance">
      <div class="fs24 flex align-items-center h-80 relative">
        <div
          v-for="(item, index) in list"
          :id="'scroll' + index"
          :key="index"
          :class="[current === index ? 'font-weight-600 cff5628' : '', 'br40 h-56 flex-center flex-shrink-0 z-10']"
          :style="'width: ' + itemWidth + 'rpx'"
          @click="onClickItem(index, item)"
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
  </view>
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
      default: 'calc(100vw - 124rpx)'
    },
    itemWidth: {
      type: [String, Number],
      default: 112
    },
    fixedTop: {
      type: String,
      default: ''
    },
    bgColor: {
      type: String,
      default: '#fff'
    }
  },
  data() {
    return {
      selectItemLeft: 0,
      timeDistance: 'scroll0'
    }
  },
  mounted() {
    // 获取组件高度
    const query = uni.createSelectorQuery().in(this)
    query
      .select('.order-tabs-ref')
      .boundingClientRect((data) => {
        if (data) {
          this.$emit('getHeight', data.height)
        }
      })
      .exec()
  },
  methods: {
    onClickItem(index, item) {
      this.timeDistance = 'scroll' + index
      this.selectItemLeft = index * Number(this.itemWidth)
      this.$emit('change', { index, ...item })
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
