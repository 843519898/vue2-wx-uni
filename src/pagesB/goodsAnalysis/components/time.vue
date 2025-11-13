<template>
  <div>
    <div class="bg-f flex overflow-hidden" :style="{ height: tabsHeight + 'rpx' }">
      <div :class="['flex-1', current === 6 ? 'order-none-tabs' : 'ui-order-tabs']">
        <u-tabs
          :list="tabList"
          :scrollablel="true"
          :current="current"
          :inactive-style="{ color: '#333333' }"
          :active-style="{ color: '#FF7752' }"
          line-color="#ff7752"
          :item-style="{
            background: '#FFFFFF',
            height: tabsHeight + 'rpx',
            fontSize: '28rpx',
            color: '#333333'
          }"
          class="choose-date relative"
          @change="onChangeTabs"
        ></u-tabs>
      </div>
      <div class="custom-date flex justify-content-center align-items-center" @click="showDateChoose">
        <img v-show="!cutsomClick" style="width: 40rpx; height: 40rpx" src="@cdn?7772bd39988f" alt="" />
        <img v-show="cutsomClick" style="width: 40rpx; height: 40rpx" src="@cdn?d662d9f7ad30" alt="" />
      </div>
    </div>
    <div v-if="overTimeTop && !overTimeBottom && false" class="bottom_time bg-f flex overflow-hidden">
      <div :class="['flex-1', current === 6 ? 'order-none-tabs' : 'ui-order-tabs']">
        <u-tabs
          :list="tabList"
          :scrollablel="true"
          :current="current"
          :active-style="{ fontSize: '28rpx', color: '#FF5628', fontWeight: 500 }"
          :inactive-style="{ color: '#333333', fontSize: '28rpx' }"
          line-color="#ff7752"
          :line-width="16"
          :line-height="4"
          class="choose-date relative"
          @change="onChangeTabs"
        ></u-tabs>
      </div>
      <div class="bottom-custom-date flex justify-content-center align-items-center" @click="showDateChoose">
        <img v-show="!cutsomClick" style="width: 40rpx; height: 40rpx" src="@cdn?7772bd39988f" alt="" />
        <img v-show="cutsomClick" style="width: 40rpx; height: 40rpx" src="@cdn?d662d9f7ad30" alt="" />
      </div>
    </div>
    <div class="u-popup-zindex-10099">
      <u-calendar
        :show="show"
        color="#FF5628"
        mode="range"
        month-num="36"
        :max-range="90"
        round="24rpx"
        title="自定义周期"
        :min-date="minDate"
        :max-date="maxDate"
        allow-same-day
        close-on-click-overlay
        :default-date="defaultDate"
        @confirm="confirmDate"
        @close="show = false"
      >
      </u-calendar>
    </div>
  </div>
</template>

<script>
import { lastNDay, todayday, yesterday } from '@/utils/date'

export default {
  name: 'Time',
  props: {
    overTimeTop: {
      type: Boolean
    },
    overTimeBottom: {
      type: Boolean
    },
    defaultIndex: {
      type: Number
    },
    deliveryDate: {
      type: Array
    }
  },
  data() {
    return {
      show: false,
      tabList: [
        {
          name: '今天',
          id: '1',
          key: '1'
        },
        {
          name: '昨天',
          id: '2',
          key: '-1'
        },
        {
          name: '近7天',
          id: '3',
          key: '7'
        },
        {
          name: '近30天',
          id: '4',
          key: '30'
        },
        {
          name: '近60天',
          id: '5',
          key: '60'
        },
        {
          name: '近90天',
          id: '6',
          key: '90'
        },
        {
          name: '',
          id: '7',
          key: '-1'
        }
      ],
      defaultDate: todayday(),
      current: 0,
      tabsHeight: 100,
      tabsHeightBottom: 80,
      cutsomClick: false,
      minDate: lastNDay(90)[0],
      maxDate: todayday()[0]
    }
  },
  mounted() {
    this.current = this.defaultIndex
    this.defaultDate = this.deliveryDate
    if (this.current === 6) {
      this.cutsomClick = true
    } else {
      this.cutsomClick = false
    }
  },
  methods: {
    showDateChoose() {
      this.show = true
    },
    confirmDate(e) {
      this.cutsomClick = true
      this.defaultDate = e
      this.current = 6
      this.show = false
      this.$emit('date', this.defaultDate, '日')
    },
    onChangeTabs({ index }) {
      if (index == 6) {
        return
      }
      this.show = false
      this.cutsomClick = false
      this.current = index
      let res = []
      if (index === 0) {
        res = todayday()
      } else if (index === 1) {
        res = yesterday()
      } else {
        res = lastNDay(this.tabList[index].key, true, false)
      }
      let type = '日'
      if (['昨天', '今天'].includes(this.tabList[this.current].name)) {
        type = '时'
      }
      console.log('我是标准', res)
      this.$emit('date', res, type, this.tabList[this.current])
    }
  }
}
</script>

<style lang="scss" scoped>
.choose-date {
  flex: 1;
}

.custom-date {
  z-index: 1;
  width: 100rpx;
  height: 100rpx;
  background: #fff;
  box-shadow: 0 4px 40px -15px #000;
}

.bottom-custom-date {
  z-index: 1;
  width: 80rpx;
  height: 80rpx;
  background: #fff;
  box-shadow: 0 4px 40px -15px #000;
}

.bottom_time {
  position: fixed;
  right: 24rpx;
  bottom: 7%;
  left: 24rpx;
  z-index: 10078;
  height: 80rpx;
  overflow: hidden;
  background: #fff;
  border: 2rpx solid #ebebeb;
  border-radius: 40rpx;
  box-shadow: 0 1px 10px rgb(0 0 0 / 5%), 0 4px 5px rgb(0 0 0 / 8%), 0 2px 4px -1px rgb(0 0 0 / 12%);
}
</style>
