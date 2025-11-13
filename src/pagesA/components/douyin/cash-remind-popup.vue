<template>
  <u-popup :show="show" mode="center" round="24rpx">
    <view class="relative overflow-hidden h100p" style="width: 686rpx; height: 479rpx">
      <image :src="require('@cdn?b9be5c4dea5a')" class="absolute w100p" style="height: 207rpx" />
      <view class="title font-weight-600 c333">活动奖金 到账啦！</view>
      <view class="tips fs28 mt40 c666">
        <text>您参与的「蝉选x达人成长计划」\n 活动奖金已到账，请到钱包提现！</text>
      </view>
      <view class="flex font-weight-400 fs28 mt40 ml88">
        <view class="cancel flex justify-content-center align-items-center c666" @click="cancel">取消</view>
        <view class="confirm flex justify-content-center align-items-center cfff" @click="confirm">去提现</view>
      </view>
    </view>
  </u-popup>
</template>

<script>
import { cmmRoutes } from '@/routes'

export default {
  name: 'CashRemindPopup',
  emits: ['confirm', 'cancel'],
  data() {
    return {
      show: false
    }
  },
  methods: {
    close() {
      this.show = false
    },
    open() {
      this.show = true
    },
    cancel() {
      this.close()
    },
    confirm() {
      // cmmRoutes.nav2_mine_reflect()
      cmmRoutes.switchTab_mine()
      this.close()
    }
  }
}
</script>

<style lang="scss" scoped>
.title {
  width: 168rpx;
  height: 118rpx;
  margin-top: 56rpx;
  margin-left: 64rpx;
  font-size: 42rpx;
}

.tips {
  width: 558rpx;
  height: 84rpx;
  margin-left: 62rpx;
  line-height: 42rpx;
}

.cancel {
  width: 256rpx;
  height: 85rpx;
  background: linear-gradient(90deg, #f3f3f3 0%, #f9f9f9 100%);
  border-radius: 50rpx 0rpx 0rpx 50rpx;
}

.confirm {
  width: 254rpx;
  height: 85rpx;
  background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
  border-radius: 0rpx 50rpx 50rpx 0rpx;
}
</style>
