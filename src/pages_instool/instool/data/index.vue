<template>
  <view class="pages">
    <!-- 顶部导航栏-->
    <u-navbar :left-icon-size="0" :border-bottom="false" :background="{ backgroundColor: '#FFF' }" placeholder>
      <div
        slot="center"
        class="w100p h100p c333 fs34 font-weight-500 nowrap flex align-items-center justify-content-center"
      >
        数据
      </div>
    </u-navbar>
    <!--tabs-->
    <view class="sticky bg-f" :style="{ top: top }">
      <u-tabs
        :list="tabList"
        :scrollable="false"
        :current="current"
        height="110"
        line-color="#ff7752"
        :inactive-style="{ color: '#333' }"
        :active-style="{ color: '#FF7752' }"
        font-size="32"
        line-height="4"
        line-width="30"
        :duration="200"
        @change="onChangeTabs"
      ></u-tabs>
    </view>
    <!--轮播数据-->
    <SwiperData :statistical-list="statisticalList" />
    <!-- 更换记录tabs -->
    <view class="flex align-items-center justify-content-space-between pr24 pl24">
      <view class="flex-1">
        <u-tabs
          :list="tabRecordList"
          :current="currentRecord"
          height="100"
          :inactive-style="{ color: '#333' }"
          :active-style="{ color: '#FF7752' }"
          font-size="24"
          :bold="false"
          bg-color="#f4f4f4"
          line-color="#ff7752"
          line-height="4"
          line-width="30"
          :duration="200"
          :active-item-style="{ 'font-size': '28rpx' }"
          @change="onRecordChangeTabs"
        ></u-tabs>
      </view>
      <view class="dateBox br60 flex align-items-center justify-content-center ml20" @click="showCalendar = true">
        <span class="c333 fs24">{{ startDay }}</span>
        <u-icon name="arrow-right" size="18" color="#333" class="ml4 mt2"></u-icon>
      </view>
    </view>
    <!-- 搜索货盘id或名称 -->
    <div v-if="currentRecord === 0" style="width: 702rpx" class="pl24 mt16">
      <u-search
        v-model="palletKeywords"
        :show-action="true"
        search-icon-size="30rpx"
        :animation="false"
        :height="40"
        placeholder="请输入货盘id或名称"
        bg-color="#ebebeb"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
        @custom="onSearch"
        @search="onSearch"
      ></u-search>
    </div>
    <!-- 搜索商品关键字/标题/链接 -->
    <div v-if="currentRecord === 1" style="width: 702rpx" class="pl24 mt16">
      <u-search
        v-model="keywords"
        :show-action="true"
        search-icon-size="30rpx"
        :animation="false"
        :height="40"
        placeholder="请输入商品关键字/标题/链接"
        bg-color="#ebebeb"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
        @custom="onSearch"
        @search="onSearch"
      ></u-search>
    </div>
    <!-- 货盘推荐数据 -->
    <view class="pt24 pb24 pl24 pr24">
      <view>
        <view v-if="currentRecord === 2">
          <view class="mb24 br24 overflow-hidden">
            <u-tabs
              :list="invitedList"
              :scrollable="false"
              :current="currentInvite"
              line-color="#ff7752"
              height="100"
              inactive-color="#333333"
              active-color="#FF7752"
              font-size="24"
              :bold="false"
              bg-color="#fff"
              line-height="4"
              line-width="30"
              :duration="200"
              :active-item-style="{ 'font-size': '28rpx' }"
              @change="onChangeInvitedTabs"
            ></u-tabs>
          </view>
          <InvitedItem v-for="(item, index) in dataList" :key="index" :item="item" :invited-type="currentInvite" />
        </view>
        <view v-else>
          <PalletGoodsItem
            v-for="(item, index) in dataList"
            :key="index"
            :item="item"
            :type="tabRecordList[currentRecord].key"
            @goCheckMaster="goCheckMaster"
          />
        </view>
        <no-data-com v-if="dataList.length === 0 && loadStatus !== 'loading'" title="暂无数据"></no-data-com>
        <u-loadmore v-else :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
      </view>
    </view>
    <!-- 日历选择器 -->
    <u-calendar
      class="calendarBox"
      :show="showCalendar"
      mode="range"
      allow-same-day
      safe-area-inset-bottom
      color="#FF5110"
      :round="16"
      :min-date="minDate"
      :max-date="maxDate"
      month-num="7"
      range-bg-color="#FF5110"
      range-color="#fff"
      :default-date="todayday"
      close-on-click-overlay
      @confirm="changeCalendar"
      @close="showCalendar = false"
    ></u-calendar>
  </view>
</template>

<script>
import Vue from 'vue'
import { cmmRoutes } from '@/routes'
import SwiperData from '@/pages_instool/instool/data/components/swiper-data.vue'
import PalletGoodsItem from '@/pages_instool/instool/data/components/pallet-goods-item.vue'
import InvitedItem from '@/pages_instool/instool/data/components/invited-item.vue'
import {
  authorRecommendRecords,
  invitationRecord,
  logMediaCount,
  palletRecommendRecords
} from '@/services/module/data'
import { lastNDay, todayday } from '@/utils/date'
import { getNumberShow, keepTwoFloat } from '@/utils/tools'

export default {
  components: { SwiperData, PalletGoodsItem, InvitedItem },
  data() {
    return {
      keywords: '',
      palletKeywords: '',
      top: Vue.prototype.statusBar + 44 + 'px',
      current: 0,
      tabList: [
        { name: '今天', id: '1', StartTime: lastNDay(1, true, false)[0], EndTime: lastNDay(1, true, false)[1] },
        { name: '昨天', id: '2', StartTime: lastNDay(2, true, false)[0], EndTime: lastNDay(2, true, false)[0] },
        { name: '近7天', id: '3', StartTime: lastNDay(7, true, false)[0], EndTime: lastNDay(7, true, false)[1] },
        {
          name: '近30天',
          id: '4',
          StartTime: lastNDay(30, true, false)[0],
          EndTime: lastNDay(30, true, false)[1]
        },
        { name: '近60天', id: '5', StartTime: lastNDay(60, true, false)[0], EndTime: lastNDay(60, true, false)[1] }
      ],
      currentRecord: 0,
      tabRecordList: [
        { name: '推货盘记录', id: '1', key: 2 },
        { name: '推单品记录', id: '2', key: 1 },
        { name: '邀请记录', id: '3', key: 3 }
      ],
      currentInvite: 0,
      invitedList: [
        { name: '已发出邀请', id: 1 },
        { name: '已确认邀请', id: 2 }
      ],
      statisticalList: [
        { key: 'total_gmv', name: '总GMV', value: '--', isDealWith: true },
        { key: 'pallet_gmv', name: '货盘GMV', value: '--', isDealWith: true },
        { key: 'product_gmv', name: '单品GMV', value: '--', isDealWith: true },
        { key: 'invited_author_cnt', name: '邀请达人数', value: '--', isDealWith: false },
        { key: 'success_invited_author_cnt', name: '邀请成功达人数', value: '--', isDealWith: false },
        { key: 'rec_pallet_cnt', name: '推荐货盘数', value: '--', isDealWith: false },
        { key: 'rec_product_cnt', name: '推荐单品数', value: '--', isDealWith: false },
        { key: 'rec_author_cnt', name: '推荐达人数', value: '--', isDealWith: false },
        { key: 'visited_pallet_cnt', name: '查看货盘数', value: '--', isDealWith: false },
        { key: 'visited_product_cnt', name: '查看单品数', value: '--', isDealWith: false },
        { key: 'visited_author_cnt', name: '查看达人数', value: '--', isDealWith: false },
        { key: 'sus_product_cnt', name: '动销商品数', value: '--', isDealWith: false },
        { key: 'sus_author_cnt', name: '动销达人数', value: '--', isDealWith: false }
      ],
      showCalendar: false,
      currentYear: new Date().getFullYear(),
      startDay: todayday()[0],
      endDay: todayday()[1],
      params: { page: 1, size: 10, total_page: 1 },
      dataList: [],
      loadStatus: 'loading',
      minDate: lastNDay(180)[0],
      maxDate: todayday()[0],
      todayday: todayday()
    }
  },
  mounted() {
    this.getLogMediaCount()
    this.getPalletRecommendRecords()
    console.log('minDate', this.minDate)
    console.log('maxDate', this.maxDate)
    // this.onRecordChangeTabs(2)
  },
  methods: {
    onSearch() {
      console.log('onSearch', this.keywords)
      this.params.page = 1
      this.dataList = []
      this.params.total_page = 1
      if (this.currentRecord === 0) {
        this.getPalletRecommendRecords()
      } else if (this.currentRecord === 1) {
        this.getAuthorRecommendRecords()
      } else if (this.currentRecord === 2) {
        this.getInvitationRecord()
      }
    },
    //获取统计信息
    async getLogMediaCount() {
      try {
        const {
          data: { data, code, message }
        } = await logMediaCount({
          start_time: this.tabList[this.current].StartTime,
          end_time: this.tabList[this.current].EndTime
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.statisticalList = this.statisticalList.map((item) => {
          if (item.isDealWith) {
            item.value = this.getNumberShow(this.keepTwoFloat(data[item.key])) ?? '--'
          } else {
            item.value = this.getNumberShow(data[item.key]) ?? '--'
          }
          return item
        })
        console.log(JSON.parse(JSON.stringify(this.statisticalList)))
      } catch (e) {
        console.log(e)
      }
    },
    //获取推荐货盘记录
    async getPalletRecommendRecords() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await palletRecommendRecords({
          start_time: this.startDay,
          end_time: this.endDay,
          search: this.palletKeywords,
          ...this.params
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.dataList = [...this.dataList, ...(data.list ?? [])] ?? []
        this.params.total_page = data.page_info.total_page
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    //获取推单品记录
    async getAuthorRecommendRecords() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await authorRecommendRecords({
          start_time: this.startDay,
          end_time: this.endDay,
          ...this.params,
          search: this.keywords
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.dataList = [...this.dataList, ...(data.list ?? [])] ?? []
        this.params.total_page = data.page_info.total_page
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    //获取邀请达人记录
    async getInvitationRecord() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await invitationRecord({
          start_created_at: this.startDay + ' 00:00:00',
          end_created_at: this.endDay + ' 23:59:59',
          status: this.currentInvite,
          ...this.params
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.dataList = [...this.dataList, ...(data.list ?? [])] ?? []
        this.params.total_page = data.page_info.total_page
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    //加载更多
    loadMore() {
      if (this.params.page < this.params.total_page) {
        this.params.page++
        if (this.currentRecord === 0) {
          this.getPalletRecommendRecords()
        } else if (this.currentRecord === 1) {
          this.getAuthorRecommendRecords()
        } else if (this.currentRecord === 2) {
          this.getInvitationRecord()
        }
      }
    },
    //下拉刷新
    refresh() {
      this.getLogMediaCount()
      this.onRecordChangeTabs({ index: this.currentRecord })
      uni.stopPullDownRefresh()
    },
    //改变日期的tabs
    onChangeTabs({ index }) {
      this.current = index
      this.startDay = this.tabList[this.current].StartTime
      this.endDay = this.tabList[this.current].EndTime
      this.getLogMediaCount()
      this.onRecordChangeTabs({ index: this.currentRecord })
    },
    //改变展示列表的tabs
    onRecordChangeTabs({ index }) {
      this.currentRecord = index
      this.onSearch()
    },
    //改变邀请的tabs
    onChangeInvitedTabs({ index }) {
      this.currentInvite = index
      this.dataList = []
      this.params.page = 1
      this.params.total_page = 1
      this.getInvitationRecord()
    },
    //改变日历
    changeCalendar(e) {
      this.startDay = e[0]
      this.endDay = e[e.length - 1]
      this.onRecordChangeTabs({ index: this.currentRecord })
      this.showCalendar = false
    },
    //跳转至记录页面
    goCheckMaster(params) {
      const type = this.tabRecordList[this.currentRecord].key
      cmmRoutes.nav2_recordDetail({
        tabs: params.currentTabs,
        type,
        startDay: this.startDay,
        endDay: this.endDay,
        item: params.item
      })
    },
    getNumberShow,
    keepTwoFloat
  }
}
</script>

<style scoped lang="scss">
.pages {
  min-height: 100vh;
  background: #f5f5f5;
}

.sticky {
  position: sticky;
  top: 0;
  z-index: 999;
}

.dateBox {
  width: 190rpx;
  height: 60rpx;
  background: #ebebeb;
}

::v-deep .calendarBox button {
  background: #ff5110;
}
</style>
