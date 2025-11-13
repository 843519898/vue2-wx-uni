<template>
  <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
    <view class="picker-body">
      <view class="picker-title">
        <text class="c333 fs36 font-weight-600">带货价格</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main pr24">
        <view>
          <view class="mt80">
            <text class="c666 fs28">原价格区间</text>
            <text class="ml32 c666 fs28">{{ price }}</text>
          </view>
          <view class="mt50">
            <text class="c666 fs28">新价格区间</text>
          </view>
          <view class="flex align-items-center border-bottom-2 mt16">
            <u-input v-model="form.price_from" type="number" />
            <text class="mr16 ml16">-</text>
            <u-input v-model="form.price_to" type="number" />
          </view>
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
export default {
  name: 'PricePopup',
  data() {
    return {
      show: false,
      tabList: [],
      carryInfo: '',
      form: {
        price_from: '',
        price_to: ''
      },
      price: ''
    }
  },
  methods: {
    onOpen(price) {
      this.price = price
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onClickItem(item) {
      this.carryInfo = item.id
    },
    onSubmit() {
      if (!this.form.price_from && !this.form.price_to) {
        uni.showToast({
          title: '请输入价格',
          icon: 'none'
        })
        return
      }
      this.$emit('onSelect', this.form)
      this.onClose()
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
