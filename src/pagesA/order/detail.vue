<template>
  <div class="page-background-F5F5F5">
    <u-sticky :offset-top="0" :z-index="10090">
      <div class="pl26 pr26 pt8 bg-f">
        <u-search
          v-model="keyword"
          placeholder="搜索商品或店铺"
          :show-action="true"
          action-text="搜索"
          search-icon-size="36rpx"
          search-icon="https://cdn-static.chanmama.com/sub-module/static-file/a/8/4812e493c1"
          @search="onSearch"
          @custom="onSearch"
          @change="onClearSearch"
          @clear="onClearSearch"
        ></u-search>
        <div class="flex mt8 justify-content-space-between pl6 pr6">
          <div class="flex align-items-center" style="height: 72rpx">
            <div class="mr8 fs24 c333" @click="selectOpenPopup(1)">{{ isAuthor }}</div>
            <img v-show="!fold.author_openid" src="@cdn?bd4b96a91309" alt="" style="width: 12rpx; height: 10rpx" />
            <img v-show="fold.author_openid" src="@cdn?d5775a186efe" alt="" style="width: 12rpx; height: 10rpx" />
          </div>
          <div class="flex align-items-center" style="height: 72rpx">
            <div class="mr8 fs24 c333" @click="selectOpenPopup(2)">{{ isFlowPoint }}</div>
            <img v-show="!fold.flow_point" src="@cdn?bd4b96a91309" alt="" style="width: 12rpx; height: 10rpx" />
            <img v-show="fold.flow_point" src="@cdn?d5775a186efe" alt="" style="width: 12rpx; height: 10rpx" />
          </div>
          <div class="flex align-items-center" style="height: 72rpx">
            <div class="mr8 fs24 c333" @click="selectOpenPopup(3)">{{ timeList[formData.time - 0].name }}</div>
            <img v-show="!fold.time" src="@cdn?bd4b96a91309" alt="" style="width: 12rpx; height: 10rpx" />
            <img v-show="fold.time" src="@cdn?d5775a186efe" alt="" style="width: 12rpx; height: 10rpx" />
          </div>
        </div>
      </div>
    </u-sticky>
    <div class="item-linear-bg p24">
      <order-detail-item
        v-for="(item, index) in goodsList"
        :key="index"
        :item="item"
        :index="index"
      ></order-detail-item>
      <div class="pt1">
        <u-loadmore
          v-if="!(goodsList.length === 0 && loadStatus === 'nomore')"
          :status="loadStatus"
          icon-color="#FF7752"
          @loadmore="getDataList"
        ></u-loadmore>
        <no-data-com v-else></no-data-com>
      </div>
    </div>
    <div>
      <time-pick-popup
        ref="timePickPopup1"
        :time-list="douSelect"
        :time="formData.author_openid"
        top="156rpx"
        @changeTime="confirmChangeAuthor"
        @change="(t, f) => setFold(t, f, 1)"
      ></time-pick-popup>
      <time-pick-popup
        ref="timePickPopup2"
        :time-list="statusList"
        :time="formData.flow_point"
        top="156rpx"
        @changeTime="confirmChangeStatus"
        @change="(t, f) => setFold(t, f, 2)"
      ></time-pick-popup>
      <time-pick-popup
        ref="timePickPopup3"
        :time-list="timeList"
        :time="formData.time"
        top="156rpx"
        @changeTime="confirmChangeTime"
        @change="(t, f) => setFold(t, f, 3)"
      ></time-pick-popup>
    </div>
  </div>
</template>

<script>
import TimePickPopup from '../../pages/materialLibrary/cpns/timePickPopup'
import OrderDetailItem from './components/order-detail-item'
import { concat, filter, pluck } from 'ramda'
import { getOrderDetail, getUserAuthorlist } from '../../services/module/order'
import { getNowMonthList, getPreMonthList, lastNDay, todayday, yesterday } from '../../utils/date'
import { trackEvent } from '@/common/event'

export default {
  name: 'Detail',
  components: { OrderDetailItem, TimePickPopup },
  data() {
    return {
      keyword: '',
      formData: {
        author_openid: '',
        time: '0',
        flow_point: ''
      },
      timeList: [
        {
          id: '0',
          name: '今天',
          start_date: todayday()[0],
          end_date: todayday()[1]
        },
        {
          id: '1',
          name: '昨天',
          start_date: yesterday()[0],
          end_date: yesterday()[1]
        },
        {
          id: '2',
          name: '近7天',
          start_date: lastNDay(7, true)[0],
          end_date: lastNDay(7, true)[1]
        },
        {
          id: '3',
          name: '近30天',
          start_date: lastNDay(30, true)[0],
          end_date: lastNDay(30, true)[1]
        },
        {
          id: '4',
          name: '近60天',
          start_date: lastNDay(60, true)[0],
          end_date: lastNDay(60, true)[1]
        },
        {
          id: '5',
          name: '近90天',
          start_date: lastNDay(90, true)[0],
          end_date: lastNDay(90, true)[1]
        },
        {
          id: '6',
          name: '本月',
          start_date: getNowMonthList()[0],
          end_date: getNowMonthList()[1]
        },
        {
          id: '7',
          name: '上月',
          start_date: getPreMonthList()[0],
          end_date: getPreMonthList()[1]
        }
      ],
      fold: {
        author_openid: false,
        flow_point: false,
        time: false
      },
      statusList: [
        {
          id: '',
          name: '全部状态'
        },
        {
          id: 'PAY_SUCC',
          name: '已支付'
        },
        {
          id: 'REFUND',
          name: '退款/退货'
        },
        {
          id: 'SETTLE',
          name: '已结算'
        },
        {
          id: 'CONFIRM',
          name: '确认收货'
        }
      ],
      douSelect: [],
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      loadStatus: 'loading',
      goodsList: []
    }
  },
  computed: {
    isFlowPoint() {
      const arr = this.statusList |> filter((item) => item.id === this.formData.flow_point) |> pluck('name')
      return arr[0]
    },
    isAuthor() {
      const arr = this.douSelect |> filter((item) => item.id === this.formData.author_openid) |> pluck('name')
      return arr[0]
    }
  },
  onReachBottom() {
    if (this.loadStatus === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getDataList()
  },
  async onLoad(options) {
    if (options?.currentDate < 6) {
      this.formData.time = options?.currentDate ?? '0'
    }
    this.keyword = options?.keyword ?? ''
    setTimeout(() => {
      this.product_id = options?.product_id ?? ''
    })
    await this.getAuthList(options?.author_openid)
    await this.getDataList()
  },
  methods: {
    async getAuthList(author_openid = '') {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getUserAuthorlist()
        const list = data.map((i) => {
          return {
            expired: i.expired,
            id: i.id,
            name: i.nickname
          }
        })
        this.douSelect = [{ id: '', name: '全部账号' }, ...list]
        this.formData.author_openid = author_openid
      } catch (e) {
        console.log(e)
      }
    },
    async getDataList(queryParams = {}) {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, errMsg }
        } = await getOrderDetail({
          word: this.keyword,
          product_id: this.product_id,
          author_openid: this.formData.author_openid,
          begin_time: this.timeList[this.formData.time - 0].start_date,
          end_time: this.timeList[this.formData.time - 0].end_date,
          flow_point: this.formData.flow_point,
          ...this.pageInfo
        })
        this.goodsList = data?.list |> concat(this.goodsList)
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    setFold(t, f, num) {
      switch (num) {
        case 1:
          this.fold.author_openid = f
          break
        case 2:
          this.fold.flow_point = f
          break
        case 3:
          this.fold.time = f
          break
      }
    },
    confirmChangeAuthor(id) {
      trackEvent('OrderDetailsAccountScreening', 'Click', 'ScreeningDYAccountOrder')
      this.formData.author_openid = id
      this.$refs.timePickPopup1.onClose()
      this.onResetPage()
    },
    confirmChangeStatus(id) {
      trackEvent('OrderDetailsStatusScreening', 'Click', 'ScreeningOrderStatus')
      this.formData.flow_point = id
      this.$refs.timePickPopup2.onClose()
      this.onResetPage()
    },
    confirmChangeTime(id) {
      trackEvent('OrderDetailsDataCycle', 'Click', 'ScreeningDays', this.timeList[id - 0].name)
      this.formData.time = id
      this.$refs.timePickPopup3.onClose()
      this.onResetPage()
    },
    selectOpenPopup(num) {
      const show1 = this.$refs.timePickPopup1.show
      const show2 = this.$refs.timePickPopup2.show
      const show3 = this.$refs.timePickPopup3.show
      const arr = [show1, show2, show3]
      arr.forEach((item, index) => {
        if (item) {
          this.$refs[`timePickPopup${index + 1}`].onClose()
        }
      })
      if (!arr[num - 1]) {
        this.$refs[`timePickPopup${num}`].onOpen()
      }
    },
    onSearch() {
      trackEvent('OrderDetailsSearch', 'Click', 'SearchGoodsOrStore')
      this.onResetPage()
    },
    onClearSearch() {
      this.product_id = ''
    },
    onResetPage() {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      this.goodsList = []
      this.getDataList()
    }
  }
}
</script>

<style lang="scss" scoped>
.item-linear-bg {
  background: linear-gradient(180deg, #fff 0%, #f5f5f5 72rpx, #f5f5f5 100%);
}
</style>
