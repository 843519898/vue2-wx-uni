<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @open="onOpen" @close="onClose">
    <view class="picker-body">
      <view class="picker-title flex align-items-center">
        <text class="c333 fs36 font-weight-600">{{ title }}</text>
        <view class="flex-1" />
        <view class="image-close" @click="onClose" />
      </view>
      <scroll-view :scroll-y="true" class="picker-main">
        <view
          v-for="(item, index) in data"
          :key="index"
          class="picker-main-item flex align-items-center justify-content-space-between"
          @click="onSelect(item)"
        >
          <view class="fs28" :class="{ active: item[keyParam] == curSelectId }">{{ item[keyName] }}</view>
          <view v-if="item[keyParam] == curSelectId" class="picker-main-icon">
            <u-icon name="checkmark" class="cff7752 fs28 font-weight-bold"></u-icon>
          </view>
        </view>
      </scroll-view>
      <view class="picker-footer safe-area-padding flex pl-20 pr-20 text-30">
        <div
          v-if="clearable"
          class="flex-shrink-0 w-180 h-85 mr-20 border-1 border-#333 border-solid flex items-center justify-center rounded-full text-#666"
          @click="onReset"
        >
          清空
        </div>
        <view class="cancel-btn flex-1" @click="onSubmit">确认</view>
      </view>
    </view>
  </u-popup>
</template>

<script>
export default {
  name: 'PickerCom',
  props: {
    title: {
      type: String,
      default: ''
    },
    data: {
      type: Array,
      default: () => {
        return []
      }
    },
    selectId: {
      type: [String, Number],
      default: ''
    },
    resetOnOpen: {
      type: Boolean,
      default: false
    },
    keyParam: {
      type: String,
      default: () => 'key'
    },
    keyName: {
      type: String,
      default: () => 'name'
    },
    clearable: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      show: false,
      curSelectId: ''
    }
  },
  created() {
    this.curSelectId = this.selectId
  },
  methods: {
    onOpen() {
      if (this.resetOnOpen) {
        this.curSelectId = this.selectId
      }
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onSelect(item) {
      this.curSelectId = item[this.keyParam]
    },
    onSubmit() {
      this.show = false
      this.$emit('select', this.curSelectId)
    },
    onReset() {
      this.curSelectId = typeof this.curSelectId === 'number' ? 0 : ''
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../../../style/conf';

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

    .picker-main-item {
      height: 100rpx;
      border-bottom: 1rpx solid #ebebeb;
    }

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
      height: 85rpx;
      margin: 0 auto;
      margin-bottom: 20rpx;
      line-height: 85rpx;
      color: #fff;
      text-align: center;
      background: #ff5628;
      border-radius: 43rpx;
    }
  }
}

.image-close {
  position: relative;
  top: -24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}
</style>
