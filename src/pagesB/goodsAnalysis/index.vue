<template>
  <view class="page">
    <!--  顶部  -->
    <template>
      <top-account
        v-if="analysisIndex === 0"
        :top-un-fold-height="topUnFoldHeight"
        :top-fold-height="topFoldHeight"
        :over-top="overTimeTop"
        :item="itemDetail"
      ></top-account>
      <top-store
        v-if="analysisIndex === 1"
        :top-un-fold-height="topUnFoldHeight"
        :top-fold-height="topFoldHeight"
        :over-top="overTimeTop"
        :item="itemDetail"
      ></top-store>
      <top-good
        v-if="analysisIndex === 2"
        :top-un-fold-height="topUnFoldHeight"
        :top-fold-height="topFoldHeight"
        :over-top="overTimeTop"
        :item="itemDetail"
      ></top-good>
    </template>
    <!--  时间组件  -->
    <Time :over-time-top="overTimeTop" @date="getChooseDate"></Time>
    <!--  卡片  -->
    <card-item :item="itemDetail"></card-item>
    <!--  图表  -->
    <goods-chart :data="trends" :date-type="dateType"></goods-chart>
    <!--  出单账号  -->
    <div
      class="bottom-card mt26"
      style="position: relative; background-color: #fff; border-radius: 0 0 24rpx 24rpx"
    >
      <!--   顶部条件筛选面板   -->
      <div class="top-sticky" :style="{ top: topFoldHeight + 'rpx' }">
        <div class="flex justify-content-space-between align-items-center">
          <div style="width: 400rpx">
            <u-tabs
              :list="bottomList"
              :scrollablel="true"
              :current="bottomCurrent"
              :inactive-style="{ color: '#333333', fontSize: '28rpx', fontWeight: '400' }"
              :active-style="{ color: '#333333', fontSize: '32rpx', fontWeight: '500' }"
              line-color="#ff7752"
              :item-style="{
                background: '#FFFFFF',
                height: '100rpx',
                fontSize: '28rpx',
                color: '#333333'
              }"
              class="relative"
              @change="onChangeTabs"
            ></u-tabs>
          </div>
          <div class="flex fs24 font-weight-400 c333" @click="goOrderDetail">
            <img style="width: 32rpx; height: 32rpx" src="@cdn?2cd8c48da30a" alt="" />
            <div class="ml8">订单明细</div>
          </div>
        </div>
        <div class="mt32">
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
                <div class="ml16 w100p">
                  <u--input
                    v-if="searchOpenFlag"
                    v-model="keyWord"
                    placeholder="请输入内容"
                    border="none"
                    :placeholder-style="{ fontSize: '24rpx' }"
                    font-size="24rpx"
                    clearable
                    maxlength="200"
                    @confirm="search"
                  ></u--input>
                </div>
              </div>
              <div v-if="searchOpenFlag" class="fs24 c333 ml28" @click="cancelSearch">取消</div>
            </div>
          </div>
          <!--  style="position: absolute; top: 32rpx; right: 0"-->
        </div>
      </div>
      <!--   商品列表   -->
      <div class="pt24 pl24 pr24" style="min-height: 1100rpx; background-color: #f5f5f5">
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
            <order-goods-item v-for="(item, index) in accountList" :key="index" :item="item"></order-goods-item>
          </template>
          <template v-else>
            <order-shop-item v-for="(item, index) in accountList" :key="index" :item="item"></order-shop-item>
          </template>
          <u-loadmore :margin-top="12" :status="loadStatus" icon-color="#FF7752" @loadmore="loadmore"></u-loadmore>
        </div>
      </div>
    </div>
    <time-pick-popup
      ref="timePickPopup"
      :time-list="amountList"
      :time="formData.sort_column"
      :top="getPopupSpaceHeight"
      @changeTime="chooseSort"
      @change="close"
    ></time-pick-popup>
  </view>
</template>

<script>
import cardItem from '@/pagesB/goodsAnalysis/components/card-item'
import topAccount from '@/pagesB/goodsAnalysis/components/top-account'
import topGood from '@/pagesB/goodsAnalysis/components/top-good'
import topStore from '@/pagesB/goodsAnalysis/components/top-store'
import goodsChart from '@/pagesB/goodsAnalysis/components/goods-chart'
import noDataCom from '@/components/common/no-data-com'
import OrderShopItem from '@/pagesB/components/order/order-shop-item'
import OrderGoodsItem from '@/pagesB/components/order/order-goods-item'
import TimePickPopup from '@/pages/materialLibrary/cpns/timePickPopup'
import Time from '@/pagesB/goodsAnalysis/components/time'
import { getNumberShow } from '@/utils/tools'
import { getAuthorDetail } from '@/services/module/order'
import { todayday } from '@/utils/date'

export default {
  name: 'StoreIndex',
  components: {
    OrderGoodsItem,
    OrderShopItem,
    cardItem,
    goodsChart,
    topAccount,
    topStore,
    topGood,
    noDataCom,
    Time,
    TimePickPopup
  },
  data() {
    return {
      analysisIndex: 0,
      analysisTitle: '账号分析',
      accountList: [],
      bottomList: [
        {
          name: '出单商品',
          id: '10',
          key: '10'
        },
        {
          name: '出单店铺',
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
        author_openid: '',
        shop: false,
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
      keyWord: '',
      searchOpenFlag: false,
      placeholder: '请输入搜索内容',
      loadStatus: 'loadmore',
      sortFlag: false,
      bottomCurrent: 0,
      scrollTop: 0,
      bottomTopStickyHeight: 0, // px
      topUnFoldHeight: 140, //rpx border-box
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
      this.sortFlag = this.scrollTop > this.STICK_TOP_HEIGHT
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
      return this.bottomTopStickyHeight + this.topFoldHeightPx + 'px'
    }
  },
  watch: {},
  onLoad(options) {
    this.formData.author_openid = options?.author_openid
    //?? 'KRe503Nkb88zg2hSx40ACa_i-RXhFYX1a12ylAgMYCjt7fBm0zOGtw'
    this.calculateTop()
    this.initDate()
    this.getApi()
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
        } = await getAuthorDetail(this.formData)
        this.accountList.push(...data.list)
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
        } = await getAuthorDetail(this.formData)
        console.log(data)
        this.itemDetail = data.detail
        this.trends = data.detail.trends
        this.accountList = data.list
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
      if (this.scrollTop < this.STICK_TOP_HEIGHT) {
        await new Promise((resolve) => {
          uni.pageScrollTo({
            duration: 100, // 滚动动画过渡时间
            scrollTop: _this.STICK_TOP_HEIGHT, // 滚动的值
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
    close(t, b) {
      this.sortFlag = b
    },
    cancelSearch() {
      this.keyWord = ''
      this.searchOpenFlag = false
      this.getApi()
      console.log(this.keyWord)
    },
    openSearch() {
      this.searchOpenFlag = true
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
      this.formData.sort_column = choose
      this.sortFlag = false
      this.$refs.timePickPopup.onClose()
      this.getApi()
    },
    getChooseDate(res, name) {
      console.log(res)
      this.formData.start_date = res[0].replaceAll('-', '')
      this.formData.end_date = res[res.length - 1].replaceAll('-', '')
      this.dateType = name
      this.getApi()
    },
    loadmore() {
      this.getMoreApi()
    },
    search() {
      this.getApi()
    },
    goOrderDetail() {
      let author_openid = this.formData.author_openid
      uni.navigateTo({
        url: '/pagesA/order/detail?author_openid=' + author_openid
      })
    },
    onChangeTabs({ index }) {
      this.bottomCurrent = index
      switch (this.bottomCurrent) {
        case 0:
          this.formData.shop = false
          break
        case 1:
          this.formData.shop = true
          break
      }
      this.accountList = []
      this.getApi()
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
    padding: 24rpx;
    background-color: #fff;
  }

  .animation-search {
    transition: width 500ms;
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
}
</style>
