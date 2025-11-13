<template>
  <view class="drag-box" :style="{ height: itemHeight * 1 * dataList.length + 'rpx' }">
    <view
      v-for="(item, index) in dataList"
      :key="index"
      :style="{ top: item.top + 'px', height: itemHeight * 1 - 1 + 'rpx' }"
      :class="['drag-item', { 'drag-active': item.isActive }]"
    >
      <view
        v-if="isTouch"
        class="flex align-items-center justify-content-space-between relative"
        style="width: 100%; height: 100%"
        @touchstart="touchstart($event, item)"
        @touchmove.stop.prevent="touchmove"
        @touchend="touchend(item)"
      >
        <slot :item="item" :is-touch="isTouch" :radio-val="getRadioVal(checkedIdList, item.author_id)" />
        <div class="absolute" style="right: 24rpx">
          <img src="@cdn?f98e4c78306f" style="width: 40rpx; height: 40rpx" />
        </div>
      </view>
    </view>
  </view>
</template>

<script>
import props from './props.js'
import { clone } from 'ramda'

export default {
  mixins: [props],
  data() {
    return {
      activeItem: null,
      isDrag: false,
      dragTargetY: 0,
      dataList: [],
      sortIndexList: []
    }
  },
  computed: {
    rowHeight() {
      const res = uni.getSystemInfoSync()
      let screenWidth = res.screenWidth
      if (this.itemHeight) {
        return (this.itemHeight * screenWidth) / 750
      } else {
        return 0
      }
    }
  },
  watch: {
    list: {
      immediate: true,
      deep: true,
      handler(list, o) {
        this.setList(list)
      }
    }
  },
  mounted() {},
  methods: {
    getRadioVal(l, v) {
      return l.includes(v)
    },
    setUp(item) {
      this.$emit('click', item)
    },
    touchstart(e, item) {
      if (!this.isTouch) return
      this.dragTargetY = e.touches[0].pageY
      this.isDrag = true
      item.isActive = true
      this.activeItem = item
    },
    touchmove(e) {
      if (!this.isDrag) {
        return
      }
      let newY = e.touches[0].pageY
      let d = newY - this.dragTargetY
      this.activeItem.top += d

      let prevIndex = this.sortIndexList[this.activeItem.index] - 1
      let nextIndex = this.sortIndexList[this.activeItem.index] + 1
      if (prevIndex >= 0 && d < 0) {
        let item = this.getItemByIndex(prevIndex)
        if (this.activeItem.top < item.top) {
          this.swapArray(item)
        }
      } else if (nextIndex < this.list.length && d > 0) {
        let item = this.getItemByIndex(nextIndex)
        if (this.activeItem.top > item.top) {
          this.swapArray(item)
        }
      }
      this.dragTargetY = newY
    },
    touchend(item) {
      if (!this.isDrag) {
        return
      }
      this.isDrag = false
      item.isActive = false
      this.activeItem.top = this.sortIndexList[this.activeItem.index] * this.rowHeight
      let sortList = []
      Array(this.dataList.length)
        .fill(0)
        .forEach((v, index) => {
          let tempObj = clone(this.getItemByIndex(index))
          delete tempObj.isActive
          delete tempObj.top
          delete tempObj.index
          sortList.push(tempObj)
        })
      this.$emit('change', sortList)
    },
    getItemByIndex(index) {
      for (let i = 0; i < this.sortIndexList.length; i++) {
        if (this.sortIndexList[i] === index) {
          return this.dataList[i]
        }
      }
      return null
    },
    swapArray(item) {
      //列表中两个元素交换位置
      let index = this.sortIndexList[this.activeItem.index]
      this.sortIndexList[this.activeItem.index] = this.sortIndexList[item.index]
      this.sortIndexList[item.index] = index
      item.top = index * this.rowHeight
      this.count = 0
    },
    setList(list) {
      this.dataList = list.map((item, index) => {
        this.sortIndexList.push(index)
        return {
          ...item,
          isActive: false,
          top: index * this.rowHeight,
          index: index
        }
      })
    },
    isClass(o) {
      if (o === null) return 'Null'
      if (o === undefined) return 'Undefined'
      return Object.prototype.toString.call(o).slice(8, -1)
    }
  }
}
</script>

<style lang="scss">
.drag-box {
  position: relative;
  width: 100%;

  .drag-item {
    position: absolute;
    z-index: 1;
    display: flex;
    width: 100%;
    background-color: #fff;
    border-bottom: 2rpx solid #f1f1f1;
    box-sizing: border-box;
    transition: all 0.2s;
    align-items: center;
    justify-content: space-between;

    &:last-child {
      border-bottom: 0;
    }

    .left {
      flex: 1;

      .title {
        font-size: 32rpx;
      }

      .count {
        margin-top: 10rpx;
        font-size: 26rpx;
        color: #999;
      }
    }
  }
}

.drag-active {
  z-index: 9 !important;
  transform: scale(1);
  box-shadow: 0 8px 20px 0 #e6e6e6;
  transition: box-shadow 0.5s, transform 0.5s, top 0s !important;
}
</style>
