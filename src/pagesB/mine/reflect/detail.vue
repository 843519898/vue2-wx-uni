<template>
  <div class="pages safe-area-inset-bottom">
    <!--标签页-->
    <u-sticky bg-color="#fff">
      <u-tabs
        :duration="200"
        :list="list"
        :current="current"
        :font-size="14"
        :height="550"
        line-color="#FF5628"
        :scrollable="false"
        :active-style="{
          color: '#FF5628',
          fontWeight: 'bold'
        }"
        @change="change"
      />
    </u-sticky>
    <div class="w-full flex items-center bg-[#fff5d6] c996734 fs20 rounded-12 px-20 box-border pt-12 pb-12">
      {{
        walletType === 'pangolin_wallet'
          ? '每月25日入账上个自然月“已结算”的正常订单，被判断为违规的订单，抖音不给予结算。订单佣金入账到抖客钱包的可提现金额，平台收取订单结算佣金的2%作为服务费'
          : '已结算的订单需过了商品的“售后有效期”，佣金才会入账到用户钱包的可提现金额，此处仅展示近90天的订单数据；规则参考 《商家售后服务期限》'
      }}
    </div>
    <order-share-make v-if="current === 0" ref="orderDetail" :wallet-type="walletType"></order-share-make>
    <!-- <order-detail v-if="current === 0" ref="orderDetail" :wallet-type="walletType" @ok="getList"></order-detail> -->
    <reflect-detail
      v-if="current === 1"
      id="content"
      ref="reflectDetail"
      :wallet-type="walletType"
      @ok="getList"
    ></reflect-detail>
    <revenue-flow v-if="current === 2" ref="revenueFlow" :wallet-type="walletType" @ok="getList"></revenue-flow>
    <view v-if="(pageInfo.total_count !== 0 || loadStatus === 'loading') && current !== 0" class="pb24">
      <u-loadmore
        :status="loadStatus"
        icon-color="#FF7752"
        :load-text="loadText"
        @loadmore="getGoods"
      ></u-loadmore>
    </view>
    <back-app></back-app>
  </div>
</template>

<script>
// import OrderDetail from './components/order-detail'
import ReflectDetail from './components/reflect-detail'
import RevenueFlow from './components/revenue-flow'
import OrderShareMake from '@/pagesB/components/order/order-share-make'

export default {
  components: { RevenueFlow, ReflectDetail, OrderShareMake },
  data() {
    return {
      list: [{ name: '订单明细' }, { name: '提现明细' }, { name: '收益流水' }],
      current: 0,
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 1,
        total_page: 1
      },
      loadStatus: 'loadmore',
      loadText: {
        loadmore: '加载更多',
        loading: '正在加载',
        nomore: '到底了 此处仅展示近45天的订单数据'
      },
      walletType: ''
    }
  },
  onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getGoods()
  },
  onLoad(option) {
    this.walletType = option?.type ?? ''
    if (option?.current) {
      this.current = option?.current - 0
      switch (this.current) {
        case 0:
          this.loadText.nomore = '到底了 此处仅展示近45天的订单数据'
          break
        default:
          this.loadText.nomore = '没有更多了'
      }
    }
    this.getGoods()
  },
  methods: {
    change(item) {
      this.onReset()
      this.current = item.index
      switch (this.current) {
        case 0:
          this.loadText.nomore = '到底了 此处仅展示近45天的订单数据'
          break
        default:
          this.loadText.nomore = '没有更多了'
      }
      this.getGoods()
    },
    getGoods() {
      switch (this.current) {
        // case 0:
        //   this.loadStatus = 'loading'
        //   this.$nextTick(() => {
        //     this.$refs.orderDetail.getApiOrder(this.pageInfo)
        //   })
        //   break
        case 1:
          this.loadStatus = 'loading'
          this.$nextTick(() => {
            this.$refs.reflectDetail.getApiOrder(this.pageInfo)
          })
          break
        case 2:
          this.loadStatus = 'loading'
          this.$nextTick(() => {
            this.$refs.revenueFlow.getApiOrder(this.pageInfo)
          })
          break
      }
    },
    onReset() {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    },
    getList(pageInfo) {
      // 添加空值检查，防止 pageInfo 为 undefined
      if (!pageInfo) {
        console.warn('pageInfo 参数为空')
        return
      }
      this.pageInfo = pageInfo
      if (this.pageInfo.page >= this.pageInfo.total_page) {
        this.loadStatus = 'nomore'
      } else {
        this.loadStatus = 'loadmore'
      }
      this.pageInfo.page++
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  min-height: 100vh;
  background: #f6f6f6;
}
</style>
