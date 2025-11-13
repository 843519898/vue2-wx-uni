<template>
  <view class="samples-box flex flex-direction-column" @click="onDetail">
    <view class="flex align-items-center justify-content-space-between">
      <view class="flex align-items-center">
        <u--image width="40rpx" height="40rpx" :src="item.shop_icon" lazy-load radius="16rpx"></u--image>
        <view class="ml8 c333 fs24">{{ item.shop_name }}</view>
      </view>
      <view :class="['fs24', item.flow_point === 'REFUND' ? 'c999' : 'cff5628']">{{
        isDeliveryStatus(item.flow_point)
      }}</view>
    </view>
    <view class="mt24 flex">
      <u--image
        width="160rpx"
        height="160rpx"
        :src="item.product_img | cdnImgResize(150)"
        lazy-load
        radius="16rpx"
        class="flex-shrink-0"
      ></u--image>
      <div class="ml24 flex-1 overflow-hidden flex flex-direction-column justify-content-space-between">
        <div class="w100p ellipsis-2">{{ item.product_name }}</div>
        <view class="flex align-items-baseline mt35">
          <view class="num-font cf03924">
            <text class="fs28">￥</text>
            <text class="fs36">{{ item.pay_goods_amount / 100 }}</text>
          </view>
        </view>
      </div>
    </view>
    <view>
      <view class="c999 fs24 ellipsis mt24 flex align-items-center justify-content-space-between">
        <text class="c333">订单号</text>
        <view class="flex align-items-center">
          {{
            hasPath(['order_id'], item)
              ? item.order_id
              : formatTime(path(['apply_good', 'created_at'], item), 'MM-DD HH:mm')
          }}
          <image
            v-if="hasPath(['order_id'], item)"
            :src="require('@cdn?c74b8961aeb9')"
            style="width: 28rpx; height: 28rpx"
            class="ml16"
            @click="copyToClipboard(item.order_id)"
          />
        </view>
      </view>
      <!--      <view style="border-bottom: 1px solid #EBEBEB;" class="mt24" v-if="[1,2,3,4].includes(path(['list_status'], item))"></view>-->
      <view class="flex mt24" style="float: right">
        <view
          class="flex justify-content-center align-items-center br43 cx-border-2 c666 font-weight-600 fs28 ml16"
          style="width: 222rpx; height: 72rpx"
          @click.stop="onCopylink"
          >复制高佣链接</view
        >
        <view
          class="flex justify-content-center align-items-center br43 cfff fs28 bg-FF5628 ml16 font-weight-600"
          style="width: 160rpx; height: 72rpx"
          @click.stop="addUser"
          >添加橱窗</view
        >
      </view>
    </view>
  </view>
</template>

<script>
import { copyToClipboard, formatTime } from '@/utils/tools'
import { hasPath, path } from 'ramda'

export default {
  name: 'MoneySampleItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  },
  methods: {
    async onCopylink() {
      this.$emit('onCopylink', this.item)
    },
    addUser() {
      this.$emit('addUser', this.item)
    },
    onDetail() {},
    isDeliveryStatus(flow_point) {
      switch (flow_point) {
        case 'PAY_SUCC':
          return '支付完成'
        case 'REFUND':
          return '退款'
        case 'SETTLE':
          return '结算'
        case 'CONFIRM':
          return '确认收货'
        default:
          return ''
      }
    },
    copyToClipboard,
    hasPath,
    formatTime,
    path
  }
}
</script>

<style lang="scss" scoped>
.samples-box {
  padding: 24rpx;
  margin: 0 auto 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .samples-title {
    width: 424rpx;
    height: 120rpx;
  }

  .samples-parameter {
    width: 424rpx;
  }

  .avatar-img {
    width: 120rpx;
    height: 120rpx;
    border-right: 50%;
  }

  .img-icon {
    width: 44rpx;
    height: 44rpx;
  }

  .status-box {
    padding: 5rpx 16rpx;
    font-size: 22rpx;
    color: #fff;
    text-align: center;
    border-radius: 8rpx;
    transform: skew(-6deg, 0deg);
    box-shadow: 0rpx 8rpx 17rpx -8rpx rgb(82 245 255 / 50%);

    .status-text {
      transform: skew(6deg, 0deg);
    }
  }
}
</style>
