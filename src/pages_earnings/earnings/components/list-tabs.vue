<template>
  <div>
    <scroll-view scroll-x :style="'width: ' + tabsWidth" :scroll-into-view="timeDistance">
      <div class="text-24 flex align-items-center h-80 relative">
        <div
          v-for="(item, index) in list"
          :id="'scroll' + index"
          :key="index"
          :class="[currentIndex === index ? 'font-weight-600 cff5628' : '', 'h-56 flex-center flex-shrink-0 z-10']"
          :style="'width: ' + itemWidth + 'rpx'"
          @click="onClickItem(index, item)"
        >
          {{ item.name }}
        </div>
        <div
          v-if="current >= 0"
          class="absolute select-item br40 z-1 w-32 h-8 rounded-4 bg-#FF5628"
          :style="{ left: selectItemLeft + 'rpx' }"
        ></div>
      </div>
    </scroll-view>
  </div>
</template>

<script>
import { lastNDay, todayday } from '@/utils/date'
import { dateList } from '@/pages_earnings/earnings/enum.js'
export default {
  name: 'DateTabs',
  props: {
    list: {
      type: Array,
      default: () => dateList
    },
    current: {
      type: Number,
      default: () => 0
    },
    tabsWidth: {
      type: String,
      default: '100%'
    },
    itemWidth: {
      type: [String, Number],
      default: 136
    }
  },
  data() {
    return {
      selectItemLeft: 0 * Number(this.itemWidth) + (this.itemWidth - 32) / 2,
      timeDistance: 'scroll0',
      defaultDate: [],
      chooseDateShow: false,
      currentIndex: 0
    }
  },
  created() {
    this.currentIndex = this.current
  },
  methods: {
    onClickItem(index, item) {
      this.currentIndex = index
      this.timeDistance = 'scroll' + index
      this.selectItemLeft = index * Number(this.itemWidth) + (this.itemWidth - 32) / 2
      this.$emit('change', { index, ...item })
    },
    onOpenDate() {
      this.chooseDateShow = true
    },
    onCloseDate() {
      this.chooseDateShow = false
    }
  }
}
</script>

<style lang="scss" scoped>
.select-item {
  bottom: 8rpx;
  transition: all 300ms;
}

.date-box-right {
  width: 70rpx;
  height: 80rpx;
}
</style>
