<template>
  <div class="page-bg-f5">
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
      <div class="fixed left-0 z-10080 top-0 w-full bg-gradient" :style="{ height: topNav }"></div>
      <div class="fixed left-0 z-10080 flex items-center flex-1 pt-20" :style="{ top: topNav }">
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
      <div
        class="z-9999 fixed flex left-0 right-0 items-center pb-10 pt-20 top-toggle bg-gradient"
        :style="{ top: topNav, 'background-position': `0 ${topNav.replace('(', '(-')}` }"
      >
        <div class="m-auto">
          <div class="h-60 flex-center">
            <img src="@cdn?2eb50548e5d8" class="w-110 h-44" alt="" />
          </div>
        </div>
      </div>
      <div
        class="w-full"
        :style="{
          marginTop: showSwitchPlatform ? `${switchPlatformHeight}rpx` : `calc(${topNavHeight}px)`,
          transition: `all ease-in-out ${showSwitchPlatform ? 0.2 : 0.15}s`
        }"
      >
        <template v-if="token">
          <div>
            <div
              class="date-picker bg-gradient"
              :style="{
                'background-position': `0 calc(-${topNavHeight}px)`,
                top: fixedTop,
                transition: `all ease-in-out ${showSwitchPlatform ? 0.2 : 0.15}s`
              }"
            >
              <div class="flex justify-between">
                <div class="flex-1">
                  <order-tabs
                    :list="dateList"
                    :current="currentDate"
                    :fixed-top="fixedTop"
                    @change="dateChange"
                    @getHeight="getHeight"
                  ></order-tabs>
                </div>
                <div class="flex-shrink date-right flex-center" @click="onOpenDate">
                  <img src="@cdn?5b3b564e0510" class="w-32 h-32" />
                </div>
              </div>
              <u-notice-bar
                v-if="announcementInfo.show"
                :text="announcementInfo.content"
                mode="closable"
                color="#fff"
                font-size="12"
                bg-color="rgba(255,255,255,0.2)"
                @close="onCloseTopNoticeBar"
              ></u-notice-bar>
            </div>
            <div :style="{ height: tabHeight }" style="transition: all 500ms" class="bg-#F44B25"></div>
            <!-- 内容容器 -->
            <div class="bg-#F44B25">
              <!-- 品牌透出水印 -->
              <div class="absolute top-164 left-0 z-0 flex">
                <img v-for="i in 2" :key="i" src="@cdn?332832ebc205" class="w-124 h-44 ml-174" alt="" />
              </div>
              <order-detail
                ref="orderDetailRef"
                :top-info="topInfo"
                :trend-list="trend"
                :current-date="currentDate"
                :chain-ratio="chainRatio"
                :loading="boardLoading"
                @updateDateText="updateDateText"
              ></order-detail>
              <!-- 更新时间 -->
              <div class="flex justify-between items-center pl-24 mt-16 w-full box-border">
                <div class="flex-center text-white/60 text-20 leading-36" @click="declaOpen">
                  <span>数据更新时间：{{ updateTime }}，</span>
                  <span class="text-white/75">查看数据说明</span>
                  <img src="@cdn?e79620a29479" class="w-20 h-20" alt="" />
                </div>
                <div class="flex-center w-116 h48 rounded-l-80 bg-white/24 backdrop-blur-sm" @click="userShare">
                  <img src="@cdn?975cd1bc1287" class="w-28 h-28 mr-8" alt="" />
                  <span class="text-white text-24 font-500">分享</span>
                </div>
              </div>
              <!-- 工具箱 -->
              <div class="tool-box">
                <div class="grid grid-cols-5 h-148 rounded-24 bg-#fff">
                  <div
                    v-for="(item, index) in toolList"
                    :key="index"
                    class="flex-center flex-col relative"
                    @click="handleClickTool(item)"
                  >
                    <img :src="item.icon" class="w-52 h-52" alt="" />
                    <div class="text-24 text-#1D2129 mt-8">{{ item.name }}</div>
                    <div v-if="item.count" :class="index === 0 ? 'commission' : 'dot'">
                      <span v-if="index === 0" class="text-16 leading-20">
                        {{
                          showStoreCount
                            ? `${item.count <= 999 ? item.count : '999+'}个品`
                            : `赚${item.commission <= 999 ? item.commission : '999+'}`
                        }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <!-- 订单、商品、账号、店铺、员工 -->
              <div
                class="flex justify-content-space-between align-items-center bg-f sticky z-10"
                :style="{ top: `calc(${fixedItemHeight}px)` }"
              >
                <u-tabs
                  :current="currentTypeIndex"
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
              <div class="bg-white">
                <OrderList
                  v-if="cardName === 'OrderList'"
                  ref="orderListRef"
                  @toggleScrollLock="toggleScrollLock"
                />
                <GoodsList
                  v-else-if="cardName === 'GoodsList'"
                  ref="goodsListRef"
                  @toggleScrollLock="toggleScrollLock"
                />
                <ShopList
                  v-else-if="cardName === 'ShopList'"
                  ref="shopListRef"
                  @toggleScrollLock="toggleScrollLock"
                />
                <AccountList
                  v-else-if="cardName === 'AccountList'"
                  ref="accountListRef"
                  :current-date="currentDate"
                  @toggleScrollLock="toggleScrollLock"
                />
                <!-- 个人团队未创建 -->
                <PersonalToCreateBox v-else-if="!teamInfo.flag" class="mt-16" />
                <StaffList
                  v-else-if="cardName === 'StaffList'"
                  ref="staffListRef"
                  @toggleScrollLock="toggleScrollLock"
                />
              </div>
            </div>
          </div>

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
          <!-- 底部分享引导占位按钮 -->
          <div
            v-if="!hasDouyinAuthListh"
            class="fixed left-0 right-0 bottom-login-ref bg-#fff z-10 auth-guide-box bottom-0"
          >
            <div class="px-32 py-16">
              <div class="text-24 text-#86909C text-center leading-36">授权抖音号解锁更多功能</div>
              <div class="mt-16">
                <div class="w-full h-80 bg-#ff5628 rounded-48 flex-center-col" @click="handleOperateLogin">
                  <div class="text-24 text-white">去授权</div>
                </div>
              </div>
            </div>
          </div>
          <div v-else v-show="showBottomInfoItem">
            <div
              v-show="!showHighCommissionBottom"
              class="fixed left-0 right-0 z-10 bottom-20"
              :style="{ bottom: 'calc(60px + env(safe-area-inset-bottom))' }"
            >
              <NoticeQueue ref="noticeQueueRef" class="fixed left-20 right-20" />
            </div>
            <high-commission-bottom
              v-show="showHighCommissionBottom"
              ref="highCommissionBottomRef"
              :has-tab-bar="true"
            ></high-commission-bottom>
          </div>
        </template>
        <scroll-view
          v-else
          :style="{
            height: `calc(100vh - ${topNavHeight}px)`,
            'background-position': `0 calc(-${topNavHeight}px)`,
            paddingBottom: `calc(env(safe-area-inset-bottom) + 150px)`
          }"
          scroll-y
          class="bg-gradient"
        >
          <img src="@cdn?9242b8d9941d" mode="widthFix" class="w-full" />
          <div
            ref="bottomLoginRef"
            class="fixed left-20 right-20 flex items-center justify-between rounded-24 px-16 py-24 fixed-login-bar z-10 bottom-20"
          >
            <div class="flex items-center">
              <div class="flex-center w-48 h-48 bg-white rounded-[50%]">
                <img src="@cdn?40c0cf6337ce" class="w-26 h-24" alt="" />
              </div>
              <span class="text-24 text-#1D2129 font-500 ml-12">当前为示例数据，登录授权查看真实收益</span>
            </div>
            <div
              class="w-144 h-48 rounded-96 bg-#FF5628 flex-center text-24 text-white"
              @click="handleOperateLogin"
            >
              立即登录
            </div>
          </div>
        </scroll-view>
      </div>
      <div class="fixed right-0 z-20 bottom-480" @click="onOpenCode">
        <img src="@cdn?d59770ce79c4" class="w-52 h-44" />
      </div>
      <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="onAuthSuccess" />
      <SharePosterModel ref="sharePosterModelRef" @close="onSharePosterClose" />
      <ExplosiveOrderModel ref="explosiveOrderModelRef" @toShare="onShare" />
      <data-declaration-popup ref="dataDeclarationPopupRef" />
      <wechat-service-popup></wechat-service-popup>
    </mescroll-body>
  </div>
</template>

<script>
import Vue from 'vue'
import dayjs from 'dayjs'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'
import { rpx2px } from '@/utils/tools'
import { gls, sls } from '@/utils/storage'
import { lastNDay, todayday } from '@/utils/date'
import { MINEADDDOU } from '@/utils/const/parent-page'
import { getAnnouncement } from '@/services/module/system'
import { trackEvent, reportWxEvent } from '@/common/event'
import { getStoreMergeList } from '@/services/module/store'
import { getExpiredAuthorCount } from '@/services/module/user'
import { getNumberShow, generatePoster } from '@/utils/tools'
import { EARNINGS_URL, platformEnum } from '@/store/modules/platform'
import { dateList, list4, listType } from '@/components/earnings/enum.js'
import { getUserAuthor, getNewDouyinList } from '@/services/module/dou'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import { getOrderTeamOverview, teamInfo, getReportDetail, checkTodayReport } from '@/services/module/team-view'

import ShopList from '@/components/earnings/shop-list.vue'
import OrderList from '@/components/earnings/order-list.vue'
import GoodsList from '@/components/earnings/goods-list.vue'
import StaffList from '@/components/earnings/staff-list.vue'
import NoticeQueue from '@/components/earnings/notice-queue.vue'
import AccountList from '@/components/earnings/account-list.vue'
import OrderDetail from '@/components/earnings/order-detail.vue'
import PlatformSwitch from '@/components/platform-switch'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import SharePosterModel from '@/components/earnings/share-poster-model.vue'
import OrderTabs from '@/components/earnings/order-tabs'
import ExplosiveOrderModel from '@/components/earnings/explosive-order-model.vue'
import PersonalToCreateBox from '@/components/earnings/personal-to-create-box.vue'
import DataDeclarationPopup from '@/components/earnings/data-declaration-popup.vue'
import HighCommissionBottom from '@/pages/index/components/high-commission-bottom.vue'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import WechatServicePopup from '@/components/earnings/wechat-service-popup.vue'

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
    SharePosterModel,
    ExplosiveOrderModel,
    NoticeQueue,
    MescrollBody,
    PlatformSwitch,
    DataDeclarationPopup,
    HighCommissionBottom,
    WechatServicePopup
  },
  mixins: [MescrollMixin],
  data() {
    return {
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
      tabHeight: 0,
      MINEADDDOU,
      teamInfo: {
        flag: false
      },
      dateText: '',
      zhanbao_name: '',
      // 判断有没有初始化战报分享
      initReportBooleam: false,
      hasDouyinAuthListh: true,
      authType: '',
      authGuideBoxHeight: 82,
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
      systemInfo: uni.getSystemInfoSync(),
      topNav: '0px',
      topNavHeight: 0,
      switchPlatformHeight: 300,
      topToggleBottom: 0,
      fixedItemHeight: 0,
      toolList: [
        {
          icon: require('@cdn?d63efdd4e2fb'),
          name: '橱窗升佣',
          onClick: () => {
            uni.navigateTo({ url: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true' })
          }
        },
        {
          icon: require('@cdn?8ca8a411fd56'),
          name: '抖音号管理',
          onClick: () => {
            uni.navigateTo({ url: '/pagesA/douyin/index' })
          }
        },
        {
          icon: require('@cdn?cd3c8272a8db'),
          name: '爆单提醒',
          onClick: () => {
            uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
          }
        },
        {
          icon: require('@cdn?3822b8d119f8'),
          name: '积分中心',
          onClick: () => {
            uni.navigateTo({ url: '/pages_points/points-center' })
          }
        },
        {
          icon: require('@cdn?9ecaf7981cca'),
          name: '工具箱',
          onClick: () => {
            uni.navigateTo({ url: '/pages_video_tools/tools/index' })
          }
        }
      ],
      showStoreCount: true,
      interval: null,
      showBottomInfoItem: false,
      showHighCommissionBottom: false,
      announcementInfo: {},
      // 防止重复刷新的标志位
      isRefreshing: false,
      lastRefreshTime: 0
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  watch: {
    token: {
      async handler(val) {
        if (val) {
          await this.refreshPageData('token')
        }
      }
    },
    showSwitchPlatform(value) {
      if (value) {
        this.fixedTop = `calc(${this.topToggleBottom}px+ ${rpx2px(this.switchPlatformHeight)}px)`
      } else {
        this.fixedTop = this.topToggleBottom + 'px'
      }
    }
  },
  onLoad(options) {
    // 更新系统信息
    this.systemInfo = uni.getSystemInfoSync()
    if (options.card === 'AccountList') {
      this.cardName = 'AccountList'
      this.currentTypeIndex = 3
      this.onGetListData()
    }
    this.topNav = `calc(${this.systemInfo.statusBarHeight}px)`
    this.$nextTick(() => {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.top-toggle')
        .boundingClientRect((data) => {
          if (data) {
            this.topNavHeight = this.systemInfo.statusBarHeight + data.height
            this.topToggleBottom = data.bottom
            query
              .select('.date-picker')
              .boundingClientRect((dateData) => {
                if (dateData) {
                  this.fixedItemHeight = this.systemInfo.statusBarHeight + data.height + dateData.height
                }
              })
              .exec()
          }
        })
        .exec()
    })

    // #ifndef H5
    // 监听用户截屏操作
    // uni.onUserCaptureScreen(() => {
    //   if (this.token && this.hasDouyinAuthListh) {
    //     this.userShare()
    //   }
    // })
    // #endif
  },
  async onShow() {
    uni.showTabBar()
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    // 在onShow时刷新页面数据
    if (this.token) {
      await this.refreshPageData('onShow')
    }
    // 在onShow时执行初始化战报分享并携带路由参数
    this.initReportShare(currentPage?.options)
  },
  onUnload() {
    // #ifndef H5
    // 取消监听用户截屏
    uni.offUserCaptureScreen()
    clearInterval(this.interval)
    // #endif
  },
  // 页面触底事件
  onReachBottom() {
    if (this.token) {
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
    /**
     * 统一的页面数据刷新方法，防止重复请求
     * @param {string} source - 调用来源：'token' | 'onShow'
     */
    async refreshPageData(source) {
      const now = Date.now()
      const minInterval = 500 // 最小间隔时间（毫秒）

      // 如果正在刷新，则跳过
      if (this.isRefreshing) {
        console.log(`[refreshPageData] 正在刷新中，跳过 ${source} 调用`)
        return
      }

      // 如果距离上次刷新时间太短，则跳过（但 token 变化时强制刷新）
      if (source !== 'token' && now - this.lastRefreshTime < minInterval) {
        console.log(`[refreshPageData] 距离上次刷新时间太短，跳过 ${source} 调用`)
        return
      }

      try {
        this.isRefreshing = true
        this.lastRefreshTime = now
        console.log(`[refreshPageData] 开始刷新数据，来源：${source}`)

        this.getAuthList()
        await this.initAllData()
        this.getAnnouncementInfo()
      } finally {
        this.isRefreshing = false
      }
    },
    // 授权成功后处理
    onAuthSuccess() {
      if (this.authType === 'sharePoster') {
        this.initAllData()
        this.getAuthList()
        this.initReportBooleam = false
        const pages = getCurrentPages()
        const currentPage = pages[pages.length - 1]
        this.initReportShare(currentPage?.options)
      }
      // TODO: 添加账号情况下的授权后是否需要处理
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
        await this.getTeamInfo()
        const isTeam = this.teamInfo.flag
        this.$nextTick(() => {
          this.$refs.noticeQueueRef.noticeInit(isTeam)
        })

        const func = isTeam ? getNewDouyinList : getUserAuthor
        const {
          data: { errCode, data, errMsg }
        } = await func()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.hasDouyinAuthListh = isTeam ? data.list.length > 0 : data.length > 0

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
      this.tabHeight = (this.tabHeight <= 37 ? this.tabHeight : 0) + height + 'px'
      // 设置初始fixedTop值
      this.fixedTop = `${this.topToggleBottom}px`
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
        this.zhanbao_name = data?.zhanbao_name
      }
      this.boardLoading = false
    },
    async initAllData() {
      if (this.token && this.hasDouyinAuthListh) {
        this.getTeamInfo()
        this.onGetListData()
        this.getMergeList()
        this.getExpiredDyCount()
        await this.getOverViewApi()
      }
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
      // uni.navigateTo({
      //   url: '/pagesA/douyin/index'
      // })
    },
    backHome() {
      uni.reLaunch({
        url: '/pages/index/index'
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
    userShare() {
      trackEvent('IncomeAnalysis', 'Click', 'incomeanalysis')
      const fromGroup = this.zhanbao_name + '的团队'
      const title = this.zhanbao_name + '的团队'
      let replateTime = this.dateText?.replace('数据', '') || ''
      const dateRange =
        replateTime == '自定义周期' ? `${this.pageInfo.start_date}-${this.pageInfo.end_date}` : replateTime
      const saleTypeName = '销售额'
      const sales = getNumberShow(this.topInfo.total_pay_amount ? this.topInfo.total_pay_amount / 100 : 0)
      const shareData = { title, dateRange, saleTypeName, sales, fromGroup }
      this.onShare(shareData)
    },
    async onShare(shareData) {
      uni.showLoading({
        title: '海报生成中...'
      })
      try {
        const { title, dateRange, saleTypeName, sales, fromGroup } = shareData
        const url = `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html?t=${dayjs().valueOf()}#/earnings-report?title=${encodeURIComponent(
          title
        )}&date_range=${encodeURIComponent(dateRange)}&sale_type_name=${encodeURIComponent(
          saleTypeName
        )}&sales=${encodeURIComponent(sales)}&from_group=${encodeURIComponent(fromGroup)}`
        let {
          data: { data, errCode, errMsg }
        } = await generatePoster({
          url,
          viewport: {
            width: 375,
            height: 812,
            deviceScaleFactor: 2
          }
        })
        uni.hideTabBar()
        this.$refs.sharePosterModelRef.openPopup({
          imageUrl: data.fullPath,
          jumpPath: '/pages/order/index',
          query: 'share=1'
        })
      } catch (error) {
        console.log(error, 'error')
      } finally {
        uni.hideLoading()
      }
    },
    onSharePosterClose() {
      uni.showTabBar()
    },
    // 初始化战报分享
    async initReportShare(options) {
      if (this.initReportBooleam) return
      // 用户未登录且options.share=1, 走登录流程
      if (!this.token && options.share === '1') {
        this.gotoLogin()
        return
      } else if (!this.token) {
        return
      } else if (options.share === '1' && options.detail_id) {
        // 用户通过分享进来且有战报id
        const zhanbaoData = await this.getReportDetail(options.detail_id)
        trackEvent('Wechat', 'Click', 'wechat_click_shareburstbulletin')
        zhanbaoData && this.onShare(zhanbaoData)
      } else if (options.share === '1' && !options.detail_id) {
        // 用户通过分享进来且没有战报id
        const zhanbaoData = await this.getSevenDayData()
        zhanbaoData && this.onShare(zhanbaoData)
      } else {
        // 默认获取战报状态
        this.getReportStatus()
      }
      this.initReportBooleam = true
    },
    // 获取战报详情
    async getReportDetail(detail_id) {
      try {
        const {
          data: { data, code }
        } = await getReportDetail({ detail_id })
        if (code === 0) {
          const fromGroup = `${data?.zhanbao_name}的团队`
          const title =
            data?.type === 'team' ? `${data?.name}的团队` : data?.type === 'author' ? `@${data.name}` : data?.name
          const zhanbaoData = {
            title,
            dateRange: data?.date_str,
            saleTypeName: '销售额',
            sales: getNumberShow(data?.current_gmv ? data?.current_gmv / 100 : 0),
            fromGroup
          }
          return zhanbaoData
        } else {
          return null
        }
      } catch (error) {
        return null
      }
    },
    // 查看是否生成战报
    async getReportStatus() {
      if (!this.token) return
      try {
        const {
          data: { data, code }
        } = await checkTodayReport()
        if (code === 0) {
          if (data?.has_report) {
            trackEvent('AutoBurstBulletin', 'Click', 'autoburstbulletin')
            const zhanbaoData = await this.getReportDetail(data?.report?.id)
            this.$refs.explosiveOrderModelRef.open(zhanbaoData)
          }
        }
      } catch (error) {
        console.log(error, 'error')
      }
    },
    // 用户是通过分享进来但是没有生成战报要自己获取近七日数据
    async getSevenDayData() {
      try {
        const formData = {
          ...this.pageInfo,
          start_date: lastNDay(7)[0],
          end_date: todayday()[0]
        }
        const {
          data: { data, code }
        } = await getOrderTeamOverview(formData)
        if (code === 0) {
          const salesNum = data?.all?.total_pay_amount ? data?.all?.total_pay_amount / 100 : 0
          const zhanbaoData = {
            title: data?.zhanbao_name + '的团队',
            fromGroup: data?.zhanbao_name + '的团队',
            dateRange: `${formData?.start_date}-${formData?.end_date}`,
            saleTypeName: '销售额',
            sales: getNumberShow(salesNum)
          }
          return zhanbaoData
        } else {
          return null
        }
      } catch (error) {
        return null
      }
    },
    /**
     * 获取橱窗可升佣品数
     */
    async getMergeList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id: [],
          search_str: '',
          need_updated_data: false,
          is_replaceable: 2,
          msg_types: [],
          page: 1,
          size: 10
        })
        this.toolList[0].count = data?.extend?.can_change_cx_count
        this.toolList[0].commission = data?.extend?.total_increase_commission
        // 判断是否能展示底部换高佣item
        if (this.$refs.highCommissionBottomRef?.isShowNotice(data?.extend?.can_change_cx_count)) {
          this.showHighCommissionBottom = true
          this.$refs.highCommissionBottomRef?.onShowPage()
        }
        this.showBottomInfoItem = true
        if (!this.interval) {
          this.interval = setInterval(() => {
            this.showStoreCount = !this.showStoreCount
          }, 1500)
        }
      } catch (e) {
        console.log(e)
      }
    },
    /**
     * 获取抖音号过期个数
     */
    async getExpiredDyCount() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getExpiredAuthorCount()
        this.toolList[1].count = data?.expired_count
      } catch (e) {
        console.log(e)
      }
    },
    /**
     * 公告信息
     */
    async getAnnouncementInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getAnnouncement()
        const show = data.is_show && !gls('show-earning-announcement')
        if (show) {
          this.announcementInfo = { ...data, show }
          this.tabHeight =
            typeof this.tabHeight === 'number' ? 37 : Number(this.tabHeight.split('px')[0]) + 37 + 'px'
        }
      } catch (e) {
        console.log(e)
      }
    },
    onOpenCode() {
      uni.navigateTo({
        url: '/pagesB/feedback/index?from=douyin_index'
      })
    },
    onDownScroll() {
      this.initAllData()
      this.mescroll.endSuccess()
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.mescroll.endSuccess()
        setTimeout(() => {
          this.$refs.platformSwitchRef.onSelectPlatform(false, true)
        }, 50)
      }
    },
    declaOpen() {
      this.$refs.dataDeclarationPopupRef.open()
    },
    handleClickTool(item) {
      item?.onClick()
    },
    toggleScrollLock(isLock) {
      this.mescroll.lockDownScroll(isLock)
    },
    onCloseTopNoticeBar() {
      this.announcementInfo.show = false
      sls('show-earning-announcement', true)
      this.tabHeight = this.tabHeight.split('px')[0] - 37 + 'px'
    }
  }
}
</script>

<style lang="scss" scoped>
.bg-gradient {
  // background: #ccc;
  background: linear-gradient(180deg, #f86700 0%, #f44b25 16.11%);
  background-repeat: no-repeat;
  background-size: 100vw 100vh;
}

.fixed-login-bar {
  background: linear-gradient(
    265deg,
    rgb(255 247 241 / 50%) -14.93%,
    rgb(255 224 213 / 50%) 89.95%,
    rgb(255 237 227 / 50%) 89.95%
  );
  border: 2rpx solid #ffd9cc;
  backdrop-filter: blur(130rpx);
}

.date-picker {
  position: fixed;
  z-index: 999;
  width: 100%;
  overflow: hidden;

  .date-right {
    width: 100rpx;
    height: 72rpx;
    background: transparent;
  }
}

.tool-box {
  padding: 24rpx;
  margin-top: 24rpx;
  background: linear-gradient(180deg, rgb(255 255 255 / 60%) 58.16%, #fff 100%);
  border: 1rpx solid #fff;
  border-radius: 40rpx 40rpx 0 0;
  backdrop-filter: blur(4rpx);

  .commission {
    position: absolute;
    top: 20rpx;
    right: 0rpx;
    min-width: 60rpx;
    padding: 4rpx 6rpx;
    font-size: 18rpx;
    font-weight: 500;
    line-height: 20rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff2b77 0%, #ff611d 108.65%);
    border-radius: 14rpx 14rpx 14rpx 0rpx;
  }

  .dot {
    position: absolute;
    top: 28rpx;
    right: 44rpx;
    width: 16rpx;
    height: 16rpx;
    background: #f53f3f;
    border-radius: 50%;
  }
}
</style>
