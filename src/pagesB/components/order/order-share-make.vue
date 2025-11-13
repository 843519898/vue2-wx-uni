<template>
  <div
    class="order-share-make-page flex flex-direction-column items-center overflow-x-hidden pb24 bg-#f4f4f4 min-h-screen-safe"
  >
    <div class="flex bg-f w-full overflow-hidden pt20">
      <div class="flex-1 w-full px-24 ui-order-tabs">
        <order-tabs
          :list="dateList"
          :current="currentDate"
          tabs-width="100%"
          :item-width="100"
          @change="clickDate"
        ></order-tabs>
      </div>
    </div>
    <div class="w-full">
      <order-share-detail
        ref="orderDetailRef"
        :top-info="commissionData"
        :current-date="currentDate"
      ></order-share-detail>
    </div>

    <div class="c333 fs32 font-600 pt40 pb30 w100p pl24 bg-#fff box-border">
      {{ dateList[currentDate].name == '累计' ? '近90天' : dateList[currentDate].name }}订单
    </div>
    <div class="w-full pb60 bg-gradient-to-b from-[#fff] to-[#f4f4f4]">
      <scroll-view scroll-x :scroll-left="scrollLeft" scroll-with-animation class="w100p">
        <div class="flex w100p">
          <div class="h-1 min-w-24"></div>
          <div
            v-for="(item, index) in orderList"
            :key="index"
            class="box-border h-56 px-24 rounded-56 c333 fs24 bg-[#f5f5f5] mr-16 whitespace-nowrap flex-center"
            :class="{ cff5628: currentOrder === index }"
            @click="clickOrder(index, item)"
          >
            {{ item.name }}
          </div>
          <div class="h-1 min-w-8"></div>
        </div>
      </scroll-view>
      <div v-if="orderList[currentOrder].dkTip || orderList[currentOrder].jxTip" class="px-24 box-border">
        <div
          class="w-full flex items-center bg-[#fff5d6] c996734 fs20 mt-24 rounded-12 px-20 box-border pt-12 pb-12"
        >
          {{ walletType ? orderList[currentOrder].dkTip : orderList[currentOrder].jxTip }}
        </div>
      </div>
    </div>
    <div class="-mt-54">
      <template v-if="!orderData.length">
        <template v-if="loadingStatus === 'nomore'">
          <no-data-com
            padding-top="20px"
            :empty-img="emptyImg"
            :background-color="'#f5f5f5'"
            img-style="width: 240rpx; height: 240rpx"
          />
        </template>
        <template v-else>
          <img src="@cdn?d4fd17f38179" class="mt100" style="width: 300rpx; height: 300rpx" />
        </template>
      </template>
      <template v-else>
        <div v-for="item in orderData" :key="item.order_id" class="order-item-box">
          <div class="flex justify-content-space-between align-items-center">
            <div class="c666 fs24 leading-[24px]">订单：{{ item.order_id }}</div>
            <div class="fs24" :style="{ color: getStatus(item).color }">{{ getStatus(item).name }}</div>
          </div>
          <div class="flex mt32">
            <img :src="item.product_img | cdnImgResize(100)" style="width: 166rpx; height: 166rpx" class="br16" />
            <div class="ml20 flex-1">
              <div class="flex items-center">
                <div
                  v-if="!walletType"
                  class="mr-8 fs22 font-600 h-40 flex-center cfff rounded-8 px-8"
                  :class="{ 'bg-[#ffa928]': item.order_type == 2, 'bg-[#FF5628]': item.order_type == 1 }"
                >
                  {{ item.order_type_str }}
                </div>
                <div class="flex-1 ellipsis-1 c333 fs32">{{ item.product_name }}</div>
              </div>
              <div class="mt26 flex justify-content-space-between">
                <div class="flex align-items-center">
                  <div class="c333 fs24">付款</div>
                  <div class="num-font cff5628 fs32 font-weight-600">
                    ￥{{ formatPenny(item.pay_goods_amount) }}
                  </div>
                </div>
                <div class="income-num-box flex justify-content-center align-items-center">
                  <div class="fs24 cff5628">收益</div>
                  <div class="num-font cff5628 fs26 font-weight-600 ml10">
                    ￥{{ formatPenny(item.estimated_commission) }}
                  </div>
                </div>
              </div>
              <div class="c999 fs24 mt6">{{ item.pay_success_time_str }}</div>
            </div>
          </div>
        </div>
        <u-loadmore
          :margin-top="24"
          :status="loadingStatus"
          icon-color="#FF7752"
          @loadmore="onLoadMore"
        ></u-loadmore>
      </template>
    </div>
  </div>
</template>

<script>
import {
  doukePersonalOrderStatistics,
  doukePersonalOrderList,
  getWalletOrderStatistics,
  getWalletOrderList
} from '@/services/module/douke'
import { formatPenny, getNumberShow, showToast } from '@/utils/tools'
import { gls, sls } from '@/utils/storage'
import dayjs from 'dayjs'
import { lastNDay, todayday, yesterday, getNowMonthList, getPreMonthList } from '@/utils/date'
import OrderTabs from './order-tabs.vue'
import OrderShareDetail from './order-share-detail.vue'
import { mapGetters } from 'vuex'

export default {
  name: 'OrderShareMake',
  components: { OrderTabs, OrderShareDetail },
  props: {
    walletType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      currentDate: 0,
      dateList: [
        { name: '今天', value: todayday() },
        { name: '昨天', value: yesterday() },
        { name: '近7天', value: lastNDay(7, true) },
        { name: '近30天', value: lastNDay(30, true) },
        { name: '本月', value: getNowMonthList() },
        { name: '上月', value: getPreMonthList() },
        { name: '累计', value: [] }
      ],
      commissionParams: {
        start_time: dayjs().format('YYYY-MM-DD'),
        end_time: dayjs().format('YYYY-MM-DD')
      },
      commissionData: {
        effective_orders: 0,
        effective_sales: 0,
        refund_commission: 0,
        refund_ratio: 0,
        settle_commission: 0,
        settle_orders: 0,
        settle_sales: 0,
        total_commission: 0,
        total_orders: 0,
        total_sales: 0,
        trend: [],
        wait_settle_commission: 0
      },
      page_info: {
        page: 1,
        size: 10,
        total_page: 0
      },
      orderList: [
        { name: '全部', value: '', jxTip: '', dkTip: '' },
        { name: '已付款', value: 'PAY_SUCC', jxTip: '', dkTip: '' },
        { name: '已收货', value: 'CONFIRM', jxTip: '', dkTip: '' },
        { name: '已结算', value: 'SETTLE', jxTip: '', dkTip: '' },
        {
          name: '待入账',
          value: '',
          jxTip:
            '已结算的订单需过了商品的“售后有效期”，佣金才会入账到用户钱包的可提现金额，此处仅展示近90天的订单数据；规则参考 《商家售后服务期限》',
          dkTip:
            '每月25日入账上个自然月“已结算”的正常订单，被判断为违规的订单，抖音不给予结算。订单佣金入账到抖客钱包的可提现金额，平台收取订单结算佣金的2%作为服务费；'
        },
        { name: '退款', value: 'REFUND', jxTip: '', dkTip: '' },
        { name: '结算后退款', value: 'SETTLE_REFUND', jxTip: '', dkTip: '' }
      ],
      currentOrder: 0,
      isEntry: 0, // 0全部 2待入账
      scrollLeft: 0,
      orderData: [],
      loadingStatus: 'loadmore'
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    emptyImg() {
      return require('@cdn?9f19b2d4a979')
    }
  },
  watch: {
    commissionParams(v) {
      console.log('commissionParams change', v)
      this.orderData = []
      this.getDoukePersonalOrderStatistics()
      this.getDoukePersonalOrder()
    }
  },
  mounted() {
    if (!this.token) return
    this.changeWalletType()
  },
  methods: {
    formatPenny,
    getNumberShow,
    getStatus({ flow_point }) {
      let statusObj = {
        PAY_SUCC: { name: '已付款', color: '#ff900d' },
        REFUND: { name: '退款', color: '#ccc' },
        SETTLE: { name: '已结算', color: '#999' },
        CONFIRM: { name: '已收货', color: '#999' },
        SETTLE_REFUND: { name: '结算后退款', color: '#999' },
        NOT_SETTLE: { name: '不予结算', color: '#999' }
      }
      return statusObj[flow_point]
    },
    changeWalletType() {
      // 抖客钱包时多一个不予结算的类型，如果选中不予结算时切换至精选钱包，则状态改为全部
      if (!this.walletType) {
        const curValue = this.orderList[this.currentOrder]?.value
        const tempIndex = this.orderList.findIndex((item) => item.value === 'NOT_SETTLE')
        if (tempIndex > 0) {
          this.orderList.splice(tempIndex, 1)
        }
        this.currentOrder = curValue === 'NOT_SETTLE' ? 0 : this.currentOrder
      } else {
        const tempList = [{ name: '不予结算', value: 'NOT_SETTLE', tip: '' }]
        this.orderList = [...this.orderList, ...tempList]
      }
      this.orderData = []
      this.getDoukePersonalOrderStatistics()
      this.getDoukePersonalOrder()
    },
    async getDoukePersonalOrderStatistics() {
      try {
        let formData = this.commissionParams
        let statisticsApi = doukePersonalOrderStatistics
        if (this.walletType) {
          formData = { ...formData, wallet_type: this.walletType }
          statisticsApi = getWalletOrderStatistics
        }
        const {
          data: { data, errCode, errMsg }
        } = await statisticsApi(formData)
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.commissionData = data
      } catch (e) {
        console.log('e', e)
      }
    },
    async getDoukePersonalOrder() {
      try {
        this.loadingStatus = 'loading'
        let formData = {
          is_entry: this.isEntry,
          flow_point: this.orderList[this.currentOrder].value,
          start_time: this.commissionParams.start_time || lastNDay(90, true)[0],
          end_time: this.commissionParams.end_time || lastNDay(90, true)[1],
          ...this.page_info
        }
        let listApi = doukePersonalOrderList
        if (this.walletType) {
          formData = { ...formData, wallet_type: this.walletType }
          listApi = getWalletOrderList
        }
        const {
          data: { data, errCode, errMsg }
        } = await listApi(formData)
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.orderData = [...this.orderData, ...(data?.list ?? [])]
        this.page_info = data?.page_info ?? {
          page: 1,
          size: 10,
          total_page: 0
        }
        if (this.page_info.page >= this.page_info.total_page) {
          this.loadingStatus = 'nomore'
        } else {
          this.loadingStatus = 'loadmore'
        }
      } catch (e) {
        console.log('e', e)
      }
    },
    clickDate({ index }) {
      if (index === this.currentDate) return
      this.currentDate = index
      this.commissionParams = {
        start_time: this.dateList[index].value[0] ?? '',
        end_time: this.dateList[index].value[1] ?? ''
      }
    },
    clickOrder(index, item) {
      if (index === this.currentOrder) return
      this.scrollLeft = 48 + index * 68 - 208
      this.currentOrder = index
      this.isEntry = item.name === '待入账' ? 2 : 0
      this.orderData = []
      this.page_info.page = 1
      this.getDoukePersonalOrder()
    },
    onLoadMore() {
      if (this.loadingStatus === 'nomore') return
      this.page_info.page++
      this.getDoukePersonalOrder()
    },
    pageScroll(top) {
      // console.log(top)
    }
  }
}
</script>

<style lang="scss" scoped>
.order-share-make-page {
  .header-box {
    width: 702rpx;
    height: 260rpx;
    overflow: hidden;
    background: #fff;
    border-radius: 24rpx;
    box-shadow: 0 3rpx 1rpx rgb(147 147 147 / 10%);

    .line {
      width: 702rpx;
      height: 1rpx;
      background: #ededed;
    }
  }

  .order-item-box {
    width: 702rpx;
    height: 286rpx;
    padding: 32rpx;
    margin-top: 24rpx;
    background: #fff;
    border-radius: 24rpx;
    box-shadow: 0 6rpx 2rpx -10rpx rgb(147 147 147 / 10%);
    box-sizing: border-box;

    .income-num-box {
      width: 168rpx;
      height: 58rpx;
      background: #fff6f3;
      border-radius: 12rpx;
    }
  }
}
</style>
