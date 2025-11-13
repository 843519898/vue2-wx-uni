<template>
  <div class="page-background-F5F5F5 ui-calendar-1">
    <u-navbar title="TA的动态简报" title-style="color: #333333;font-size: 16px;font-weight: 600;">
      <view slot="left" class="flex items-center">
        <div v-if="showCheckBox" class="flex items-center line-height-none" @click="onClickColl">
          <u-icon name="close" size="12" color="#FF5628"></u-icon>
          <span class="cFF5628 text-24 ml-8">退出批量</span>
        </div>
        <img v-else class="w-50 h-50" src="@cdn?c0c695a2927d" @click="handleBack" />
      </view>
    </u-navbar>
    <div class="flex-between pl24 pr24 bg-f top-header" :style="{ paddingTop: offsetTop + 8 + 'px' }">
      <div class="flex-center">
        <u--image
          :src="talentInfo.author_avatar | cdnImgResize(80)"
          radius="50%"
          width="100rpx"
          height="100rpx"
        ></u--image>
        <div class="flex flex-direction-column justify-between ml-20">
          <div class="c333 font-600 ellipsis-1 text-32">{{ talentInfo.author_nickname }}</div>
          <div class="flex items-end">
            <div
              class="bg-#FFF6F0 border-1 border-solid border-#FFDCCC flex items-center rounded-40 h-40 pl-8 pr-16 mt-16"
              @click="onClickCalendar"
            >
              <img src="@cdn?1cf64e9f8da2" class="w-28 h-28 -mt-2 px-4" />
              <div class="text-primary text-20">{{ formatCurrentDate }}</div>
            </div>
            <div style="color: #babbbc" class="fs20 ml-4">{{ formatUpdateTime }}</div>
          </div>
        </div>
      </div>
      <div
        class="flex-shrink-0 h-60 flex items-center justify-center rounded-40 bg-primary pl-28 pr-28 text-#fff text-24 font-600"
        @click="onSubscribe"
      >
        {{ talentInfo.is_subscribe ? '已关注' : '关注' }}
      </div>
      <!--      <div class="flex flex-direction-column align-items-end ml12 flex-shrink-0">-->
      <!--        <div class="flex-center" @click="onClickCalendar">-->
      <!--          <img src="@cdn?77ea914307b5" style="width: 28rpx; height: 28rpx" />-->
      <!--          <div class="c666 fs28 ml10">{{ formatCurrentDate }}</div>-->
      <!--        </div>-->
      <!--        <div style="color: #babbbc" class="fs20">{{ formatUpdateTime }}</div>-->
      <!--      </div>-->
    </div>
    <div class="flex flex-col pt40 pb30 bg-f sale-data">
      <div class="flex">
        <div class="flex-1 pl30">
          <div class="c999 fs24">销售额</div>
          <div class="c333 fs32 font-weight-600">{{ talentInfo.amount_text }}</div>
        </div>
        <div class="flex-1">
          <div class="c999 fs24">销量</div>
          <div class="c333 fs32 font-weight-600">{{ talentInfo.volume_text }}</div>
        </div>
        <div class="flex-1">
          <div class="c999 fs24">动销商品</div>
          <div class="c333 fs32 font-weight-600">{{ getNumberShow(talentInfo.has_volume_count) }}</div>
        </div>
      </div>
      <div class="flex items-center pl30 mt-16">
        <u-icon name="info-circle-fill" color="#86909C" size="14"></u-icon>
        <div class="text-20 c-#86909C ml-4">销售额、销量来自蝉妈妈预估数据</div>
      </div>
    </div>
    <u-sticky :offset-top="offsetTop">
      <div class="bg-f nowrap" style="border-radius: 0 0 24rpx 24rpx">
        <u-tabs
          :list="list"
          :current="currentTabs"
          :scrollable="false"
          :active-style="{ color: '#FF5628' }"
          line-color="#FF5628"
          @change="onClickTabs"
        ></u-tabs>
      </div>
    </u-sticky>
    <sell-live
      v-if="currentTabs === 0"
      ref="sellLiveRef"
      :author_id="author_id"
      :default-date="defaultDate"
      :show-check-box="showCheckBox"
      :checked="checked"
      :live_id="live_id"
      :check-obj="checkObj"
      :search-params="searchParamsMap[currentTabs]"
      :last-room="lastRoom"
      @ok="onLoadProductsOk"
      @onUpdatePage="onUpdatePage"
      @updateCheckObj="onUpdateCheckObj"
      @updateSearchParams="onUpdateSearchParams"
      @updateLiveRoom="onUpdateLiveRoom"
    />
    <sell-video
      v-if="currentTabs === 1"
      ref="sellVideoRef"
      :source_position="source_position"
      :author_id="author_id"
      :default-date="defaultDate"
      :show-check-box="showCheckBox"
      :checked="checked"
      :check-obj="checkObj"
      :search-params="searchParamsMap[currentTabs]"
      @ok="onLoadProductsOk"
      @onUpdatePage="onUpdatePage"
      @updateCheckObj="onUpdateCheckObj"
      @updateSearchParams="onUpdateSearchParams"
    />
    <sell-goods
      v-if="currentTabs === 2"
      ref="sellGoodsRef"
      :source_position="source_position"
      :author_id="author_id"
      :default-date="defaultDate"
      :show-check-box="showCheckBox"
      :checked="checked"
      :check-obj="checkObj"
      :search-params="searchParamsMap[currentTabs]"
      @ok="onLoadProductsOk"
      @onUpdatePage="onUpdatePage"
      @updateCheckObj="onUpdateCheckObj"
      @updateSearchParams="onUpdateSearchParams"
    />
    <div v-if="showSelectGoods" class="flex-center" @click="onJumpSelectGoods">
      <span class="fs24 c999 text-primary">去选品库逛更多</span>
      <div class="cff5628 fs24 ml4 mr4 flex-shrink-0 ellipsis-1" style="max-width: 200rpx">
        {{ talentInfo.author_bring_product_label }}
      </div>
      <img src="@cdn?3e08c18dd419" style="width: 10rpx; height: 16rpx" />
    </div>
    <div style="height: 170rpx"></div>
    <div class="button-bottom bg-f flex-between px-32 py-16 u-safe-area-inset-bottom">
      <template v-if="showCheckBox">
        <u-checkbox-group v-model="checked" @change="onChangeGroup">
          <u-checkbox
            shape="circle"
            name="all"
            size="36rpx"
            :label="checkboxLabel"
            label-size="28rpx"
            active-color="#FF5628"
          ></u-checkbox>
        </u-checkbox-group>
        <div class="flex items-center justify-between w-400">
          <div class="flex flex-col items-center" @click="onClickCollGoods">
            <img src="@cdn?51acb76ea794" class="w-36 h-36" />
            <span class="text-20 c333333 mt-5">收藏</span>
          </div>
          <div class="flex flex-col items-center" @click="handleAllOperate(2, true)">
            <img src="@cdn?72e40d017eae" class="w-36 h-36" />
            <span class="text-20 c333333 mt-5">复制链接</span>
          </div>
          <div
            style="width: 160rpx; height: 80rpx"
            class="br92 flex-center fs28 bg-FF5628 cfff"
            @click="onClickCollShowcase"
          >
            加橱窗
          </div>
        </div>
      </template>
      <template v-else>
        <div class="flex">
          <div class="fle flex-col -ml-28 mr-26">
            <u-button
              id="shareBtn"
              open-type="share"
              :hover-stop-propagation="false"
              :custom-style="{ border: 'none', height: '72rpx' }"
            >
              <div class="flex flex-col h-full items-center">
                <img src="@cdn?2f015ce78ae7" style="width: 36rpx; height: 36rpx" />
                <span class="text-20 c4E5969 mt-8">分享</span>
              </div>
            </u-button>
          </div>
          <div class="flex flex-col items-center" @click="onClickColl">
            <img src="@cdn?9ccf842b2d8d" style="width: 36rpx; height: 36rpx" />
            <span class="text-20 c4E5969 mt-8">批量</span>
          </div>
        </div>

        <div class="flex-center">
          <div
            style="width: 200rpx; height: 72rpx; border: 2rpx solid #ff5628"
            class="br46 flex-center fs28 cFF5628"
            @click="handleAllOperate(2)"
          >
            全部复制
          </div>
          <!-- <div
            style="width: 200rpx; height: 72rpx; border: 2rpx solid #bdbdbd"
            class="br46 flex-center fs28 c333"
            @click="onClickColl"
          >
            批量收藏
          </div> -->
          <div
            style="width: 200rpx; height: 72rpx"
            class="br46 flex-center fs28 bg-FF5628 cfff ml20"
            @click="handleAllOperate(3)"
          >
            全部加橱窗
          </div>
        </div>
      </template>
    </div>
    <u-calendar
      :show="show"
      color="#FF5628"
      mode="range"
      month-num="36"
      round="24rpx"
      min-date="2022-01-01"
      close-on-click-overlay
      allow-same-day
      :default-date="defaultDate"
      :show-title="false"
      @confirm="confirmDate"
      @close="onCloseCalendar"
    >
    </u-calendar>
    <calendar-popup
      ref="calendarPopupRef"
      @onSelectDate="onSelectDate"
      @onClosePopup="onClosePopup"
    ></calendar-popup>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :add_source="addSource"
      :from_index="fromIndex"
      @success="onOperateSuccess"
    ></dou-showcase-popup>
  </div>
</template>

<script>
import { deleteAuthor, getAuthorDynamicReportDetailHead } from '@/services/module/see-hot-goods'
import { getWeekDate, lastNDay, todayday } from '@/utils/date'
import CalendarPopup from './components/calendar-popup'
import SellLive from './components/sell-live'
import SellVideo from './components/sell-video'
import SellGoods from './components/sell-goods'
import { debounce, formatTime, lastPageRoute, showToast } from '@/utils/tools'
import { addFavBatch } from '@/services/module/collect'
import { pluck } from 'ramda'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import {
  SOURCE_SELL_GOODS_ADD_ALL,
  SOURCE_SELL_LIVE_ADD_ALL,
  SOURCE_SELL_VIDEO_ADD_ALL
} from '@/utils/const/add-source'
import {
  FROM_INDEX_SELL_LIVE_HEAD,
  FROM_INDEX_SELL_PRODUCT_HEAD,
  INDEX_JIANBAO_ADDSHOWCASE_BATCH,
  FROM_INDEX_SELL_VIDEO_HEAD,
  INDEX_1172
} from '@/utils/const/from-index'
import { gls } from '@/utils/storage'
import { getNumberShow } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '@/common/event'
import { subscribeAuthor, authorDynamicReportBatchInfo } from '@/services/module/see-hot-goods'

export default {
  name: 'BriefReport',
  components: { DouShowcasePopup, SellGoods, SellVideo, SellLive, CalendarPopup },
  provide() {
    return {
      trackPoint: (...rest) => {
        this.trackPoint(...rest)
      },
      getFromIndex: () => {
        return this.fromIndex
      },
      getGoodDetailFromIndex: () => {
        return INDEX_1172
      }
    }
  },
  data() {
    return {
      author_id: '',
      talentInfo: {},
      showSelectGoods: false,
      show: false,
      defaultDate: todayday(),
      list: [
        {
          name: '直播商品'
        },
        {
          name: '视频商品'
        },
        {
          name: '全部商品'
        }
      ],
      currentTabs: 0,
      checked: [],
      showCheckBox: false,
      live_id: 0,
      source_position: '',
      from_index: '',
      offsetTop: 0,
      saleHeight: 0,
      topHeaderHeight: 0,
      checkObj: {
        total: 0,
        select: 0
      },
      searchParamsMap: {
        0: {},
        1: {},
        2: {}
      },
      lastRoom: {}
    }
  },
  computed: {
    formatUpdateTime() {
      const week = {
        0: '周日',
        1: '周一',
        2: '周二',
        3: '周三',
        4: '周四',
        5: '周五',
        6: '周六'
      }
      if (this.formatCurrentDate === '本周动态') {
        return week[new Date().getDay()] + formatTime(new Date(), 'HH:mm') + '更新'
      } else if (this.formatCurrentDate === '今日动态') {
        return formatTime(new Date(), 'HH:mm') + '更新'
      } else {
        return ''
      }
    },
    formatCurrentDate() {
      const arr1 = JSON.stringify(this.defaultDate)
      if (arr1 === JSON.stringify(todayday())) {
        return '今日动态'
      } else if (arr1 === JSON.stringify(lastNDay(1))) {
        return '昨日动态'
      } else if (arr1 === JSON.stringify([getWeekDate({ baselineDate: new Date() })[0], todayday()[0]])) {
        return '本周动态'
      } else if (arr1 === JSON.stringify(getWeekDate({ baselineDate: new Date(), range: -7 }))) {
        return '上周动态'
      } else if (this.defaultDate[0] === this.defaultDate[this.defaultDate.length - 1]) {
        return `${formatTime(this.defaultDate[0], 'M.DD')}动态`
      } else {
        return `${formatTime(this.defaultDate[0], 'M.DD')}~${formatTime(
          this.defaultDate[this.defaultDate.length - 1],
          'M.DD'
        )}动态`
      }
    },
    addSource() {
      const j = {
        0: SOURCE_SELL_LIVE_ADD_ALL,
        1: SOURCE_SELL_VIDEO_ADD_ALL,
        2: SOURCE_SELL_GOODS_ADD_ALL
      }
      return j[this.currentTabs]
    },
    fromIndex() {
      const j = {
        0: FROM_INDEX_SELL_LIVE_HEAD,
        1: FROM_INDEX_SELL_VIDEO_HEAD,
        2: FROM_INDEX_SELL_PRODUCT_HEAD
      }
      return this.from_index ? this.from_index : j[this.currentTabs]
    },
    checkboxLabel() {
      if (this.checkObj) {
        return `全选(${this.checkObj.select}/${this.checkObj.total})`
      }
      return '全选'
    }
  },
  watch: {
    // 监听当前选中的数量变化 如果select和total相等全选 否则取消全选
    checkObj(value) {
      if (value.select === value.total) {
        this.checked = ['all']
      } else {
        this.checked = []
      }
    }
  },
  onShareAppMessage() {
    trackEvent('BulletinDetails', 'Click', 'Share')
    reportWxEvent('bulletindetails_click_share')
    const url = `pagesA/talent/briefReport?author_id=${this.talentInfo.author_id}&currentTabs=${
      this.currentTabs
    }&start_date=${this.talentInfo.start_date}&end_date=${this.talentInfo.end_date}&user_id=${
      gls('info')?.id ?? ''
    }&isFlag=${gls('isFlag') ? 1 : 0}`
    return {
      title: `【${this.talentInfo.author_nickname}】${this.formatShareDate()}，请查收！`,
      path: url
    }
  },
  onLoad(option) {
    const systemInfo = uni.getSystemInfoSync()
    const statusBarHeight = systemInfo.statusBarHeight // 获取状态栏高度
    this.offsetTop = statusBarHeight + 43 // 上滑吸顶的高度偏移 navbar高度(44)
    this.from_index = option?.from_index || ''
    this.source_position = option?.source_position
    this.author_id = option?.author_id
    this.currentTabs = option?.currentTabs ? option?.currentTabs |> Number : 0
    this.defaultDate = option?.start_date ? [option?.start_date, option?.end_date] : todayday()
    this.live_id = option?.live_id
    this.getHeadDetail()
    this.getDomHeightByClass('top-header', 'topHeaderHeight')
    this.getDomHeightByClass('sale-data', 'saleHeight')
  },
  onReachBottom() {
    const j = {
      0: () => this.$refs.sellLiveRef?.getMoreList(),
      1: () => this.$refs.sellVideoRef?.getMoreList(),
      2: () => this.$refs.sellGoodsRef?.getMoreList()
    }
    j[this.currentTabs]()
  },
  async onPullDownRefresh() {
    await this.onResetPage()
    uni.stopPullDownRefresh()
  },
  methods: {
    getNumberShow,
    async onSubscribe() {
      if (this.talentInfo.is_subscribe) {
        return this.delForm()
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await subscribeAuthor({
          author_id: this.talentInfo?.author_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '关注成功',
          icon: 'none'
        })
        this.getHeadDetail()
      } catch (e) {
        console.log(e)
      }
    },
    async delForm() {
      try {
        const {
          data: { errCode, errMsg }
        } = await deleteAuthor({ author_id: this.author_id })
        if (!errCode) {
          showToast('取消关注成功！')
          this.getHeadDetail()
        } else {
          showToast(errMsg)
        }
      } catch (error) {
        console.log(error)
      }
    },
    trackPoint(item, fromIndex) {
      trackEvent(
        'DynamicBriefing',
        'Click',
        'AddShowcase',
        JSON.stringify({
          refer_url: lastPageRoute(),
          resource: fromIndex,
          product_id: item.product_id,
          ab_test: item.ab_test,
          dimension_id: (item?.biz_tag_arr ?? []).map((item) => item.dimension_id).join(','),
          product_label: item?.tag_list ?? [] |> pluck('name')
        })
      )
    },

    async getHeadDetail() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getAuthorDynamicReportDetailHead({
          author_id: this.author_id,
          start_date: this.defaultDate[0],
          end_date: this.defaultDate[this.defaultDate.length - 1]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.talentInfo = data
        this.list = [
          {
            name: `直播商品(${data.live_count})`
          },
          {
            name: `视频商品(${data.aweme_count})`
          },
          {
            name: `全部商品(${data.product_count})`
          }
        ]
      } catch (e) {
        console.log(e)
      }
    },
    confirmDate(e) {
      this.defaultDate = e
      this.onCloseCalendar()
      this.onResetPage()
      trackEvent('BulletinDetails', 'Click', 'SwitchDatePeriod')
      reportWxEvent('bulletindetails_click_switchdateperiod')
    },
    onClickCalendar() {
      this.show = true
      this.$refs.calendarPopupRef.onOpen()
    },
    onSelectDate({ key, name }) {
      this.defaultDate = key
      this.onCloseCalendar()
      this.onResetPage()
      trackEvent('BulletinDetails', 'Click', 'SwitchDatePeriod')
    },
    onClosePopup() {
      this.show = false
    },
    onCloseCalendar() {
      this.show = false
      this.$refs.calendarPopupRef.onClose()
    },
    onResetPage() {
      this.getHeadDetail()
      this.$nextTick(() => {
        const j = {
          0: () => this.$refs.sellLiveRef?.onResetPage(),
          1: () => this.$refs.sellVideoRef?.onResetPage(),
          2: () => this.$refs.sellGoodsRef?.onResetPage()
        }
        j[this.currentTabs]()
      })
    },
    onClickTabs({ index }) {
      if (index === this.currentTabs) {
        return
      }
      trackEvent('BulletinDetails', 'Click', index === 0 ? 'LiveTab' : index === 1 ? 'VideoTab' : 'ProductsTab')
      reportWxEvent(
        index === 0
          ? 'bulletindetails_click_livetab'
          : index === 1
          ? 'bulletindetails_click_videotab'
          : 'bulletindetails_click_productstab'
      )
      this.currentTabs = index
      this.showSelectGoods = false
      this.checked = []
    },
    onClickColl() {
      this.showCheckBox = !this.showCheckBox
      this.onOperateSuccess()

      if (this.showCheckBox) {
        // 获取当前滚动条位置 吸顶了则不滚动 否则滚动到吸顶位置
        uni
          .createSelectorQuery()
          .selectViewport()
          .scrollOffset((res) => {
            const scrollTop = res.scrollTop // 获取滚动条距离顶部的位置
            const stickyTop = this.topHeaderHeight + this.saleHeight + this.offsetTop - 62
            if (scrollTop < stickyTop) {
              uni.pageScrollTo({
                scrollTop: stickyTop,
                duration: 500 // 滚动动画持续时间，单位为毫秒
              })
            }
          })
          .exec()
      }

      // this.checked = ['all']
      // this.onChangeGroup(['all'])
    },
    onChangeGroup(e) {
      if (e[0] === 'all') {
        const j = {
          0: () => this.$refs.sellLiveRef?.getAllCheckBox(),
          1: () => this.$refs.sellVideoRef?.getAllCheckBox(),
          2: () => this.$refs.sellGoodsRef?.getAllCheckBox()
        }
        j[this.currentTabs]()
      } else {
        const j = {
          0: () => this.$refs.sellLiveRef?.reverseAllCheckBox(),
          1: () => this.$refs.sellVideoRef?.reverseAllCheckBox(),
          2: () => this.$refs.sellGoodsRef?.reverseAllCheckBox()
        }
        j[this.currentTabs]()
      }
      this.handleCheckCalc()
    },
    // 获取选中的商品
    getSelectItemList() {
      const j = {
        0: () => this.$refs.sellLiveRef?.getCheckBox(),
        1: () => this.$refs.sellVideoRef?.getCheckBox(),
        2: () => this.$refs.sellGoodsRef?.getCheckBox()
      }
      const list = j[this.currentTabs]()
      return list
    },
    onClickCollGoods: debounce(async function () {
      const list = this.getSelectItemList()
      if (list.length === 0) {
        uni.showToast({
          title: '请先选择至少1款商品',
          icon: 'none'
        })
        return
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await addFavBatch({
          product_ids: list |> pluck('product_id'),
          group_ids: []
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '收藏成功',
          icon: 'none'
        })
        const obj = {
          0: () => this.$refs.sellLiveRef?.updateCollectStatus(),
          1: () => this.$refs.sellVideoRef?.updateCollectStatus(),
          2: () => this.$refs.sellGoodsRef?.updateCollectStatus()
        }
        obj[this.currentTabs]()
        this.onOperateSuccess()
        // const j = {
        //   0: () => this.$refs.sellLiveRef?.reverseAllCheckBox(),
        //   1: () => this.$refs.sellVideoRef?.reverseAllCheckBox(),
        //   2: () => this.$refs.sellGoodsRef?.reverseAllCheckBox()
        // }
        // j[this.currentTabs]()
        trackEvent('BulletinDetails', 'Click', 'BulkCollection')
        reportWxEvent('bulletindetails_click_bulkcollection')
      } catch (e) {
        console.log(e)
      }
    }, 200),
    onClickCollShowcase: debounce(function (allList) {
      let list = []
      if (Array.isArray(allList)) {
        list = allList
      } else {
        list = this.getSelectItemList()
      }

      if (list.length === 0) {
        uni.showToast({
          title: '请先选择至少1款商品',
          icon: 'none'
        })
        return
      }
      this.$refs.douShowcasePopup.onOpen(list)
      const idList = list.map((item) => {
        return { product_id: item.product_id }
      })
      // 20240307 埋点
      let idOpt = idList.map((idt) => {
        return {
          refer_url: lastPageRoute(),
          product_id: idt.product_id,
          resource: INDEX_JIANBAO_ADDSHOWCASE_BATCH,
          product_label: idt?.tag_list ?? [] |> pluck('name')
        }
      })
      let optString = idOpt.map((opt) => {
        return JSON.stringify(opt)
      })
      trackEvent('DynamicBriefing', 'Click', 'AddShowcase', `${optString.join(',')}`)
      // SourcePositionAction('AddShowcase', this.source_position)
      trackEvent('BulletinDetails', 'Click', 'BatchAddWindow')
      reportWxEvent('bulletindetails_click_batchaddwindow')
    }, 200),
    onJumpSelectGoods() {
      trackEvent(
        this.currentTabs === 0
          ? 'BulletinDetailsLiveTab'
          : this.currentTabs === 1
          ? 'BulletinDetailsVideosTab'
          : 'BulletinDetailsProductsTab',
        'Click',
        'ShopMore'
      )
      reportWxEvent(
        this.currentTabs === 0
          ? 'bulletindetailslivetab_click_shopmore'
          : this.currentTabs === 1
          ? 'bulletindetailsvideostab_click_shopmore'
          : 'bulletindetailsproductstab_click_shopmore'
      )
      uni.navigateTo({
        url: `/pagesC/selectGoods/index?label=${this.talentInfo.author_bring_product_label}`
      })
    },
    formatShareDate() {
      const week = {
        0: '周日',
        1: '周一',
        2: '周二',
        3: '周三',
        4: '周四',
        5: '周五',
        6: '周六'
      }
      if (this.talentInfo.start_date === this.talentInfo.end_date) {
        return `带货日报（${formatTime(this.talentInfo.start_date, 'MM.DD')}${
          week[new Date(this.talentInfo.start_date).getDay()]
        }）`
      } else {
        return `带货周报（${formatTime(this.talentInfo.start_date, 'MM.DD')}~${formatTime(
          this.talentInfo.end_date,
          'MM.DD'
        )}）`
      }
    },
    onUpdatePage({ total_count }, currentRoom, product_list) {
      // if (currentRoom === -1) {
      //   this.list[0].name = `直播商品(${this.talentInfo.live_count})`
      // } else {
      // this.list[0].name = `直播商品(${total_count})`
      // }
      const titleMap = {
        0: `直播商品(${total_count})`,
        1: `视频商品(${total_count})`,
        2: `全部商品(${total_count})`
      }
      this.list[this.currentTabs].name = titleMap[this.currentTabs]
      this.checkObj.total = product_list.length
    },
    handleBack() {
      uni.navigateBack()
    },
    getDomHeightByClass(className, key) {
      uni
        .createSelectorQuery()
        .select(`.${className}`)
        .boundingClientRect((data) => {
          if (data) {
            this[key] = data.height
          }
        })
        .exec()
    },
    // 全部操作
    async handleAllOperate(from, isBatch = false) {
      try {
        uni.showLoading()
        let productIds = []
        if (isBatch) {
          const selectList = this.getSelectItemList()
          productIds = selectList |> pluck('product_id')
          if (selectList.length === 0) {
            uni.showToast({
              title: '请先选择至少1款商品',
              icon: 'none'
            })
            return
          }
        }

        const refMap = {
          0: this.$refs.sellLiveRef?.fetchListParams,
          1: this.$refs.sellVideoRef?.fetchListParams,
          2: this.$refs.sellGoodsRef?.fetchListParams
        }
        const fetchListParams = refMap[this.currentTabs]
        const params = {
          ...this.searchParamsMap[this.currentTabs],
          ...fetchListParams,
          from,
          is_all: isBatch ? 0 : 1
        }
        for (const key in params) {
          if (Object.prototype.hasOwnProperty.call(params, key)) {
            const element = params[key]
            if (element === '') {
              delete params[key]
            }
          }
        }
        // 如果有传product_ids 表示是批量操作复制链接 非全部复制需要传对应项的商品id
        if (isBatch) {
          params.product_ids = productIds
        }
        delete params.page
        delete params.size
        const res = await authorDynamicReportBatchInfo(params)
        let list = []
        list = res.data.data.list
        if (res.data.code === 0 && list && list.length > 0) {
          if (from === 2) {
            // 复制全部链接
            try {
              const copyText = encodeURIComponent(list.map((i) => i.url).join(','))
              uni.openEmbeddedMiniProgram({
                appId: 'wxbf43b4637ccc5574',
                path: 'pages/copy/index?link=' + copyText,
                envVersion: require('@/../get-version-env')(),
                complete: () => {
                  uni.hideLoading()
                },
                success: (res) => {
                  // 打开小程序成功的回调函数
                  uni.showToast({
                    title: `${list.length}款商品复制链接成功`,
                    icon: 'none',
                    duration: 2000
                  })
                  // 批量复制后清除选中
                  if (isBatch) {
                    this.onOperateSuccess()
                  }
                },
                fail: (res) => {
                  uni.showToast({
                    title: `${list.length}款商品复制链接失败`,
                    icon: 'none',
                    duration: 2000
                  })
                  // 打开小程序失败的回调函数
                  console.error('打开小程序失败', res)
                }
              })
            } catch (e) {
              console.log(e)
            }
          }
          if (from === 3) {
            // 添加全部商品进橱窗
            this.onClickCollShowcase(list)
          }
        }
        uni.hideLoading()
        if (list && list.length === 0) {
          uni.showToast({
            title: `暂无数据可${from === 2 ? '复制' : '添加进橱窗'}`,
            icon: 'none'
          })
        }
      } catch (error) {
        console.log('🚀 ~ handleAllOperate ~ error:', error)
      }
    },
    // 计算选中的商品数量 并更新
    handleCheckCalc(listLength) {
      this.$nextTick(() => {
        setTimeout(() => {
          const checkList = this.getSelectItemList()
          if (listLength) {
            this.checkObj = {
              select: checkList.length,
              total: listLength
            }
          } else {
            this.checkObj.select = checkList.length
          }
        }, 100)
      })
    },
    // 选中商品数量发生变化时更新
    onUpdateCheckObj(obj) {
      this.checkObj = obj
    },
    // 加载完每次的数据请求 每次都需要更新选中的商品数量
    onLoadProductsOk({ listLength }) {
      this.showSelectGoods = true
      this.handleCheckCalc(listLength)
    },
    // 批量操作成功后 清空选中的商品数量 （全部复制、全部加橱窗不清除）
    onOperateSuccess() {
      if (this.showCheckBox) {
        this.checked = []
        this.onChangeGroup([])
      }
    },
    onUpdateSearchParams(params) {
      this.searchParamsMap[this.currentTabs] = params || {}
    },
    onUpdateLiveRoom(lastRoom) {
      this.lastRoom = lastRoom
    }
  }
}
</script>

<style lang="scss" scoped>
.button-bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  padding-bottom: 0;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 2rpx solid #e3e4e5;
}
</style>
