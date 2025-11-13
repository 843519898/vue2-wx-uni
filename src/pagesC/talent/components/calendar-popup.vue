<template>
  <u-popup :show="show" mode="bottom" round="16rpx" :overlay="false" z-index="10074" @close="onClose">
    <div class="text-align-center pt20 relative">
      <span class="fs32 font-weight-500 c333">日期选择</span>
      <div class="absolute" style="top: 30rpx; right: 30rpx" @click="onClose">
        <u-icon name="close" size="32rpx"></u-icon>
      </div>
    </div>
    <div style="height: 980rpx" class="flex flex-flow-row-wrap mt20">
      <div
        v-for="(item, index) in list"
        :key="index"
        style="width: 136rpx; height: 64rpx"
        :class="[current === index ? 'active-box' : 'box', 'flex-center', 'fs24', 'br36', 'ml24']"
        @click="onClickItem(item, index)"
      >
        {{ item.name }}
      </div>
    </div>
  </u-popup>
</template>

<script>
import { getWeekDate, lastNDay, todayday } from '@/utils/date'

export default {
  name: 'CalendarPopup',
  data() {
    return {
      show: false,
      current: -1,
      list: [
        {
          name: '今日动态',
          key: todayday()
        },
        {
          name: '昨日动态',
          key: lastNDay(1)
        },
        {
          name: '本周动态',
          key: [getWeekDate({ baselineDate: new Date() })[0], todayday()[0]]
        },
        {
          name: '上周动态',
          key: getWeekDate({ baselineDate: new Date(), range: -7 })
        }
      ]
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.$emit('onClosePopup')
      this.show = false
    },
    onClickItem(item, index) {
      this.current = index
      this.$emit('onSelectDate', item)
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  color: #000;
  background: #f6f6f6;
}

.active-box {
  color: #ff5628;
  background: #fff1ee;
  border: 2rpx solid #ff5628;
}
</style>
