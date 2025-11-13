<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx">
    <view class="picker-body">
      <view class="picker-title flex-center">
        <text class="text-#333 text-32 font-500">橱窗商品筛选</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main">
        <div class="px-30 price-area">
          <div class="py-20 text-#333 text-28 font-600 mt-20">出单情况</div>
          <div class="price-area">
            <div class="flex align-items-center">
              <div
                v-for="(item, index) in orderStatusOption"
                :key="item.id"
                class="price-item w-334! price-preset flex justify-content-center align-items-center c333 fs24"
                :class="{
                  active: formData.order_status === item.id,
                  mr20: index !== orderStatusOption.length - 1
                }"
                @click="changeKey('order_status', item.id)"
              >
                {{ item.name }}
              </div>
            </div>
          </div>
          <div class="py-20 text-#333 text-28 font-600 mt-20">异常情况</div>
          <div class="grid grid-gap-20 grid-template-columns-3">
            <div
              v-for="item in msgTypeOption"
              :key="item.id"
              class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
              :class="[formData.msg_types.includes(item.id) ? 'active-item' : '']"
              @click="changeMultipleKey('msg_types', item.id)"
            >
              {{ item.name }}
            </div>
          </div>
          <div class="h-150"></div>
        </div>
      </scroll-view>
      <div class="bottom-button pt18 flex align-items-center pl24 pr24">
        <button class="bottom-button-1 mb18" @click="onReset">重置</button>
        <button class="bottom-button-2 mb18" @click="onConfirm">确定</button>
      </div>
    </view>
    <view class="image-close z-10090" @click="onClose"></view>
  </u-popup>
</template>
<script>
import { clone } from 'ramda'
import { showToast } from '@/utils/tools'
const defaultFormData = {
  order_status: undefined,
  msg_types: []
}
export default {
  name: 'DisplayWindowQueryPopup',
  props: {
    saveSuccessText: {
      type: String,
      default: () => '保存成功'
    }
  },
  data() {
    return {
      orderStatusOption: [
        { name: '近3天有出单', id: 1 },
        { name: '近3天未出单', id: 2 }
      ],
      msgTypeOption: [
        { name: '商品佣金率下调', id: 1 },
        { name: '商品佣金率上调', id: 2 },
        { name: '商品链接失效', id: 3 },
        { name: '商品恢复推广', id: 7 }
      ],
      fold: true,
      show: false,
      formData: clone(defaultFormData)
    }
  },
  methods: {
    changeMultipleKey(type, key) {
      if (this.formData[type].includes(key)) {
        this.formData[type] = this.formData[type].filter((item) => item !== key)
        return
      }
      this.formData[type].push(key)
      this.$forceUpdate()
    },
    changeKey(type, key) {
      if (this.formData[type] === key) {
        this.formData[type] = 0
        this.$forceUpdate()
        return
      }
      this.formData[type] = key
      this.$forceUpdate()
    },
    onReset() {
      this.formData = clone(defaultFormData)
      showToast('已重置')
      this.$forceUpdate()
    },
    async onConfirm() {
      this.$emit('onQuery', this.formData)
      this.onClose()
    },
    onOpen(formData) {
      if (formData) {
        this.formData = clone(formData)
      }
      this.fold = true
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  z-index: 9999;
  padding-top: 26rpx;

  .picker-title {
    margin-bottom: 26rpx;
  }

  .picker-main {
    height: 50vh;
    box-sizing: border-box;
  }
}

.image-close {
  position: absolute;
  top: 36rpx;
  right: 24rpx;
  width: 24rpx;
  height: 24rpx;
  background: url('~@cdn?1bd09e8cabf4') no-repeat;
  background-size: cover;
}

.active-item {
  color: #ff5110;
  background: #fff6f3;
  border: 1.5rpx solid #ff5110;
}

.price-area {
  .price-item {
    height: 60rpx;
    background: #f6f6f6;
    border: 1.5rpx solid #f6f6f6;
    border-radius: 30rpx;

    &.active {
      color: #ff5110;
      background: #fff6f3;
      border: 1.5rpx solid #ff5110;
    }
  }

  .price-preset {
    width: 202rpx;
  }

  .price-custom {
    width: 290rpx;
  }

  .price-divide {
    width: 48rpx;
    height: 1rpx;
    background: #202629;
    border-radius: 1rpx;

    &.active {
      background: #ff5110;
    }
  }
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 99;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    margin-right: 22rpx;
    font-size: 28rpx;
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
