<template>
  <div class="page">
    <!--  顶部  -->
    <top-store
      :top-un-fold-height="topUnFoldHeight"
      :top-fold-height="topFoldHeight"
      :over-top="overTimeTop"
      :over-time-bottom="overTimeBottom"
      :item="itemDetail"
    ></top-store>
    <!--  时间组件  -->
    <Time
      ref="timeRef"
      :default-index="defaultTimeIndex"
      :delivery-date="defaultTimeArr"
      :over-time-top="overTimeTop"
      :over-time-bottom="overTimeBottom"
      @date="getChooseDate"
    ></Time>
    <!--  卡片  -->
    <card-item
      ref="cardItem"
      :item="itemDetail"
      field="keyword"
      is-form-page="storeIndex"
      :begin_time="formData.start_date"
      :end_time="formData.end_date"
      :field-val="itemDetail.shop_title"
      @cardHeightChange="changeCardHeight"
      @goToOrder="goOrderDetail(false)"
    ></card-item>
    <!--  图表  -->
    <goods-chart :data="trends" :date-type="dateType"></goods-chart>
    <!--  出单账号  -->
    <div class="bottom-card mt26" :style="{ borderRadius: overTimeBottom ? '0' : '30rpx' }">
      <!--   顶部条件筛选面板   -->
      <div
        :class="['top-sticky', overTimeBottom ? 'bottom-shadow' : '']"
        :style="{ top: topFoldHeight + 'rpx', borderRadius: overTimeBottom ? '0' : '30rpx' }"
      >
        <div class="flex justify-content-space-between align-items-center">
          <div style="width: 400rpx">
            <u-tabs
              :list="bottomList"
              :scrollablel="true"
              :current="bottomCurrent"
              :inactive-style="{ color: '#333333', fontSize: '28rpx', fontWeight: '400' }"
              :active-style="{ color: '#FF5628', fontSize: '28rpx', fontWeight: '500' }"
              line-color="#ff7752"
              :line-width="16"
              :line-height="4"
              class="relative"
              @change="onChangeTabs"
            ></u-tabs>
          </div>
          <div class="flex fs24 font-weight-400 c333" @click="goOrderDetail">
            <img style="width: 32rpx; height: 32rpx" src="@cdn?2cd8c48da30a" alt="" />
            <div class="ml8">订单明细</div>
          </div>
        </div>
        <div class="mt32 pl24">
          <div class="flex justify-content-space-between align-items-center relative" style="height: 60rpx">
            <div v-if="!searchOpenFlag" class="sort-btn" @click="showSort">
              <div>{{ sortVal }}</div>
              <img
                src="@cdn?2e814a1df6e6"
                class="ml8"
                :style="{
                  width: '12rpx',
                  height: '6rpx',
                  transition: 'all 200ms ease-in-out',
                  transform: sortFlag ? 'rotate(180deg)' : 'rotate(0deg)'
                }"
              />
            </div>
            <!--            <div style="width: 60rpx; height: 60rpx" @click="searchOpenFlag = true">-->
            <!--              <img class="w100p h100p" src="@cdn?b83a87e0bd5d" alt="" />-->
            <!--            </div>-->
            <div class="flex align-items-center flex-shrink-0" style="position: absolute; right: 0; height: 60rpx">
              <div
                :class="[
                  searchOpenFlag ? 'query-search' : 'query-icon',
                  'flex',
                  'animation-search',
                  'align-items-center',
                  'flex-shrink-0'
                ]"
                @click="openSearch"
              >
                <div class="pl16">
                  <img src="@cdn?eddc2eed99aa" style="width: 28rpx; height: 28rpx" />
                </div>
                <div class="ml16 w100p relative">
                  <u--input
                    v-if="searchOpenFlag"
                    ref="uInputRef"
                    v-model="keyWord"
                    :focus="isInputFocus"
                    placeholder="请输入店铺名称搜索"
                    border="none"
                    :placeholder-style="{ fontSize: '24rpx' }"
                    font-size="24rpx"
                    maxlength="200"
                    @confirm="search"
                    @change="onChange"
                    @clear="clearInputSearch"
                    @blur="onBlur"
                  ></u--input>
                  <div
                    v-if="searchOpenFlag && keyWord"
                    class="absolute bg-EB clear-icon flex-center"
                    @click.stop="clearInputSearch"
                  >
                    <u-icon name="close" color="#999999" size="12"></u-icon>
                  </div>
                </div>
              </div>
              <div v-if="searchOpenFlag" class="fs24 c333 ml28" @click="cancelSearch">取消</div>
            </div>
          </div>
          <!--  style="position: absolute; top: 32rpx; right: 0"-->
        </div>
        <div class="item-linear-bg" style="height: 32rpx"></div>
      </div>
      <!--   商品列表   -->
      <div
        class="item-linear-bg pl24 pr24"
        :style="{ minHeight: minListHeight + 'px', backgroundColor: '#f5f5f5' }"
      >
        <div v-if="accountList.length === 0">
          <template>
            <div v-if="loadStatus === 'loading'" class="flex justify-content-center pt50">
              <img src="@cdn?d4fd17f38179" style="width: 300rpx; height: 300rpx" />
            </div>
            <div v-else>
              <no-data-com title="暂无数据" />
            </div>
          </template>
        </div>
        <div v-else>
          <template v-if="bottomCurrent === 0">
            <order-goods-item
              v-for="(item, index) in accountList"
              :key="index"
              :item="item"
              is-form-page="storeIndex"
              @onClickRadio="onClickRadio"
            ></order-goods-item>
          </template>
          <template v-else>
            <order-author-item
              v-for="(item, index) in accountList"
              :key="index"
              :item="item"
              is-form-page="storeIndex"
            ></order-author-item>
          </template>
          <u-loadmore :margin-top="12" :status="loadStatus" icon-color="#FF7752" @loadmore="loadmore"></u-loadmore>
        </div>
      </div>
    </div>
    <time-pick-popup
      ref="timePickPopup"
      :time-list="amountList"
      :time="formData.sort_column"
      :top="getPopupSpaceHeight + 'px'"
      @changeTime="chooseSort"
      @change="close"
    ></time-pick-popup>
    <order-comission-popup ref="orderComissionPopupRef"></order-comission-popup>
  </div>
</template>

<script>
import TimePickPopup from '@/pages/materialLibrary/cpns/timePickPopup'
import cardItem from '@/pagesB/goodsAnalysis/components/card-item'
import topStore from '@/pagesB/goodsAnalysis/components/top-store'
import goodsChart from '@/pagesB/goodsAnalysis/components/goods-chart'
import noDataCom from '@/components/common/no-data-com'
import OrderAuthorItem from '@/pagesB/components/order/order-author-item'
import OrderGoodsItem from '@/pagesB/components/order/order-goods-item'
import Time from '@/pagesB/goodsAnalysis/components/time'
import { debounce, getNumberShow } from '@/utils/tools'
import { getShopDetail } from '@/services/module/order'
import { todayday } from '@/utils/date'
import { gls } from '@/utils/storage'
import { reportWxEvent, trackEvent } from '../../common/event'
import OrderComissionPopup from '@/pagesB/components/order/order-comission-popup'

export default {
  name: 'StoreIndex',
  components: {
    OrderComissionPopup,
    OrderAuthorItem,
    OrderGoodsItem,
    cardItem,
    goodsChart,
    topStore,
    noDataCom,
    Time,
    TimePickPopup
  },
  data() {
    return {
      defaultTimeIndex: 0,
      defaultTimeArr: todayday(),
      cardItemHeight: 0,
      accountList: [],
      bottomList: [
        {
          name: '出单商品',
          id: '10',
          key: '10'
        },
        {
          name: '出单账号',
          id: '11',
          key: '11'
        }
      ],
      itemDetail: {},
      trends: [],
      dateType: '时',
      amountList: [
        {
          id: 'amount',
          name: '销售额排序'
        },
        {
          id: 'orderCount',
          name: '订单数排序'
        },
        {
          id: 'commission',
          name: '预估佣金排序'
        }
      ],
      formData: {
        shop_id: '',
        author: false,
        start_date: '',
        end_date: '',
        sort_column: 'amount',
        order_by: 'desc',
        search_key: '',
        page: 1,
        size: 10,
        total_count: 10,
        total_page: 1
      },
      sortVal: '销售额',
      isInputFocus: true,
      keyWord: '',
      searchOpenFlag: false,
      placeholder: '请输入搜索内容',
      loadStatus: 'loadmore',
      sortFlag: false,
      bottomCurrent: 0,
      scrollTop: 0,
      bottomTopStickyHeight: 0, // px
      topUnFoldHeight: 160, //rpx border-box
      topFoldHeight: 82, //rpx border-box
      topUnFoldHeightPx: 0, //rpx border-box
      topFoldHeightPx: 0, //rpx border-box
      STICK_TOP_HEIGHT: 0
    }
  },
  onPageScroll(e) {
    // 传入scrollTop值并触发所有easy-loadimage组件下的滚动监听事件
    const isDown = this.scrollTop < e.scrollTop
    if (this.sortFlag && !isDown) {
      this.sortFlag = this.scrollTop > this.STICK_TOP_HEIGHT + this.cardItemHeight
      if (this.sortFlag) {
        this.$refs.timePickPopup.onOpen()
      } else {
        this.$refs.timePickPopup.onClose()
      }
    }
    this.scrollTop = e.scrollTop
  },
  computed: {
    overTimeTop() {
      // 超过顶部时间组件 + 顶部未折叠卡片 开始
      return this.scrollTop >= this.topUnFoldHeightPx + uni.upx2px(100)
    },
    getPopupSpaceHeight() {
      return this.bottomTopStickyHeight + this.topFoldHeightPx
    },
    overTimeBottom() {
      return this.scrollTop >= this.STICK_TOP_HEIGHT + this.cardItemHeight
    },
    minListHeight() {
      const winHeight = uni.getSystemInfoSync().windowHeight
      return winHeight - (this.bottomTopStickyHeight + this.topFoldHeightPx)
    }
  },
  watch: {},
  onLoad(options) {
    this.formData.shop_id = options?.shop_id
    this.setDefaultDate()
    // ?? '0zACv618sSHYDMOvJrD0WQ'
    this.debounceSearch = debounce(() => {
      trackEvent('StoreAnalysisSearch', 'Click', 'SearchGoodsOrAccount')
      this.getApi()
    }, 500)
    this.calculateTop()
    this.getApi()
    trackEvent('StoreAnalysis', 'View', 'LookStoreAnalysis')
    reportWxEvent('storeanalysis_view_lookstoreanalysis')
  },
  onReachBottom() {
    console.log('到底了')
    if (this.loadStatus === 'loading') return
    if (this.formData.page > this.formData.total_page) {
      return
    }
    this.getMoreApi()
  },
  methods: {
    getNumberShow,
    async getMoreApi() {
      this.loadStatus = 'loading'
      if (this.keyWord !== '') {
        this.formData.search_key = this.keyWord
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getShopDetail(this.formData)
        this.accountList.push(...data.list)
        this.formData.total_page = data.page_info.total_page
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        if (this.formData.page >= this.formData.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.formData.page++
      }
    },
    async getApi() {
      this.initPageInfo()
      if (this.keyWord !== '') {
        this.formData.search_key = this.keyWord
      } else {
        this.formData.search_key = ''
      }
      this.loadStatus = 'loading'
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getShopDetail(this.formData)
        console.log(data)
        this.itemDetail = data.detail
        this.trends = data.detail.trends
        this.accountList = data.list
        this.formData.total_page = data.page_info.total_page
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        if (this.formData.page >= this.formData.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.formData.page++
      }
    },
    async showSort() {
      const _this = this
      if (this.scrollTop < this.STICK_TOP_HEIGHT + this.cardItemHeight) {
        const scrollHeight = this.STICK_TOP_HEIGHT + this.cardItemHeight
        await new Promise((resolve) => {
          uni.pageScrollTo({
            duration: 100, // 滚动动画过渡时间
            scrollTop: scrollHeight, // 滚动的值
            complete(e) {
              resolve()
            }
          })
        })
      }
      this.sortFlag = !this.sortFlag
      if (this.sortFlag) {
        this.$refs.timePickPopup.onOpen()
      } else {
        this.$refs.timePickPopup.onClose()
      }
    },
    calculateTop() {
      let that = this
      let px = uni.upx2px(32)
      this.topFoldHeightPx = uni.upx2px(this.topFoldHeight)
      this.topUnFoldHeightPx = uni.upx2px(this.topUnFoldHeight)
      // 计算组件距离顶部的固定高度
      uni
        .createSelectorQuery()
        .select('.bottom-card')
        .boundingClientRect(async (data) => {
          that.STICK_TOP_HEIGHT = data.top + that.scrollTop - that.topFoldHeightPx
          console.log(that.STICK_TOP_HEIGHT)
        })
        .exec()
      // 计算popup弹出层需要预留的space高度  下方筛选条件面板的高度top-sticky
      uni
        .createSelectorQuery()
        .select('.top-sticky')
        .boundingClientRect((data) => {
          that.bottomTopStickyHeight = data.height
          console.log(data)
        })
        .exec()
    },
    initDate() {
      const res = todayday()
      this.formData.start_date = res[0].replaceAll('-', '')
      this.formData.end_date = res[1].replaceAll('-', '')
    },
    initPageInfo() {
      this.formData.page = 1
      this.formData.size = 10
    },
    setDefaultDate() {
      let obj = JSON.parse(gls('defaultDate'))
      if (obj) {
        this.defaultTimeIndex = obj?.index === -1 ? 6 : obj?.index ?? 0
        this.defaultTimeArr = obj?.time ?? todayday()
        this.formData.start_date = this.defaultTimeArr[0].replaceAll('-', '')
        this.formData.end_date = this.defaultTimeArr[1].replaceAll('-', '')
        this.dateType = this.defaultTimeIndex < 2 ? '时' : '日'
        this.$nextTick(() => {
          this.$refs.cardItem.setTextPopup(
            this.$refs.timeRef?.tabList[this.$refs.timeRef?.current]?.name,
            this.$refs.timeRef?.current
          )
        })
      } else {
        this.initDate()
      }
    },
    close(t, b) {
      this.sortFlag = b
    },
    onBlur() {
      this.isInputFocus = false
    },
    clearInputSearch() {
      this.keyWord = ''
      this.getApi()
      setTimeout(() => {
        this.isInputFocus = true
      }, 500)
    },
    changeCardHeight(b) {
      if (!b) {
        this.cardItemHeight = uni.upx2px(110)
      } else {
        this.cardItemHeight = 0
      }
    },
    cancelSearch() {
      this.keyWord = ''
      this.searchOpenFlag = false
      this.getApi()
      console.log(this.keyWord)
    },
    async openSearch() {
      if (this.scrollTop < this.STICK_TOP_HEIGHT + this.cardItemHeight) {
        const scrollHeight = this.STICK_TOP_HEIGHT + this.cardItemHeight
        await new Promise((resolve) => {
          uni.pageScrollTo({
            duration: 100, // 滚动动画过渡时间
            scrollTop: scrollHeight, // 滚动的值
            complete(e) {
              resolve()
            }
          })
        })
      }
      this.searchOpenFlag = true
      this.isInputFocus = true
      this.sortFlag = false
      this.$refs.timePickPopup.onClose()
    },
    chooseSort(choose) {
      if (choose === 'amount') {
        this.sortVal = '销售额'
      } else if (choose === 'orderCount') {
        this.sortVal = '订单数'
      } else if (choose === 'commission') {
        this.sortVal = '预估佣金'
      }
      trackEvent('StoreAnalysisSort', 'Click', 'ChangeSort', this.sortVal)
      this.formData.sort_column = choose
      this.sortFlag = false
      this.$refs.timePickPopup.onClose()
      this.getApi()
    },
    getChooseDate(res, name, item) {
      if (item?.name) {
        trackEvent('StoreAnalysisDataCycle', 'Click', 'ChangeDays', item?.name)
      }
      this.formData.start_date = res[0].replaceAll('-', '')
      this.formData.end_date = res[res.length - 1].replaceAll('-', '')
      this.dateType = name
      this.$nextTick(() => {
        this.$refs.cardItem.setTextPopup(item?.name, this.$refs.timeRef?.current)
      })
      this.getApi()
    },
    loadmore() {
      this.getMoreApi()
    },
    search() {
      trackEvent('StoreAnalysisSearch', 'Click', 'SearchGoodsOrAccount')
      this.getApi()
    },
    onChange() {
      this.debounceSearch()
    },
    goOrderDetail(isCardItem = true) {
      if (isCardItem) {
        trackEvent('StoreAnalysisOrderDetails', 'Click', 'LookStoreOrderDetails')
      }
      this.$refs.cardItem.goToOrder()
      // uni.navigateTo({
      //   url: `/pagesA/order/detail?keyword=${this.itemDetail.shop_title}&currentDate=${this.$refs.timeRef?.current}`
      // })
    },
    onChangeTabs({ index }) {
      this.bottomCurrent = index
      switch (this.bottomCurrent) {
        case 0:
          this.formData.author = false
          break
        case 1:
          this.formData.author = true
          break
      }
      this.accountList = []
      this.getApi()
    },
    onClickRadio(item) {
      this.$refs.orderComissionPopupRef.onOpen(item)
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  max-width: 100vh;
  min-height: 100vh;
  background-color: #f5f5f5;

  .sort-btn {
    display: flex;
    width: 148rpx;
    height: 60rpx;
    font-size: 24rpx;
    font-weight: 400;
    color: #666;
    background: #f5f5f5;
    border-radius: 30rpx;
    justify-content: center;
    align-items: center;
  }

  .popup-box > div {
    display: flex;
    padding: 30rpx;
    align-items: center;
  }

  .sort-active {
    position: relative;
    color: #ff5628;

    &::after {
      position: absolute;
      right: 80rpx;
      width: 34rpx;
      height: 24rpx;
      background-image: url('https://cdn-static.chanmama.com/sub-module/static-file/6/d/a0586b4dbd');
      background-repeat: no-repeat;
      background-size: contain;
      content: '';
    }
  }

  .top-sticky {
    position: sticky;
    z-index: 10076;
    padding-right: 24rpx;
    background-color: #fff;
  }

  .animation-search {
    transition: width 500ms;
  }

  .item-linear-bg {
    background: linear-gradient(180deg, #fff 0%, #f5f5f5 120rpx, #f5f5f5 100%);
  }

  .query-search {
    width: 590rpx;
    height: 60rpx;
    padding: 0 16rpx;
    background: #f9f9f9;
    border-radius: 40rpx;
  }

  .query-icon {
    display: flex;
    width: 60rpx;
    height: 60rpx;
    background: #f9f9f9;
    border-radius: 40rpx;
  }

  .bottom-shadow {
    box-shadow: 0 3px 11px rgb(147 147 147 / 15%);
  }

  .bottom-card {
    position: relative;
    background-color: #fff;
    border-radius: 0 0 24rpx 24rpx;
  }
}
</style>
