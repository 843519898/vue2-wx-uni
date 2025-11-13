<template>
  <div>
    <div class="flex align-items-center justify-content-space-between">
      <scroll-view scroll-x :style="{ width: tabsWidth }" :scroll-into-view="timeDistance">
        <div class="fs24 flex align-items-center h-80 relative text-#4E5969">
          <div
            v-for="(item, index) in list"
            :id="'scroll' + index"
            :key="index"
            :class="[
              current === index ? 'font-weight-600 cff5628' : '',
              'br40 h-56 flex-center flex-shrink-0 z-10'
            ]"
            :style="{ width: itemWidth + 'rpx' }"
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
      <div class="flex-shrink date-box-right flex justify-end align-items-center" @click="onOpenDate">
        <img src="@cdn?8bf29c5c2b0b" class="w-40 h-40" />
      </div>
    </div>
    <div class="u-popup-zindex-10099">
      <u-calendar
        :show="chooseDateShow"
        title="自定义周期"
        color="#FF5628"
        mode="range"
        month-num="36"
        :max-range="90"
        round="24rpx"
        :min-date="minDate"
        :max-date="maxDate"
        allow-same-day
        close-on-click-overlay
        :default-date="defaultDate"
        range-prompt="周期最多支持90天"
        @confirm="confirmDate"
        @close="onCloseDate"
      >
      </u-calendar>
    </div>
  </div>
</template>

<script>
import { lastNDay, todayday } from '@/utils/date'
import { dateList } from '@/pagesB/earnings/enum.js'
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
      default: 'calc(100% - 70rpx)'
    },
    itemWidth: {
      type: [String, Number],
      default: 112
    },
    minDate: {
      type: [String, Number],
      default: lastNDay(90)[0]
    },
    maxDate: {
      type: [String, Number],
      default: todayday()[0]
    }
  },
  data() {
    return {
      selectItemLeft: this.current * Number(this.itemWidth) + (this.itemWidth - 32) / 2,
      timeDistance: 'scroll0',
      defaultDate: [],
      chooseDateShow: false
    }
  },
  watch: {
    current(index) {
      this.selectItemLeft = index * Number(this.itemWidth) + (this.itemWidth - 32) / 2
    }
  },
  mounted() {},
  methods: {
    onClickItem(index, item) {
      this.timeDistance = 'scroll' + index
      this.selectItemLeft = index * Number(this.itemWidth) + (this.itemWidth - 32) / 2
      this.defaultDate = item.value
      this.$emit('change', { index, ...item })
    },
    onOpenDate() {
      uni.hideTabBar()
      this.chooseDateShow = true
    },
    onCloseDate() {
      this.chooseDateShow = false
      setTimeout(() => {
        uni.showTabBar()
      }, 500)
    },
    confirmDate(data) {
      this.$emit('change', { index: -1, value: data })
      this.onCloseDate()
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
