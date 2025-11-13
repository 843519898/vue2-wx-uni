<template>
  <div class="page-index pb24">
    <div :class="['top-shop', 'flex', 'pt20 pl32 pr32 bg-f']" :style="{ top: top, opacity: topStyleBg }">
      <cmm-image
        :src="shopInfo.shop_icon"
        border-radius="50%"
        width="90rpx"
        height="90rpx"
        class="flex-shrink-0"
      ></cmm-image>
      <div class="flex flex-direction-column ml16">
        <div class="c333 font-weight-600 fs32">{{ shopInfo.shop_name }}</div>
        <div class="c999 fs22 mt18">
          商家体验分<span class="num-font ml8 c333 fs28">{{ shopInfo.expr_score }}</span>
        </div>
      </div>
    </div>
    <div class="bg-f pt24 pl36 pr36" style="border-radius: 0 0 36rpx 36rpx">
      <div class="flex">
        <cmm-image
          :src="shopInfo.shop_icon"
          border-radius="50%"
          width="120rpx"
          height="120rpx"
          class="flex-shrink-0"
        ></cmm-image>
        <div class="ml24 flex flex-direction-column justify-content-space-between">
          <div class="c333 font-weight-600 fs32">{{ shopInfo.shop_name }}</div>
          <div class="br8 cff5628 fs22 pt8 pb8 pl12 pr12" style="background: #fff6f3">
            {{ shopInfo.categories }}
          </div>
        </div>
      </div>
      <div class="flex mt60 pb40" style="border-bottom: 2rpx solid #f1f1f1">
        <div style="max-width: 180rpx; min-width: 180rpx; border-right: 2rpx solid #f2f2f2" @click="onClickScore">
          <div class="c333 font-weight-600 fs32">
            <span class="num-font">{{ shopInfo.expr_score }}</span>
            <img src="@cdn?a7a45f2bc6a6" style="width: 24rpx; height: 24rpx" class="ml8" />
          </div>
          <div class="c999 fs22">商家体验分</div>
        </div>
        <div class="flex-1 flex flex-direction-column ml60">
          <div class="flex align-items-center">
            <span class="c333 fs30">{{ shopInfo.product_desc }}</span>
            <div :class="[funcColor(shopInfo.product_desc_level), 'fs20', 'font-weight-500', 'ml12']">
              {{ shopInfo.product_desc_level }}
            </div>
          </div>
          <div class="c999 fs22">商品体验</div>
        </div>
        <div class="flex-1">
          <div class="flex align-items-center">
            <span class="c333 fs30">{{ shopInfo.product_serv }}</span>
            <div :class="[funcColor(shopInfo.product_serv_level), 'fs20', 'font-weight-500', 'ml12']">
              {{ shopInfo.product_serv_level }}
            </div>
          </div>
          <div class="c999 fs22">服务体验</div>
        </div>
        <div class="flex-1">
          <div class="flex align-items-center">
            <span class="c333 fs30">{{ shopInfo.product_post }}</span>
            <div :class="[funcColor(shopInfo.product_post_level), 'fs20', 'font-weight-500', 'ml12']">
              {{ shopInfo.product_post_level }}
            </div>
          </div>
          <div class="c999 fs22">物流体验</div>
        </div>
      </div>
      <div class="grid grid-template-columns-3 pb48 grid-gap-40 pt32">
        <view class="flex justify-content-center flex-direction-column">
          <view class="fs28 c333 num-font font-weight-600"
            >{{ hasPath(['max_commission_rate'], shopInfo) ? shopInfo.max_commission_rate / 100 : '--'
            }}<text class="fs28">%</text></view
          >
          <view class="fs24 c666">佣金高</view>
        </view>
        <view class="flex justify-content-center flex-direction-column">
          <view class="fs28 c333 num-font font-weight-600">{{
            hasPath(['online_order_num'], shopInfo) ? formatNumber(shopInfo.online_order_num) : '--'
          }}</view>
          <view class="fs24 c666">在线商品数</view>
        </view>
        <view class="flex justify-content-center flex-direction-column">
          <view class="fs28 c333 num-font font-weight-600">{{
            hasPath(['author_count_30'], shopInfo) ? getNumberShow(shopInfo.author_count_30) : '--'
          }}</view>
          <view class="fs24 c666">近30日推广达人数</view>
        </view>
        <view class="flex justify-content-center flex-direction-column">
          <view class="fs28 c333 num-font font-weight-600">{{
            hasPath(['amount'], shopInfo)
              ? isWhiteUser
                ? getNumberShow(shopInfo.amount)
                : shopInfo.amount_value
              : '--'
          }}</view>
          <view class="fs24 c666">昨日销售额</view>
        </view>
        <view class="flex justify-content-center flex-direction-column">
          <view class="fs28 c333 num-font font-weight-600">{{
            hasPath(['amount_7'], shopInfo)
              ? isWhiteUser
                ? getNumberShow(shopInfo.amount_7)
                : shopInfo.amount_7_value
              : '--'
          }}</view>
          <view class="fs24 c666">近7日销售额</view>
        </view>
        <view class="flex justify-content-center flex-direction-column">
          <view class="fs28 c333 num-font font-weight-600">{{
            hasPath(['amount_30'], shopInfo)
              ? isWhiteUser
                ? getNumberShow(shopInfo.amount_30)
                : shopInfo.amount_30
              : '--'
          }}</view>
          <view class="fs24 c666">近30日销售额</view>
        </view>
      </div>
    </div>
    <div class="pl24 pr24">
      <item-list
        id="item-list"
        :flow-list="flowList"
        :load-status="loadStatus"
        custom-bar="148rpx"
        :min-height="minHeight"
        :is-sort-by-one-day="true"
        :from_index="FROMINDEX_SHOP_DETAIL"
        @loadMore="loadMore"
        @onClickType="onClickType"
      >
      </item-list>
    </div>
    <score-echart-popup ref="scoreEchartPopup" :chart-shop-data="chartShopData"></score-echart-popup>
    <back-app></back-app>
  </div>
</template>

<script>
import ItemList from '@/pagesA/selectGoods/components/item-list'
import { formatNumber, getNumberShow, getRect, debounce } from '@/utils/tools'
import { hasPath, take } from 'ramda'
import { getAShopBaseData, getAShopGoodsList } from '../../services/module/shop'
import ScoreEchartPopup from './component/score-echart-popup'
import { trackEvent } from '../../common/event'
import { FROMINDEX_SHOP_DETAIL } from '../../utils/const/from-index'
import { mapGetters } from 'vuex'

export default {
  name: 'Detail',
  components: { ScoreEchartPopup, ItemList },
  data() {
    return {
      FROMINDEX_SHOP_DETAIL,
      infoLoading: false,
      minHeight: '',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1,
        size: 10
      },
      shopInfo: {},
      flowList: [],
      shop_id: '',
      loadStatus: 'loadmore',
      sort_column: 'base_score', //初始值综合
      order_by: 'desc',
      chartShopData: [],
      top: 0,
      topStyleBg: 0
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getGoods()
  },
  onLoad(option) {
    this.shop_id = option.shop_id ?? ''
    this.getBrandInfo()
    this.getGoods()
    trackEvent('ShopDetail', 'View', 'ShopDetail')
    // #ifdef H5
    this.top = '90rpx'
    // #endif
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  methods: {
    onPageScroll(top) {
      if (top.scrollTop > 400) return
      let bgColor = 0
      bgColor += top.scrollTop / 100
      this.topStyleBg = bgColor
    },
    async getBrandInfo() {
      this.infoLoading = true
      const {
        data: { data }
      } = await getAShopBaseData({ shop_id: this.shop_id })
      this.shopInfo = data
      this.chartShopData = data.charts
      this.infoLoading = false
    },
    async getGoods() {
      try {
        this.loadStatus = 'loading'
        const { size, page } = this.pageInfo
        const obj = {
          shop_id: this.shop_id,
          sort_column: this.sort_column,
          order_by: this.order_by,
          size,
          page
        }
        const {
          data: { data, errCode, errMsg }
        } = await getAShopGoodsList(obj)
        this.flowList = this.flowList.concat(data.list)
        this.minHeight = this.flowList.length > 4 ? '700px' : '300px'
        this.pageInfo = data?.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    //点击条件搜索
    onClickType: debounce(function (item, sortIndex) {
      if (this.loadStatus === 'loading') return
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 0
      })
      this.$nextTick(() => {
        this.initPage()
        this.order_by = do {
          if (!item.need_sort) {
            ;('desc')
          } else {
            sortIndex ? 'desc' : 'asc'
          }
        }
        this.sort_column = item.sort_column
        this.getGoods()
      })
      // this.getRect('#item-list').then((res) => {
      // if (res.top <= 92) {
      // uni
      //   .createSelectorQuery()
      //   .select('#content-wrap')
      //   .boundingClientRect((data) => {
      //     uni.pageScrollTo({
      //       scrollTop: data.height + 15,
      //       duration: 0
      //     })
      //   })
      //   .exec()
      // }
      // })
    }, 500),
    loadMore() {
      this.getGoods()
    },
    initPage() {
      this.flowList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1,
        size: 10
      }
    },
    onClickScore() {
      trackEvent('ShopDetail', 'Click', 'ShopExperienceVoucher')
      this.$refs.scoreEchartPopup.onOpen(this.shopInfo.charts)
    },
    funcColor(color) {
      switch (color) {
        case '低':
          return 'low'
        case '中':
          return 'middle'
        case '高':
          return 'high'
        default:
          return 'high'
      }
    },
    getNumberShow,
    formatNumber,
    hasPath,
    getRect,
    take
  }
}
</script>

<style lang="scss" scoped>
.page-index {
  position: relative;
  min-height: 100vh;
  background: #f5f5f5;
}

.high {
  padding: 0 4rpx;
  color: #ff194b;
  background: #ffdfe5;
  border-radius: 8rpx;
}

.middle {
  padding: 0 4rpx;
  color: #ff5628;
  background: #fff6f3;
  border-radius: 8rpx;
}

.low {
  padding: 0 4rpx;
  color: #45b859;
  background: #f3f8f7;
  border-radius: 8rpx;
}

.top-shop {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 100;
  height: 130rpx;
  border-radius: 0 0 36rpx 36rpx;
}
</style>
