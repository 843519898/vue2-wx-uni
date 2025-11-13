<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @open="onOpen" @close="onClose">
    <view class="z-9999 pt-32">
      <view class="pl-32 mb-24 flex items-center">
        <text class="c333 fs36 font-weight-600">选择抖音号</text>
        <view class="flex-1" />
        <view class="image-close" @click="onClose" />
      </view>
      <scroll-view v-if="dyList.length" :scroll-y="true" class="h-800 px-32 mb-140 box-border">
        <view
          v-for="(item, index) in dyList"
          :key="index"
          class="h-100 border-b-1 border-b-solid border-b-[#ebebeb] flex-between box-border"
          @click="onSelect(item)"
        >
          <view class="fs28" :class="{ cff5628: item.author_id == curSelectInfo.author_id }">
            {{ item.nickname }}
          </view>
          <view v-if="item.author_id == curSelectInfo.author_id" class="-mt-10 mr-22">
            <u-icon name="checkmark" class="cff7752 fs28 font-weight-bold"></u-icon>
          </view>
        </view>
      </scroll-view>
      <view class="picker-footer safe-area-inset-bottom">
        <view class="cancel-btn" @click="onSubmit">确认</view>
      </view>
    </view>
  </u-popup>
</template>

<script>
export default {
  name: 'DyAccountPopup',
  props: {
    dyList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false,
      curSelectInfo: {
        author_id: '',
        nickname: ''
      }
    }
  },
  methods: {
    onOpen(info) {
      this.curSelectInfo = info || this.curSelectInfo
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onSelect(item) {
      if (item.author_id === this.curSelectInfo.author_id) {
        this.curSelectInfo = { author_id: '', nickname: '' }
      } else {
        this.curSelectInfo = item
      }
    },
    onSubmit() {
      this.$emit('select', this.curSelectInfo)
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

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
