<template>
  <div
    class="page-bg-f5"
    :style="{
      paddingBottom: !hasDouyinAuthListh
        ? `calc(env(safe-area-inset-bottom) + ${authGuideBoxHeight + 60}px)`
        : '0px'
    }"
  >
    <mescroll-body
      sticky
      :up="{ use: false, toTop: { src: '' } }"
      :down="{
        auto: false,
        offset: 80
      }"
      opt-down-bg-color="linear-gradient(90deg, #C9F0E1 0%, #C0D1FA 100%)"
      @enterSecondFloor="enterSecondFloor"
      @down="onDownScroll"
      @init="mescrollInit"
    >
      <div
        class="fixed left-0 z-10080 flex items-center flex-1 top-0 bg-#fff w-full"
        :style="{ height: topNav }"
      ></div>
      <div class="fixed left-0 z-10080" :style="{ top: isMiniWx ? topNav : '20rpx' }">
        <platform-switch
          v-if="!isInMiniProgram && !isInApp"
          ref="platformSwitchRef"
          :platform-pages="EARNINGS_URL"
          :platforms="PLATFORMS"
          location="收益"
          @onBeforeEnterSwitch="showSwitchPlatform = true"
          @onBeforeLeaveSwitch="showSwitchPlatform = false"
        ></platform-switch>
      </div>
      <div v-if="!isInMiniProgram" class="z-9999 relative">
        <u-navbar placeholder title="收益" :title-style="{ 'font-weight': 'bold' }">
          <div slot="left" class="u-nav-slot flex items-center outline-none"></div>
        </u-navbar>
      </div>
      <div
        class="relative"
        :style="{
          marginTop: showSwitchPlatform ? '300rpx' : '0rpx',
          transition: `all ease-in-out ${showSwitchPlatform ? 0.2 : 0.15}s`
        }"
      >
        <template v-if="token">
          <template v-if="currentTag === 0">
            <div class="bg-f pb-12">
              <div class="flex overflow-hidden">
                <div class="flex-1">
                  <order-tabs
                    :list="dateList"
                    :current="currentDate"
                    :fixed-top="fixedTop"
                    @change="dateChange"
                    @getHeight="getHeight"
                  ></order-tabs>
                </div>
                <div
                  class="flex-shrink date-right flex-center fixed right-1 z-999"
                  :style="{ top: fixedTop, transition: `all ease-in-out ${showSwitchPlatform ? 0.2 : 0.15}s` }"
                  @click="onOpenDate"
                >
                  <img src="@cdn?8bf29c5c2b0b" class="w-40 h-40" />
                </div>
              </div>
              <div :style="{ height: tabHeight }" style="transition: all 500ms"></div>
              <div class="flex justify-between items-center px-24 py-16 box-border">
                <div class="flex items-center">
                  <img src="@cdn?cea7fa0152f9" class="w-90 h-36" @click="backHome" />
                  <div class="h-28 w-2 bg-#F2F3F5 mx-16"></div>
                  <div class="text-#86909C text-20 leading-36">最近更新时间：{{ updateTime }}</div>
                </div>
              </div>
              <div>
                <order-detail
                  ref="orderDetailRef"
                  :top-info="topInfo"
                  :trend-list="trend"
                  :current-date="currentDate"
                  :chain-ratio="chainRatio"
                  :loading="boardLoading"
                  @updateDateText="updateDateText"
                ></order-detail>
              </div>
            </div>
            <!-- 订单、商品、账号、店铺、员工 -->
            <div class="flex justify-content-space-between align-items-center bg-f">
              <u-tabs
                ref="typeTabsRef"
                :list="list4"
                line-width="16"
                line-height="4"
                line-color="#FF5628"
                :active-style="{
                  color: '#303133',
                  fontWeight: 'bold',
                  transform: 'scale(1.05)'
                }"
                :inactive-style="{
                  color: '#606266',
                  transform: 'scale(1)'
                }"
                item-style="padding-left: 15px; padding-right: 15px; height: 34px;padding-bottom:4px;"
                @click="typeClick"
              >
              </u-tabs>
              <div
                v-show="currentTypeIndex === 3"
                class="flex align-items-center pr-24"
                @click="toAddAuthor('account')"
              >
                <img src="@cdn?d717818cee4e" class="w-28 h-28" alt="" />
                <div class="text-24 text-#333 ml-8">账号</div>
              </div>
              <div
                v-show="currentTypeIndex === 4 && teamInfo.flag"
                class="flex align-items-center pr-24"
                @click="toAuthorPage"
              >
                <img src="@cdn?d717818cee4e" class="w-28 h-28" alt="" />
                <div class="text-24 text-#333 ml-8">员工</div>
              </div>
            </div>
            <!-- 其他筛选 - 列表  -->

            <OrderList v-if="cardName === 'OrderList'" ref="orderListRef" />
            <GoodsList v-else-if="cardName === 'GoodsList'" ref="goodsListRef" />
            <ShopList v-else-if="cardName === 'ShopList'" ref="shopListRef" />
            <AccountList v-else-if="cardName === 'AccountList'" ref="accountListRef" :current-date="currentDate" />
            <!-- 个人团队未创建 -->
            <PersonalToCreateBox v-else-if="!teamInfo.flag" class="mt-16" />
            <StaffList v-else-if="cardName === 'StaffList'" ref="staffListRef" />
            <div class="w-full" style="height: calc(0px + env(safe-area-inset-bottom))"></div>

            <div class="u-popup-zindex-10099">
              <u-calendar
                :show="show"
                title="自定义周期"
                color="#FF5628"
                mode="range"
                month-num="36"
                :max-range="90"
                round="24rpx"
                :min-date="minDate"
                :max-date="maxDate"
                allow-same-day
                close-on-click-overlay
                :default-date="defaultDate"
                range-prompt="周期最多支持90天"
                @confirm="confirmDate"
                @close="onCloseDate"
              >
              </u-calendar>
            </div>
          </template>
          <!-- 底部分享引导占位按钮 -->
          <div
            v-if="!hasDouyinAuthListh"
            class="fixed left-0 right-0 bottom-login-ref bg-#fff z-10 auth-guide-box"
            style="bottom: 50px"
            :style="{ paddingBottom: 'calc(0px + env(safe-area-inset-bottom))' }"
          >
            <div class="px-32 py-16">
              <div class="text-24 text-#86909C text-center leading-36">授权小红书号解锁更多功能</div>
              <div class="mt-16">
                <div class="w-full h-80 bg-#ff5628 rounded-48 flex-center-col" @click="handleOperateLogin">
                  <div class="text-24 text-white">去授权</div>
                </div>
              </div>
            </div>
          </div>
          <NoticeQueue ref="noticeQueueRef" class="fixed left-20 right-20" />
        </template>
        <div
          v-else
          :style="{
            paddingBottom: `calc(env(safe-area-inset-bottom) + 150px)`
          }"
        >
          <img src="@cdn?8e8ef15e3901" mode="widthFix" style="width: 100%" />
          <div
            ref="bottomLoginRef"
            class="fixed left-0 right-0 bottom-login-ref bg-#f5f5f5 z-10"
            style="bottom: 50px"
            :style="{ paddingBottom: 'calc(0px + env(safe-area-inset-bottom))' }"
          >
            <div class="px-32 py-16">
              <div class="text-24 text-#86909C text-center leading-36">当前为示例数据，登录授权查看收益</div>
              <div class="mt-16">
                <div class="w-full h-80 bg-#ff5628 rounded-48 flex-center-col" @click="handleOperateLogin">
                  <div class="text-24 text-white">立即登录</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="fixed right-0 z-20 bottom-380" @click="onOpenCode">
        <img src="@cdn?d59770ce79c4" class="w-52 h-44" />
      </div>
      <u-tabbar
        :value="tabbarValue"
        fixed
        active-color="#FF5628"
        inactive-color="#242424"
        placeholder
        safe-area-inset-bottom
        z-index="99"
        @change="onTabbarChange"
      >
        <u-tabbar-item text="选品" :icon="homeIcon"></u-tabbar-item>
        <u-tabbar-item text="收益" :icon="earningsIcon"></u-tabbar-item>
        <u-tabbar-item text="我的" :icon="myIcon"></u-tabbar-item>
      </u-tabbar>
      <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="onAuthSuccess" />
    </mescroll-body>
  </div>
</template>

<script>
import Vue from 'vue'
import { openServiceWeb } from '@/utils/js-bridge'
import OrderTabs from '@/pages_earnings/earnings/components/order-tabs'
import { dateList, list4, listType } from '@/pages_earnings/earnings/enum.js'
import { lastNDay, todayday } from '@/utils/date'
import OrderDetail from './components/order-detail.vue'
import { trackEvent, reportWxEvent } from '@/common/event'
import { sls } from '@/utils/storage'
import OrderList from './components/order-list.vue'
import GoodsList from './components/goods-list.vue'
import ShopList from './components/shop-list.vue'
import AccountList from './components/account-list.vue'
import StaffList from './components/staff-list.vue'
import { getOrderTeamOverview, teamInfo } from '@/services/module/xhs-earnings'
import { authList } from '@/services/module/xhs'
import dayjs from 'dayjs'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import { MINEADDDOU } from '@/utils/const/parent-page'
import PersonalToCreateBox from './components/personal-to-create-box.vue'
import { mapGetters } from 'vuex'
import { rpx2px } from '@/utils/tools'
import NoticeQueue from './common/notice-queue.vue'
import PlatformSwitch from '@/components/platform-switch'
import { EARNINGS_URL, platformEnum, HOME_PAGE_URL, MINE_PAGE_URL } from '@/store/modules/platform'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import { cmmRoutes } from '@/routes'
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  components: {
    OrderTabs,
    OrderDetail,
    OrderList,
    GoodsList,
    ShopList,
    AccountList,
    StaffList,
    AuthDouPopup,
    PersonalToCreateBox,
    NoticeQueue,
    PlatformSwitch,
    MescrollBody
  },
  mixins: [MescrollMixin],
  data() {
    return {
      currentTag: 0,
      dateList,
      currentDate: 0,
      defaultDate: todayday(),
      boardLoading: true,
      topInfo: {},
      goodsList: [],
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1,
        start_date: todayday()[0],
        end_date: todayday()[0]
      },
      loadStatus: 'loading',
      minDate: lastNDay(90)[0],
      maxDate: todayday()[0],
      show: false,
      list4,
      cardName: 'OrderList',
      currentTypeIndex: 0,
      trend: [],
      chainRatio: null,
      updateTime: dayjs().format('YYYY.MM.DD HH:mm'),
      fixedTop: '',
      tabHeight: '0px',
      MINEADDDOU,
      teamInfo: {
        flag: false
      },
      dateText: '',
      hasDouyinAuthListh: true,
      authType: '',
      authGuideBoxHeight: 82,
      tabbarValue: 1,
      EARNINGS_URL,
      showSwitchPlatform: false,
      PLATFORMS: [
        {
          name: '抖音选品',
          type: platformEnum.DOUYIN,
          selectUrl: require('@cdn?dacf708376a1'),
          unSelectUrl: require('@cdn?5f09763fd586'),
          unActiveUrl: require('@cdn?c32e49642e59')
        },
        {
          name: '小红书',
          type: platformEnum.XIAOHONGSHU,
          selectUrl: require('@cdn?7c0c9e0fa4eb'),
          unSelectUrl: require('@cdn?f6f60e14af37'),
          unActiveUrl: require('@cdn?521d22629098')
        }
      ],
      isInMiniProgram: Vue.prototype.isInMiniProgram,
      isInApp: Vue.prototype.isInApp,
      topNav: '0px'
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    ...mapGetters('platform', ['currentPlatform']),
    homeIcon() {
      if (this.tabbarValue === 0) {
        return require('@cdn?067deb005057')
      }
      return require('@cdn?27fce5c21c04')
    },
    earningsIcon() {
      if (this.tabbarValue === 1) {
        return require('@cdn?3787cf53117f')
      }
      return require('@cdn?c60d67452f18')
    },
    myIcon() {
      if (this.tabbarValue === 2) {
        return require('@cdn?93962ce6217b')
      }
      return require('@cdn?5ecd8e86e405')
    },
    isMiniWx() {
      // #ifdef MP-WEIXIN
      return true
      // #endif
      // #ifdef H5
      return false
      // #endif
    }
  },
  watch: {
    token: {
      immediate: true,
      async handler(val) {
        if (val) {
          await this.getAuthList()
          await this.initAllData()
          setTimeout(() => {
            this.$refs?.typeTabsRef?.resize()
          }, 100)
        }
      }
    },
    showSwitchPlatform(value) {
      if (value) {
        this.fixedTop = +this.fixedTop.replace('px', '') + rpx2px(300) + 'px'
      } else {
        this.fixedTop =
          this.systemInfo.statusBarHeight + (this.isInMiniProgram ? 0 : +this.tabHeight.replace('px', '')) + 'px'
      }
    }
  },
  onLoad() {
    this.systemInfo = uni.getSystemInfoSync()
    this.topNav = `calc(${this.systemInfo.statusBarHeight + 10}px)`
  },
  // 页面触底事件
  onReachBottom() {
    if (this.currentTag === 0 && this.token) {
      if (this.cardName === 'OrderList') {
        this.$refs.orderListRef.loadmore()
      } else if (this.cardName === 'GoodsList') {
        this.$refs.goodsListRef.loadmore()
      } else if (this.cardName === 'ShopList') {
        this.$refs.shopListRef.loadmore()
      } else if (this.cardName === 'AccountList') {
        this.$refs.accountListRef.loadmore()
      } else if (this.cardName === 'StaffList') {
        this.$refs?.staffListRef?.loadmore()
      }
    }
  },
  onPageScroll(e) {
    this.$refs?.platformSwitchRef?.onCloseSwitchPopup()
  },
  methods: {
    // 授权成功后处理
    onAuthSuccess() {
      if (this.authType === 'sharePoster') {
        this.initAllData()
        this.getAuthList()
      }
    },
    // 判断如果登录了且当前抖音号列表为空则引导授权弹窗
    handleOperateLogin() {
      if (this.token && !this.hasDouyinAuthListh) {
        this.toAddAuthor('sharePoster')
      } else {
        this.gotoLogin()
      }
    },
    async getAuthList() {
      try {
        const isTeam = this.teamInfo.flag
        this.$nextTick(() => {
          this.$refs.noticeQueueRef.noticeInit(isTeam)
        })
        const {
          data: { errCode, data, errMsg }
        } = await authList({}, false)
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.hasDouyinAuthListh = data.list?.length > 0

        if (!this.hasDouyinAuthListh) {
          this.$nextTick(() => {
            const query = uni.createSelectorQuery().in(this)
            query
              .select('.auth-guide-box')
              .boundingClientRect((data) => {
                if (data) {
                  this.authGuideBoxHeight = data.height
                }
              })
              .exec()
          })
        }
      } catch (e) {
        console.log(e)
      }
    },
    getHeight(height) {
      this.tabHeight = height + 'px'
      this.fixedTop =
        this.systemInfo.statusBarHeight + (this.isInMiniProgram ? 0 : +this.tabHeight.replace('px', '')) + 'px'
    },
    async getTeamInfo() {
      const {
        data: { data, code }
      } = await teamInfo({}, true)
      if (code === 0) {
        this.teamInfo = data
        trackEvent('IncomeAnalysis', 'View', '', JSON.stringify({ board_type: data.flag ? '团队' : '个人' }))
        this.$store.dispatch('user/updateTeamInfo', data)
      }
    },
    changeTab(index) {
      if (!this.token) {
        this.gotoLogin()
        return
      }
      this.currentTag = index

      this.$nextTick(() => {
        index === 0 && this.initAllData()
      })
    },
    getCommonData() {
      return {
        start_date: this.pageInfo.start_date,
        end_date: this.pageInfo.end_date
      }
    },
    async getOverViewApi() {
      const formData = {
        ...this.pageInfo
      }
      this.boardLoading = true
      const {
        data: { data, code }
      } = await getOrderTeamOverview(formData)
      if (code === 0) {
        this.topInfo = data?.all ?? {}
        this.trend = data?.trend ?? []
        this.chainRatio = data?.chain_ratio
        this.updateTime = data?.update_time
          ? dayjs(data?.update_time * 1000).format('YYYY.MM.DD HH:mm')
          : dayjs().format('YYYY.MM.DD HH:mm')
      }
      this.boardLoading = false
    },
    async initAllData() {
      if (this.token && this.hasDouyinAuthListh) {
        this.getTeamInfo()
        await this.onGetListData()
        await this.getOverViewApi()
        this.$nextTick(() => {
          this.$refs.orderDetailRef.initEchart()
        })
      }
      this.boardLoading = false
    },
    onOpenDate() {
      uni.hideTabBar()
      this.show = true
    },
    async dateChange({ index, value, name }) {
      if (this.currentDate === index) return
      if (index !== -1) {
        trackEvent(
          'IncomeAnalysis',
          'Click',
          'Filter',
          JSON.stringify({
            filter_name: name
          })
        )
        reportWxEvent('incomeanalysis_click_filter')
      }
      const [start_date, end_date] = value
      this.currentDate = index
      this.pageInfo.start_date = start_date
      this.pageInfo.end_date = end_date
      let obj = {
        time: [this.startDateFunc(), this.endDateFunc()],
        index: this.currentDate
      }
      this.defaultDate = [start_date, end_date]
      sls('defaultDate', JSON.stringify(obj))
      this.initAllData()
    },
    startDateFunc() {
      return this.currentDate === -1 ? this.defaultDate[0] : this.dateList[this.currentDate].value[0]
    },
    endDateFunc() {
      return this.currentDate === -1
        ? this.defaultDate[this.defaultDate.length - 1]
        : this.dateList[this.currentDate].value[1]
    },
    async onGetListData() {
      this.$nextTick(() => {
        this.switchGetList()
      })
    },
    switchGetList() {
      switch (this.cardName) {
        case 'OrderList':
          this.$refs.orderListRef.initList(this.getCommonData())
          break
        case 'GoodsList':
          this.$refs.goodsListRef.initList(this.getCommonData())
          break
        case 'ShopList':
          this.$refs.shopListRef.initList(this.getCommonData())
          break
        case 'AccountList':
          this.$refs.accountListRef.initList(this.getCommonData())
          break
        case 'StaffList':
          this.$refs?.staffListRef?.initList(this.getCommonData())
          break

        default:
          break
      }
    },
    async confirmDate(e) {
      this.defaultDate = e
      this.show = false
      setTimeout(() => {
        uni.showTabBar()
      }, 500)
      this.currentDate = -1
      let obj = {
        time: [this.startDateFunc(), this.endDateFunc()],
        index: this.currentDate
      }
      sls('defaultDate', JSON.stringify(obj))
      this.pageInfo.start_date = e[0]
      this.pageInfo.end_date = e[e.length - 1]
      this.initAllData()
    },
    onCloseDate() {
      this.show = false
      setTimeout(() => {
        uni.showTabBar()
      }, 500)
    },
    typeClick({ index }) {
      if (index === this.currentTypeIndex) return
      this.cardName = listType[index].comName
      const trackName = listType[index].trackName
      trackEvent('TeamIncome', 'Click', trackName)
      this.currentTypeIndex = index
      this.onGetListData()
    },
    toAddAuthor(type) {
      this.authType = type
      this.$refs.authDouPopup.onOpen()
    },
    toAuthorPage() {
      uni.showToast({
        title: '联系团队负责人，前往蝉选web端-成员管理页面操作',
        icon: 'none',
        duration: 5000
      })
    },
    backHome() {
      const url = HOME_PAGE_URL[this.currentPlatform]
      uni.reLaunch({
        url
      })
    },
    gotoLogin() {
      // #ifdef H5
      let pages = getCurrentPages() // 获取当前页面栈
      let currentPage = pages[pages.length - 1] // 获取当前页面
      this.fromPage = currentPage.route
      cmmRoutes.nav2_login_register(this.fromPage)
      // #endif
      // #ifndef H5
      uni.navigateTo({
        url: '/pagesA/common/login/index'
      })
      // #endif
    },
    updateDateText(dateText) {
      this.dateText = dateText
    },
    onOpenCode() {
      if (Vue.prototype.isInApp) {
        openServiceWeb('douyin_index')
      } else {
        // #ifdef MP-WEIXIN
        uni.navigateTo({
          url: '/pagesB/feedback/index?from=douyin_index'
        })
        // #endif
        // #ifdef H5
        window.location.href = `${getAppInlineH5Url()}/feedback/index?from=xhs_index&token=${this.token}`
        // #endif
      }
    },
    onTabbarChange(value) {
      this.tabbarValue = value
      const homeUrl = HOME_PAGE_URL[this.currentPlatform]
      const mineUrl = MINE_PAGE_URL[this.currentPlatform]
      const urlMap = {
        0: homeUrl,
        2: mineUrl
      }
      uni.reLaunch({
        url: urlMap[value]
      })
    },
    onDownScroll() {
      this.mescroll.endSuccess()
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.mescroll.endSuccess()
        setTimeout(() => {
          this.$refs.platformSwitchRef.onSelectPlatform(false, true)
        }, 50)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.date-right {
  width: 100rpx;
  height: 80rpx;
  background: #fff;
  box-shadow: 0 4px 40px -15px #000;
}
</style>
