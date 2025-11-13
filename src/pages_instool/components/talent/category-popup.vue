<template>
  <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
    <view class="picker-body">
      <view class="picker-title">
        <text class="c333 fs36 font-weight-600">带货类目</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main">
        <view
          v-for="(item, index) in tabList"
          :key="index"
          :class="[isSelectFunc(item.id) ? 'cff5110' : '', 'border-bottom-2', 'pt30', 'pb30', 'fs28', 'c333']"
          @click="onClickItem(item)"
        >
          {{ item.cat_name }}
        </view>
      </scroll-view>
      <view class="picker-footer safe-area-inset-bottom">
        <view class="cancel-btn" @click="onSubmit">确认</view>
      </view>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import { filter, indexOf, join, split } from 'ramda'

export default {
  name: 'CategoryPopup',
  data() {
    return {
      show: false,
      tabList: [],
      selectInfo: []
    }
  },
  methods: {
    onOpen(tabList, category = '') {
      this.tabList = tabList
      this.selectInfo = category |> split(',') |> filter((n) => n !== '无' && n !== '')
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onClickItem({ id }) {
      const index = this.selectInfo |> indexOf(id)
      if (index === -1) {
        if (this.selectInfo.length >= 5) {
          uni.showToast({
            title: '最多可选5个类目',
            icon: 'none'
          })
          return
        }
        this.selectInfo = [...this.selectInfo, id]
      } else {
        if (this.selectInfo.length === 1) {
          uni.showToast({
            title: '最少需要选择一个类目',
            icon: 'none'
          })
          return
        }
        this.selectInfo.splice(index, 1)
      }
    },
    onSubmit() {
      this.$emit('onSelect', this.selectInfo |> join(','))
      this.onClose()
    },
    isSelectFunc(id) {
      const index = this.selectInfo |> indexOf(id)
      return do {
        if (index !== -1) {
          true
        } else {
          false
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-title {
  padding-left: 32rpx;
  margin-bottom: 24rpx;
}

.picker-body {
  z-index: 9999;
  padding-top: 32rpx;

  .picker-main {
    height: 800rpx;
    padding-left: 32rpx;
    margin-bottom: 140rpx;
    box-sizing: border-box;
  }

  .picker-footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding-top: 18rpx;
    background: #fff;
    box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

    .cancel-btn {
      width: 702rpx;
      height: 85rpx;
      margin: 0 auto;
      margin-bottom: 20rpx;
      line-height: 85rpx;
      color: #fff;
      text-align: center;
      background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      border-radius: 43rpx;
    }
  }
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}
</style>
