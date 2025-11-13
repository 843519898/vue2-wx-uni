<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
    <view class="picker-body">
      <view class="picker-title">
        <text class="c333 fs36 font-weight-600">筛选</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main pr24">
        <view>
          <view class="flex justify-content-space-between align-items-center">
            <text class="fs28 font-weight-500 c333">带货类目</text>
            <view @click="onClickTag">
              <text class="c333 fs24">{{ showMore ? '收起' : '展开' }}</text>
              <image
                :src="require('@cdn?dafb18bc34f1')"
                class="ml2"
                style="width: 20rpx; height: 20rpx; transition: 500ms ease"
                :style="{ transform: showMore ? 'rotate(180deg)' : '' }"
              />
            </view>
          </view>
          <view
            class="grid grid-gap-16 grid-template-columns-4 mt24 overflow-hidden"
            :style="{ height: showMore ? 'auto' : '150rpx' }"
          >
            <view
              v-for="(item, index) in tabList"
              :key="index"
              :class="[
                formatTab(item) ? 'category-active' : 'category-item',
                'flex',
                'align-items-center',
                'justify-content-center',
                'fs24',
                'c333'
              ]"
              @click="onClickTab(item)"
            >
              {{ item.cat_name }}
            </view>
          </view>
        </view>
        <view class="mt24">
          <view>
            <text class="fs28 font-weight-500 c333">带货等级</text>
          </view>
          <view class="grid grid-gap-16 grid-template-columns-4 mt24">
            <view
              v-for="(item, index) in levelList"
              :key="index"
              :class="[
                formatLevel(item) ? 'category-active' : 'category-item',
                'flex',
                'align-items-center',
                'justify-content-center',
                'fs24',
                'c333'
              ]"
              @click="onClickLevel(item)"
            >
              {{ item }}
            </view>
          </view>
        </view>
      </scroll-view>
      <view class="picker-footer safe-area-inset-bottom">
        <view class="cancel-btn" @click="onSubmit">保存</view>
      </view>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import { clone, indexOf } from 'ramda'

export default {
  name: 'PickerPopup',
  data() {
    return {
      show: false,
      bring_product_category: [],
      jx_level: [],
      tabList: [],
      levelList: ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'],
      showMore: false
    }
  },
  methods: {
    onOpen(tabList, bring_product_category = [], jx_level = []) {
      this.bring_product_category = bring_product_category
      this.jx_level = jx_level
      this.show = true
      this.tabList = clone(tabList)
    },
    onClose() {
      this.show = false
    },
    onSelect(item) {
      this.curSelectId = item.key
    },
    onSubmit() {
      this.show = false
      this.$emit('select', this.bring_product_category, this.jx_level)
    },
    onClickTag() {
      this.showMore = !this.showMore
    },
    onClickTab(item) {
      const index = this.bring_product_category |> indexOf(item.cat_name)
      if (index === -1) {
        this.bring_product_category = [...this.bring_product_category, item.cat_name]
        return
      }
      this.bring_product_category.splice(index, 1)
    },
    formatTab(item) {
      const index = this.bring_product_category |> indexOf(item.cat_name)
      if (index === -1) {
        return false
      }
      return true
    },
    onClickLevel(item) {
      const index = this.jx_level |> indexOf(item)
      if (index === -1) {
        this.jx_level = [...this.jx_level, item]
        return
      }
      this.jx_level.splice(index, 1)
    },
    formatLevel(item) {
      const index = this.jx_level |> indexOf(item)
      if (index === -1) {
        return false
      }
      return true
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

    .active {
      color: $primary-color;
    }

    .picker-main-icon {
      margin: -10rpx 22rpx 0 0;
    }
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

.category-item {
  width: 160rpx;
  height: 60rpx;
  background: #fff;
  border: 1rpx solid #d1d1d1;
  border-radius: 4rpx;
}

.category-active {
  width: 160rpx;
  height: 60rpx;
  color: #ff5110;
  background: #fff6f3;
  border: 1rpx solid #ff5110;
  border-radius: 4rpx;
}
</style>
