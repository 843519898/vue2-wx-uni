<template>
  <div>
    <div class="flex align-items-center">
      <div class="relative flex-1">
        <div class="flex flex-1 overflow-x-auto">
          <div class="filter-item" :class="{ check: formData.date_type == '4' }" @click="allClick">全部</div>
          <div
            v-for="item in validDataList"
            :key="item"
            class="filter-item"
            :class="{ check: formData.date == item }"
            @click="dateTimeClick(item)"
          >
            {{ formatUnixTime(item, 'YYYY-MM-DD') }}
          </div>
        </div>
      </div>

      <div class="flex pl-24 filter-left-border relative pt-6 pb-6" @click="openFilterModel">
        <div
          class="w-92 absolute pointer-events-none right-full top-0 bottom-0"
          style="background: linear-gradient(270deg, #fff 20.94%, rgb(255 255 255 / 0%) 80%)"
        ></div>
        <img src="@cdn?31b5f84f015e" class="w-32 h-32" />
        <div class="ml-8 text-24 c333">筛选</div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatUnixTime } from '@/utils/tools.js'
export default {
  props: {
    formData: {
      type: Object,
      default: () => {
        return {
          date_type: '4',
          date: ''
        }
      }
    },
    validDataList: {
      default: () => [],
      type: Array
    }
  },
  methods: {
    formatUnixTime,
    openFilterModel() {
      this.$emit('open')
    },
    allClick() {
      if (this.formData.date_type == '4') return
      const formData = {
        ...this.formData,
        date: '',
        date_type: '4'
      }
      this.$emit('timeChange', formData)
    },
    dateTimeClick(item) {
      const formData = {
        ...this.formData,
        date: item,
        date_type: '1'
      }
      this.$emit('timeChange', formData)
    }
  }
}
</script>

<style lang="scss" scoped>
.filter-left-border {
  &::before {
    position: absolute;
    top: 8rpx;
    bottom: 8rpx;
    left: 0;
    width: 1rpx;
    background: #d1d1d1;
    content: ' ';
  }
}

.filter-item {
  padding: 6rpx 16rpx;
  font-size: 24rpx;
  background: #f5f5f5;
  border-radius: 8rpx;

  &:not(:first-child) {
    margin-left: 20rpx;
  }

  &.check {
    color: #ff5628;
    background: #ffece7;
  }
}
</style>
