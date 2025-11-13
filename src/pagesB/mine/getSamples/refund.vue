<template>
  <div class="page-background-F5F5F5">
    <view style="height: 24rpx"></view>
    <view class="box p24 bg-f ml24">
      <view class="flex align-items-center">
        <u--image class="br8" :src="item.shop_icon" width="40" height="40" radius="50%" />
        <view class="c333 fs24 ml8">{{ path(['shop_name'], item) || '--' }}</view>
      </view>
      <view class="mt24 flex">
        <u--image
          width="160rpx"
          height="160rpx"
          :src="path(['goods', 'cover'], item)"
          lazy-load
          radius="16rpx"
        ></u--image>
        <view class="ml24" style="width: 469rpx">
          <view class="w100p ellipsis" style="height: 40rpx">{{ path(['title'], item) || '--' }}</view>
          <view class="flex justify-content-space-between mt8 c999 fs24" style="height: 33rpx">
            <view class="ellipsis" style="width: 370rpx"
              >规格：{{ isSku(path(['apply_good', 'spec'], item)) }}</view
            >
            <view>x {{ path(['apply_good', 'num'], item) || '--' }}</view>
          </view>
          <view class="flex align-items-baseline mt35">
            <text class="c999 fs24 mr8">退款金额</text>
            <view class="num-font cf03924">
              <text class="fs28">￥</text>
              <text class="fs36">{{ path(['goods', 'price_trans'], item) || '--' }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="box bg-f ml24 mt24 pt30 pr24 pb32 pl24">
      <view class="flex align-items-center">
        <image :src="require('@cdn?4670cfa9b764')" style="width: 30rpx; height: 30rpx" />
        <text class="ml16 fs28 c333">商家收件信息</text>
      </view>
      <template v-if="refundInfo.return_person && refundInfo.return_phone && refundInfo.return_address">
        <view class="flex align-items-baseline c333 font-weight-500 mt30">
          <view class="fs28 mr24">{{ refundInfo.return_person }}</view>
          <view class="num-font fs30 pt2">{{ refundInfo.return_phone }}</view>
        </view>
        <view class="c999 fs24 lh32 mt16" style="width: 654rpx">
          {{ refundInfo.return_address }}
        </view>
      </template>
      <template v-else>
        <view class="c999 fs24 lh32 mt16" style="width: 654rpx"> 商家未填写收件信息 </view>
      </template>
    </view>
    <view class="box bg-f ml24 mt24 pt30 pb12 pl24">
      <view class="flex align-items-center mb8">
        <image :src="require('@cdn?2baebdc5e49b')" style="width: 30rpx; height: 30rpx" />
        <text class="ml16 fs28 c333">寄回商品物流信息</text>
      </view>
      <view class="c999 fs24 mb30">申请退款后48小时内需完成寄件和填写物流信息</view>
      <view class="pt30 pb30 bt_eb flex align-items-center">
        <text class="c333 fs28 mr68">快递单号</text>
        <input
          v-if="item.list_status !== 6"
          v-model="return_tracking_id"
          type="text"
          placeholder="请输入快递单号"
        />
        <view v-else>{{ return_tracking_id }}</view>
      </view>
    </view>
    <view v-if="item.close_remark" class="box bg-f ml24 mt24 pt30 pb12 pl24">
      <view class="flex align-items-center mb8">
        <image :src="require('@cdn?2baebdc5e49b')" style="width: 30rpx; height: 30rpx" />
        <text class="ml16 fs28 c333">退款详情</text>
      </view>
      <view class="c999 fs24 mb30">{{ item.close_remark }}</view>
    </view>
    <view
      v-if="item.list_status !== 6"
      class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom"
    >
      <button :loading="loadingSubmit" class="bottom-button-2 mb18" @click="onReflect">提交申请</button>
    </view>
  </div>
</template>

<script>
import { applyRefundInfo, applyRefundLogistics } from '@/services/module/takeSample'
import { hasPath, join, map, path } from 'ramda'
import { it } from 'partial-application.macro'
import { throttle } from '@/utils/tools'

export default {
  name: 'Refund',
  onLoad(e) {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('refundChannel', async (data) => {
      console.log(data)
      this.item = data
      await this.getRefundInfo()
      this.return_tracking_id = this.refundInfo.return_tracking_id
    })
  },
  data() {
    return {
      item: {},
      refundInfo: {},
      return_tracking_id: '',
      loadingSubmit: false
    }
  },
  methods: {
    async getRefundInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await applyRefundInfo({ order_id: this.item.order_id })
        if (errCode === 0) {
          this.refundInfo = data
          console.log(this.refundInfo)
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    isSku(str) {
      if (!str) return '--'
      const val = JSON.parse(str) ?? '--'
      return val |> map(it.spec_items[0]?.name ?? []) |> join(' ')
    },
    onReflect: throttle(async function () {
      if (this.return_tracking_id.trim().length === 0) {
        uni.showToast({
          title: '请输入快递单号',
          icon: 'none'
        })
        return
      }
      this.loadingSubmit = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await applyRefundLogistics({
          order_id: this.item.order_id,
          return_tracking_id: this.return_tracking_id
        })
        if (errCode === 0) {
          uni.navigateBack({ delta: 1 })
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        this.loadingSubmit = false
      }
    }),
    hasPath,
    path
  }
}
</script>

<style scoped lang="scss">
.box {
  width: 702rpx;
  border-radius: 16px;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.bt_eb {
  border-top: 1rpx solid #ebebeb;
}

.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-2 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border: none;
    border-radius: 50rpx;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
