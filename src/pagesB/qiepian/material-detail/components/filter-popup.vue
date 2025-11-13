<template>
  <u-popup :show="show" mode="bottom" round="32rpx" safe-area-inset-bottom @close="onClose">
    <div class="relative px-30">
      <img src="@cdn?9fa5e1c7cecc" class="w-24 h-24 absolute top-36 right-36" @click="onClose" />
      <div class="text-center fs32 py-26 c333 font-500">直播日期</div>
      <div class="pb-40">
        <div class="flex items-center gap-20">
          <div
            v-for="(item, index) in fixedDateList"
            :key="index"
            class="w-216 h-64 bg-[#f6f6f6] c000 rounded-70 fs28 flex-center box-border"
            :class="{
              'cff5628 font-500 fs24 border-2 border-solid border-[#ff5628] bg-[#fdefec]':
                selectedFixedDate === item.value
            }"
            @click="toggleFixedDate(item)"
          >
            {{ item.name }}
          </div>
        </div>
        <div v-if="liveDateList.length" class="flex items-center flex-wrap gap-20 mt-20">
          <div
            v-for="(item, index) in liveDateList"
            :key="index"
            class="w-216 h-64 bg-[#f6f6f6] c000 rounded-70 fs28 flex-center box-border"
            :class="{
              'cff5628 font-500 fs24 border-2 border-solid border-[#ff5628] bg-[#fdefec]': item.isSelected
            }"
            @click="selectLiveDate(item)"
          >
            {{ formatDate(item.name) }}
          </div>
        </div>
      </div>
      <div class="bottom-button pt18 flex items-center safe-area-inset-bottom">
        <button class="bottom-button-1 mb18" @click="onReset">重置</button>
        <button class="bottom-button-2 mb18" @click="onConfirm">确定</button>
      </div>
    </div>
  </u-popup>
</template>

<script>
import dayjs from 'dayjs'
import { showToast } from '@/utils/tools'

export default {
  name: 'FilterPopup',
  props: {
    dateList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false,
      fixedDateList: [
        { name: '近7天', value: 7 },
        { name: '近30天', value: 30 }
      ],
      selectedFixedDate: 0,
      liveDateList: []
    }
  },
  watch: {
    dateList: {
      handler(val) {
        this.liveDateList = val.map((item) => {
          return { name: item, isSelected: false }
        })
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    // 切换固定的两个日期
    toggleFixedDate(item) {
      this.liveDateList.forEach((item) => {
        item.isSelected = false
      })
      this.selectedFixedDate = this.selectedFixedDate === item.value ? 0 : item.value
    },
    // 多选直播日期
    selectLiveDate(item) {
      this.selectedFixedDate = 0
      item.isSelected = !item.isSelected
    },
    onReset() {
      this.selectedFixedDate = 0
      this.liveDateList.forEach((item) => {
        item.isSelected = false
      })
    },
    onConfirm() {
      const isHadLiveDate = this.liveDateList.some((item) => item.isSelected)
      if (this.selectedFixedDate === 0 && !isHadLiveDate) {
        showToast('请至少选中一项')
        return
      }
      // date_type	 类型(1单天 2近7天 3近30天)
      const dateType = this.selectedFixedDate === 30 ? 3 : this.selectedFixedDate === 7 ? 2 : 1
      let checkItemList = this.liveDateList.filter((item) => item.isSelected == true)
      const dateList = dateType !== 1 ? [] : checkItemList.map((item) => item.name)
      this.$emit('confirm', { dateType, dateList })
      this.onClose()
    },
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    formatDate(v) {
      try {
        return dayjs(v * 1000).format('YYYY-MM-DD')
      } catch (e) {
        console.log(e)
        return '-'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-button {
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    margin-right: 22rpx;
    font-size: 28rpx;
    font-weight: 500;
    color: #333;
    background: #fff;
    border: 2rpx solid #e3e4e5;
    border-radius: 50rpx;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }

  .bottom-button-2 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    font-size: 28rpx;
    font-weight: 500;
    color: #fff;
    background: #ff5628;
    border: none;
    border-radius: 50rpx;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
