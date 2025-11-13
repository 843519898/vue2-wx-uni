<template>
  <view class="pt-24">
    <view v-for="(item, index) in orderList" :key="index" class="box">
      <view class="flex">
        <cmm-image :src="item.product_img" width="160rpx" height="160rpx" border-radius="8"></cmm-image>
        <view class="flex justify-content-space-between flex-direction-column ml16">
          <view class="fs28 ellipsis-2 font-weight-500 c333">
            <view
              v-if="!walletType"
              class="inline-block h-40 text-center leading-40 fs22 font-600 cfff rounded-8 mr-8 px-8"
              :class="{ 'bg-[#ffa928]': item.order_type == 2, 'bg-[#FF5628]': item.order_type == 1 }"
            >
              {{ item.order_type_str }}
            </view>
            {{ item.product_name }}
          </view>
          <view>
            <view class="pay-state bg-[#FFECE7] text-[24px] text-[#FF5628] rounded-[8px]">
              {{ !walletType ? formatPoint(item) : switchPoint(item.flow_point) }}
            </view>
          </view>
        </view>
      </view>
      <view class="flex mt24">
        <view class="flex flex-direction-column flex-1">
          <text class="fs24 c999">付款金额</text>
          <text class="num-font fs32 c333 mt8" style="line-height: 35rpx">{{ item.pay_goods_amount / 100 }}</text>
        </view>
        <view class="flex flex-direction-column flex-1">
          <text class="fs24 c999">佣金率</text>
          <text class="num-font fs32 c333 mt8" style="line-height: 35rpx">{{
            item.commission_rate / 100 + '%'
          }}</text>
        </view>
        <view class="flex flex-direction-column flex-1">
          <text class="fs24 c999">佣金</text>
          <text class="num-font fs32 c333 mt8" style="line-height: 35rpx">{{
            !walletType ? item.estimated_total_commission / 100 : item.estimated_commission / 100
          }}</text>
        </view>
      </view>
      <view class="flex justify-content-space-between align-items-center mt40">
        <text class="fs24 c999">{{ formatTime(item.pay_success_time, 'YYYY-MM-DD HH:mm:ss') }}</text>
        <text class="fs24 c999">{{ formatEntry(item.is_entry) }}</text>
      </view>
    </view>
    <no-data-com v-if="!loading && orderList.length === 0" title="暂无订单明细"></no-data-com>
  </view>
</template>

<script>
import { doukePersonalOrderList, getWalletOrderList } from '@/services/module/douke'
import { lastNDay } from '@/utils/date'
import { concat } from 'ramda'
import { formatTime } from '@/utils/tools'

export default {
  name: 'OrderDetail',
  props: {
    walletType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      orderList: [],
      loading: false
    }
  },
  methods: {
    formatTime,
    async getApiOrder(pageInfo) {
      this.loading = true
      try {
        let formData = {
          start_time: lastNDay(90, true, false)[0],
          end_time: lastNDay(90, true, false)[1],
          page: pageInfo.page,
          size: pageInfo.size
        }
        let listApi = doukePersonalOrderList
        if (this.walletType) {
          formData = { ...formData, wallet_type: this.walletType }
          listApi = getWalletOrderList
        }
        const {
          data: { data }
        } = await listApi(formData)
        this.orderList = data?.list |> concat(this.orderList)
        this.pageInfo = data?.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'error' })
      } finally {
        this.loading = false
        this.$emit('ok', this.pageInfo)
      }
    },
    formatEntry(is_entry) {
      switch (is_entry) {
        case 1:
          return '已入账'
        case 2:
          return '待入账'
        default:
          return ''
      }
    },
    formatPoint({ activist_type, flow_point }) {
      if (activist_type === 0 || activist_type === 3) {
        return this.switchPoint(flow_point)
      } else {
        return '维权'
      }
    },
    switchPoint(flow_point) {
      switch (flow_point) {
        case 'PAY_SUCC':
          return '支付完成'
        case 'REFUND':
          return '退款'
        case 'SETTLE':
          return '已结算'
        case 'CONFIRM':
          return '确认收货'
        case 'SETTLE_REFUND':
          return '结算后退款'
        case 'NOT_SETTLE':
          return '不予结算'
        default:
          return '--'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding: 16rpx;
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.pay-state {
  display: inline-block;
  padding: 12rpx 20rpx;
  line-height: 1;
}
</style>
