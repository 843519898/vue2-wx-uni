<template>
  <view :class="['sort-bg', 'flex', 'mb10']" style="position: sticky; z-index: 990" :style="{ top: customBar }">
    <view
      v-for="(item, index) in typeList"
      :key="index"
      class="flex flex-1 justify-content-center align-items-center"
      @click="onClickType(item, index)"
    >
      <span class="fs24 c666" :class="[indexType === index ? 'cff7752' : '']">{{ item.title }}</span>
      <view v-if="item.need_sort" class="flex flex-direction-column ml8">
        <u-icon name="arrow-up-fill" :color="selectColor(index, 'up')" size="7"></u-icon>
        <u-icon name="arrow-down-fill" :color="selectColor(index, 'down')" size="7" class="mt2"></u-icon>
      </view>
    </view>
  </view>
</template>
<script>
import Vue from 'vue'

export default {
  name: 'SimilarSort',
  props: {
    customBar: {
      type: String,
      default: () => {
        return Vue.prototype.customBar + Vue.prototype.statusBar + 44 + 'px'
      }
    },
    typeList: {
      type: Array,
      default: () => []
    },
    showNewIndex: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      indexType: 0,
      sortIndex: 'desc'
    }
  },
  methods: {
    onClickType(item, index) {
      if (this.indexType === index) {
        this.sortIndex = this.sortIndex === 'desc' ? 'asc' : 'desc'
      }
      this.indexType = index
      this.$emit('onClickType', item, index, this.sortIndex)
    },
    selectColor(index, type) {
      let color
      if (type === 'up') {
        color = this.sortIndex === 'desc' ? '#D8D8D8' : this.indexType === index ? '#FF7752' : '#D8D8D8'
      } else {
        color = this.sortIndex === 'desc' ? (this.indexType === index ? '#FF7752' : '#D8D8D8') : '#D8D8D8'
      }
      // callback && callback(color)
      this.$emit('selectColor', index, type, (val) => {
        color = val
      })
      return color
    }
  }
}
</script>

<style scoped lang="scss">
.sort-bg {
  height: 90rpx;
  background: #fff;
}
</style>
