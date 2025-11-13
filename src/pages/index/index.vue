<template>
  <div>
    <home-top
      ref="homeTopRef"
      :top-bg-color="topBgColor"
      :show-logo="showLogo"
      @onBeforeEnterSwitch="showSwitchPlatform = true"
      @onBeforeLeaveSwitch="showSwitchPlatform = false"
      @sticky-top="setSwiperHeight"
      @closeSwitchPopup="onCloseSwitchPopup"
    ></home-top>
    <mescroll-body
      ref="mescrollRef"
      class="mescroll-body bg-[#F6F6F6] relative"
      sticky
      :up="{ use: false, toTop: { src: '' } }"
      :down="{
        auto: false,
        offset: 60
      }"
      :opt-down-bg-color="topBgColor"
      @down="downCallback"
      @enterSecondFloor="enterSecondFloor"
      @startMoveDown="showLogo = false"
      @endMoveDown="showLogo = true"
    >
      <template #down-loading>
        <img src="@cdn?a13d9b562b41" style="width: 246rpx; height: 40rpx" />
      </template>
      <div
        class="page-index ui-navbar-none bg-[#F8F9FA]"
        :class="{ pb24: !is_limit_user_tips }"
        :style="{
          marginTop: showSwitchPlatform ? '324rpx' : '0rpx',
          transition: `margin ease-in-out ${showSwitchPlatform ? 0.2 : 0.15}s`
        }"
      >
        <div id="content-wrap">
          <home-search-label
            :result="result"
            @bg-change="topBgColor = $event"
            @custom-event="customEvent"
            @show-index-regular-popup="showIndexRegularPopup"
          />
          <zone-action v-if="isRelease" ref="zoneActionRef" :result="result" @goLogin="goLogin" />
        </div>
        <home-recommend-data v-if="recommendDataLoaded" id="homeRecommendDataId" ref="homeRecommendDataRef" />
        <template v-if="tabHeight && tabComponentsLoaded">
          <u-sticky :offset-top="tabHeight" z-index="1000">
            <home-recommend-type
              id="homeRecommendType"
              ref="homeRecommendTypeRef"
              :result="result"
              :is-computed-page="isComputedPage"
              :is-two-pallet-popup="isTwoPalletPopup"
              :show-data-list="showDataList"
              @isHasDou="isHasDou(true)"
              @getGoods="goodsDirection"
            />
          </u-sticky>
        </template>
        <div v-if="loadingDou" class="flex justify-content-center pt50" style="height: 180rpx">
          <u-loading-icon color="#FF7752" size="50rpx" />
        </div>
        <div v-if="!loadingDou" style="min-height: calc(50vh)">
          <div class="pl24 pr24 pt8">
            <div v-for="(item, index) in showDataList" :key="index">
              <div v-if="showDou(item)" class="mt24">
                <home-dou v-if="homeDousLoaded" @ok="initPage"></home-dou>
              </div>
              <div :class="{ mt24: index !== 0 }">
                <new-home-goods-item
                  v-if="item.product_id && goodsItemsLoaded"
                  :ref="'homeGoodsItemRef' + index"
                  :item="item"
                  :index="index"
                  :index-in-list="item.indexInList"
                  :is-current-pallet-index="isCurrentPalletIndex"
                  :sell-name="sellName"
                  @addUser="addUser(item, index)"
                  @itemClickDetail="itemClickDetail"
                  @goodsExposure="goodsExposure"
                />
              </div>
            </div>
          </div>
          <no-data-com v-if="showDataList.length === 1 && loadStatus === 'nomore' && noDataLoaded"></no-data-com>
          <div v-else-if="is_limit_user_tips" class="relative -mt-108">
            <limit-tips v-if="limitTipsLoaded" />
          </div>
          <u-loadmore
            v-else-if="loadmoreLoaded"
            :margin-top="24"
            :status="loadStatus"
            icon-color="#FF7752"
            @loadmore="getGoods"
          ></u-loadmore>
        </div>
      </div>
    </mescroll-body>
    <auth-expired-popup v-if="popupComponentsLoaded" ref="authExpiredPopupRef"></auth-expired-popup>
    <high-commission-bottom v-if="isRelease" ref="highCommissionBottomRef"></high-commission-bottom>
    <home-range-popup
      v-if="popupComponentsLoaded"
      ref="homeRangePopup"
      @getGoodsRecommend="getGoodsRecommend"
    ></home-range-popup>
    <dou-showcase-popup
      v-if="popupComponentsLoaded"
      ref="douShowcasePopup"
      :title="isRelease ? '选择抖音号' : ''"
      :add_source="isCurrentPalletIndex ? SOURCE_NEW_HOME_CARD : SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD"
      :from_index="isCurrentPalletIndex ? HOME_1118 : HOME_1112"
    />
    <index-select-popup v-if="popupComponentsLoaded" ref="indexSelectPopup" @ok="isHasDou(true)" />
    <dou-popup v-if="popupComponentsLoaded" ref="douPopup" @ok="openRange"></dou-popup>
    <InstoolInvitePopup
      v-if="popupComponentsLoaded"
      ref="instoolInvitePopup"
      @notMe="notMeFunc"
      @ok="bindInstool(true)"
    />
    <view-top v-if="utilComponentsLoaded" ref="VT" :scroll-top="0" />
    <home-guide-popup v-if="popupComponentsLoaded && !loadingDou" @ok="onSuccessGuide"></home-guide-popup>
    <activity-icon v-if="isActivityStart && utilComponentsLoaded" :icon-show="iconShow" />
    <back-app v-if="utilComponentsLoaded"></back-app>
    <commission-change v-if="popupComponentsLoaded" ref="commissionChangeRef"></commission-change>
    <login-popup
      v-if="popupComponentsLoaded"
      ref="loginPopupRef"
      :from-page="isFromHighCommission ? '/pagesA/displayWindow/newIndex' : ''"
      @success="onSuccessLogin"
      @openKefu="openKefu"
    />
    <code-popup v-if="popupComponentsLoaded" ref="codePopupRef"></code-popup>
    <high-commission-popup v-if="isRelease && popupComponentsLoaded"></high-commission-popup>
    <index-regular-popup
      v-if="isRelease && popupComponentsLoaded"
      ref="indexRegularPopupRef"
    ></index-regular-popup>
  </div>
</template>

<script>
import HomeTop from '../../components/home/home-top'
import HomeDou from '../../components/home/home-dou'
import HomeRangePopup from '../../components/home/home-range-popup'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import HomeSearchLabel from '@/components/home/home-search-label'
import HomeRecommendData from '@/components/home/home-recommend-data'
import HomeRecommendType from '@/components/home/home-recommend-type'
import ViewTop from '@/components/common/view-top'
import { getPerferenceGoods, initPreference } from '@/services/module/product'
import { ascend, concat, descend, findIndex, hasPath, join, pluck, prop, propEq, sortWith, take } from 'ramda'
import { getUserAuthor } from '@/services/module/dou'
import { gls, rls, sls } from '@/utils/storage'
import { getPreferenceOfficer } from '@/services/module/person'
import { showToast } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import IndexSelectPopup from '../../components/home/index-select-popup'
import DouPopup from '../../components/home/dou-popup'
import { FROM_INDEX_NEW_HOME, FROMINDEX_HOME, HOME_1112, HOME_1118 } from '../../utils/const/from-index'
import { trackEvent } from '@/common/event'
import Vue from 'vue'
import { mapActions, mapGetters, mapState } from 'vuex'
import store from '@/store'
import InstoolInvitePopup from '@/components/home/instool-invite-popup'
import { authorLook, officerInvitation } from '@/services/module/instool/invite'
import HomeGuidePopup from '../../components/home/home-guide-popup'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import ActivityIcon from '@/components/home/activity-icon.vue'
import { lotteryConfig } from '@/services/module/activity'
import CommissionChange from './components/commisson-change.vue'
import ZoneAction from './components/zone-action.vue'
import NewHomeGoodsItem from './components/new-home-goods-item.vue'
import LimitTips from '@/components/common/limit-tips.vue'
import { SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD, SOURCE_NEW_HOME_CARD } from '../../utils/const/add-source'
import HighCommissionBottom from './components/high-commission-bottom.vue'
import HighCommissionPopup from './components/high-commission-popup.vue'
import CodePopup from '@/components/home/code-popup.vue'
import loginPopup from '@/components/login/login-popup.vue'
import AuthExpiredPopup from '@/components/home/auth-expired-popup.vue'
import { getProductRank } from '@/services/module/column'
import { platformEnum } from '@/store/modules/platform'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import { isRelease } from '@/utils/env'
import IndexRegularPopup from './components/index-regular-popup.vue'

let shouldOpenInstoolInvitePopup = true
let onLoadNextTickFn = null
export default {
  components: {
    loginPopup,
    CodePopup,
    HighCommissionBottom,
    HighCommissionPopup,
    HomeSearchLabel,
    NewHomeGoodsItem,
    LimitTips,
    ZoneAction,
    CommissionChange,
    ActivityIcon,
    MescrollBody,
    HomeGuidePopup,
    InstoolInvitePopup,
    DouPopup,
    IndexSelectPopup,
    HomeDou,
    HomeTop,
    HomeRangePopup,
    DouShowcasePopup,
    HomeRecommendData,
    HomeRecommendType,
    ViewTop,
    AuthExpiredPopup,
    IndexRegularPopup
  },
  mixins: [MescrollMixin, globalGestureMixin],
  data() {
    return {
      isRelease,
      HOME_1112,
      HOME_1118,
      requestInstance: { value: null },
      loadingDou: false,
      loadStatus: 'loading',
      product_list: [],
      isHasAuthor: false,
      result: [
        {
          preferenceOfficer: {}
        }
      ],
      sort_column: 'base_score',
      order_by: 'desc',
      current: 0,
      showDrop: false,
      currentCategoryName: '综合',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1,
        is_limit: 0
      },
      flowList: [],
      SOURCE_NEW_HOME_CARD,
      SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD,
      FROM_INDEX_NEW_HOME,
      FROMINDEX_HOME,
      windowHeight: Vue.prototype.windowHeight,
      showHasAuthorFlag: false,
      is_first_show_boolean: false,
      existPreRecommend: false,
      timer: null,
      tabClick: false,
      iconShow: true,
      isActivityStart: false,
      author_id: '',
      category_id: 0,
      tabHeight: '',
      queryParams: {
        rank_type: 1,
        need_recommend_reason: 1,
        need_tag_list: 1,
        is_rank: true
      },
      isCurrentPalletIndex: 0,
      statusBarColor: '#FFFFFF',
      isFromHighCommission: false,
      channel_id: '',
      isRank: true,
      rankType: 1,
      showSwitchPlatform: false,
      topBgColor: 'linear-gradient(180deg, rgba(234, 237, 246, 0.00) 0%, #EAEDF6 39.23%)',
      showLogo: true,
      recommendDataLoaded: false,
      tabComponentsLoaded: false,
      homeDousLoaded: false,
      goodsItemsLoaded: false,
      noDataLoaded: false,
      limitTipsLoaded: false,
      loadmoreLoaded: false,
      bottomComponentsLoaded: false,
      popupComponentsLoaded: false,
      utilComponentsLoaded: false
    }
  },
  onShareAppMessage(res) {
    const result = this.normalShareFunction()
    let { path } = result
    if (path.indexOf('?') !== -1) {
      path = `${path}&user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}${
        this.channel_id != '' ? '&channel_id=' + this.channel_id : ''
      }`
    } else {
      path = `${path}?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}${
        this.channel_id != '' ? '&channel_id=' + this.channel_id : ''
      }`
    }
    console.log('首页onShareAppMessage：')
    console.log(path)
    return { ...result, path }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    ...mapGetters('home', ['nextGoBackFlag', 'shareWithIns', 'fromIsNotMeFlag', 'loginFlag']),
    ...mapState('share', ['homeShareInfo', 'normalShareFunction', 'dingProductShareFunction']),
    sellName() {
      if (this.isRank) {
        if (this.rankType == 1) {
          return '昨日售'
        } else if (this.rankType == 2) {
          return '近3日售'
        } else if (this.rankType == 3) {
          return '近7日售'
        } else if (this.rankType == 4) {
          return '近90天售'
        }
      }
      return '7日售'
    },
    is_limit_user_tips() {
      // 是否展示用户权限不足
      return this.pageInfo.is_limit === 1
    },
    showDataList() {
      if (this.product_list.length > 0) {
        return this.product_list
      } else {
        return this.flowList
      }
    },
    isComputedPage() {
      return this.pageInfo.page > 6
    },
    isTwoPalletPopup() {
      return this.$refs.zoneActionRef?.showPopup?.isAddDirection ?? false
    }
  },
  async onLoad(e) {
    store.commit('platform/setCurrentPlatform', platformEnum.DOUYIN)
    console.log(store.state.platform.currentPlatform, 'currentPlatform')
    uni.setNavigationBarColor({
      frontColor: this.statusBarColor,
      backgroundColor: '#000000'
    })
    this.getLotteryConfig()
    uni.$on('checkClipboardData', this.onCheckClipboardData)
    // 监听认证弹窗事件
    uni.$on('showAuthDouPopup', this.handleShowAuthDouPopup)
    uni.$on('showAuthExpiredPopup', this.handleShowAuthExpiredPopup)
    console.log('onLoad', e)

    if (e.scene) {
      sls('material_scene', e.scene)
    }
    if (e.channel_id) {
      this.channel_id = e.channel_id
    }
    this.author_id = e?.author_id || ''
    if (e.invitation_record_id) {
      this.showHasAuthorFlag = true
      await authorLook({
        id: e.invitation_record_id
      })
      const res = await officerInvitation({
        invitationId: e.invitation_record_id
      })
      const {
        data: { errCode, errMsg, data }
      } = res

      if (errCode !== 0) {
        showToast(errMsg)
        return
      }
      console.log('officerInvitation', { ...e, ...data })
      await this.setHomeShareInfo({ ...e, ...data })
    }
    // uni.$on('loginOk' + e.invitation_record_id, async () => {
    if (this.loginFlag) {
      if (this.homeShareInfo.invitation_record_id) {
        await authorLook({
          id: this.homeShareInfo.invitation_record_id
        })
      }
      shouldOpenInstoolInvitePopup = false
    }

    // })
    onLoadNextTickFn = new Promise(async (resolve) => {
      //...
      this.$nextTick(async () => {
        // 立即加载核心组件
        this.utilComponentsLoaded = true

        // 延迟加载推荐数据组件
        setTimeout(() => {
          this.recommendDataLoaded = true
        }, 100)

        // 延迟加载tab组件
        setTimeout(() => {
          this.tabComponentsLoaded = true
        }, 200)

        // 延迟加载商品列表组件
        setTimeout(() => {
          this.goodsItemsLoaded = true
          this.homeDousLoaded = true
          this.noDataLoaded = true
          this.limitTipsLoaded = true
          this.loadmoreLoaded = true
        }, 300)

        setTimeout(() => {
          this.popupComponentsLoaded = true
        }, 500)

        // 并发执行初始化API
        await this.initApi()
        store.commit('home/setLoginFlag', false)
        resolve()
      })
    })
    uni.$on('onSuccessLoginEvent', () => {
      this.resetList()
      this.queryParams = {
        rank_type: 1,
        need_recommend_reason: 1,
        need_tag_list: 1,
        is_rank: true
      }
      this.pageInfo.is_limit = 0
      this.$refs?.homeRecommendTypeRef?.getCategoryList()
      this.getGoodsApi()
    })
  },
  onUnload() {
    uni.$off('checkClipboardData', this.onCheckClipboardData)
    uni.$off('onSuccessLoginEvent')
    // 清理认证弹窗事件监听
    uni.$off('showAuthDouPopup', this.handleShowAuthDouPopup)
    uni.$off('showAuthExpiredPopup', this.handleShowAuthExpiredPopup)
  },
  async onShow() {
    store.commit('platform/setCurrentPlatform', platformEnum.DOUYIN)
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.needRefresh) {
      this.resetList()
      this.queryParams = {
        rank_type: 1,
        need_recommend_reason: 1,
        need_tag_list: 1,
        is_rank: true
      }
      await this.getGoodsApi()
      await this.getRecommendNumber()
      this.$refs?.homeRecommendTypeRef?.getCategoryList()
      prePage.data.needRefresh = false
    }
    if (prePage?.data?.backSuccessInfo) {
      this.resetList()
      this.queryParams = {
        rank_type: 1,
        need_recommend_reason: 1,
        need_tag_list: 1,
        is_rank: true
      }
      this.pageInfo.is_limit = 0
      this.$refs?.homeRecommendTypeRef?.getCategoryList()
      this.getGoodsApi()
      await this.getRecommendNumber()
      this.$refs.highCommissionBottomRef.onResetData()
      prePage.data.backSuccessInfo = false
    }
    if (prePage?.data?.needRefreshPopup) {
      this.pageInfo.is_limit = 0
      this.resetList()
      await this.getGoodsApi()
      await this.getRecommendNumber()
      prePage.data.needRefreshPopup = false
    }
    // 关注弹框提醒
    if (gls('is_first_use')) {
      this.is_first_show_boolean = true
      rls('is_first_use')
    }
    // uni.$once('judgeRefresh', ({ needRefresh }) => {
    //   if (needRefresh) {
    //   }
    // })
    trackEvent('底部导航', '点击', '选品')

    this.$nextTick(async () => {
      this.$refs.highCommissionBottomRef?.onShowPage()
      if (this.nextGoBackFlag) {
        if (this.token) {
          // await this.initApi()
          console.log('xxx1', this.result[0])
          console.log('shareWithIns', this.shareWithIns)
          console.log('isHasAuthor', this.isHasAuthor)
          await onLoadNextTickFn
          // 和冷启动冲突先关闭
          await this.isHasDou()
        }
        store.commit('home/setNextGoBackFlag', false)
      }
      if (this.$refs.commissionChangeRef?.getPopupStatus()) {
        this.$refs.commissionChangeRef?.setConfigOn()
      }
    })
    uni.showTabBar()
  },
  onHide() {
    uni.setNavigationBarColor({
      frontColor: '#000000',
      backgroundColor: '#FFFFFF'
    })
  },
  onReachBottom() {
    if (this.is_limit_user_tips || this.loadStatus === 'loading' || this.pageInfo.page > this.pageInfo.total_page)
      return
    this.getGoods()
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  onTabItemTap(e) {
    // tab 点击时执行，此处直接接收单击事件
    if (this.tabClick) {
      this.downCallback()
    }
    this.tabClick = true
    setTimeout(() => {
      this.tabClick = false // 200ms 内没有第二次点击，就当作单击
    }, 200)
  },
  methods: {
    onCloseSwitchPopup() {
      this.mescroll.optDown.use = true
      this.showLogo = true
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.$refs.homeTopRef.onSwitchPlatform(true)
      }
    },
    customEvent(resolve) {
      this.$refs.homeTopRef.awaitKuaishou(resolve)
    },
    onSuccessLogin() {
      if (this.isFromHighCommission) {
        this.$refs.highCommissionBottomRef.getDouList()
        this.$nextTick(() => {
          uni.navigateTo({
            url: `/pagesA/displayWindow/newIndex?isAllSelectGoods=true`
          })
        })
      }
    },
    goLogin(isFromHighCommission = false) {
      this.isFromHighCommission = isFromHighCommission
      this.$refs.loginPopupRef.onOpen()
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    itemClickDetail(item) {
      if (this.$refs.homeRecommendTypeRef) {
        this.$refs.homeRecommendTypeRef.showPopupMore = false
      }
      trackEvent(
        'Recommend',
        'Click',
        'GoodsDetail',
        JSON.stringify({
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          user_last_levl: item.user_last_levl,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
          recommendtype: this.currentCategoryName,
          resource: FROM_INDEX_NEW_HOME,
          index: item.indexInList,
          current_category_name: this.currentCategoryName,
          product_label: (item?.tag_list ?? []).map((item) => item.name)
        })
      )
    },
    async getLotteryConfig() {
      const {
        data: { data, errCode, errMsg }
      } = await lotteryConfig()
      if (errCode !== 0) {
        showToast(errMsg)
        return
      }
      this.isActivityStart = data?.is_start ?? false
    },
    async downCallback() {
      this.showHasAuthorFlag = false
      await this.initPage()
      await this.getRecommendNumber()
      this.mescroll.endSuccess()
    },
    onCheckClipboardData(data) {
      const pages = getCurrentPages()
      if (this.$mp.page.route !== pages[pages.length - 1].route) {
        return
      }
      uni.showModal({
        title: '是否要搜索以下内容',
        content: data,
        confirmColor: '#ff7752',
        success: (show) => {
          if (show.confirm) {
            this.$nextTick(() => {
              cmmRoutes.nav2_query(0, data)
            })
          }
        },
        complete: () => {
          uni.hideToast()
        }
      })
    },
    ...mapActions('share', ['setHomeShareInfo']),
    notMeFunc() {
      this.showHasAuthorFlag = false
      this.isHasDou(true, true)
    },
    async bindInstool(f = false) {
      this.showHasAuthorFlag = false
      console.log('bindInstool', this.homeShareInfo)
      store.commit('home/setShareWithIns', f)
      const p = {
        author_id: this.homeShareInfo.author_id,
        preference_officer_id: this.homeShareInfo.WxId,
        invitation_record_id: this.homeShareInfo.invitation_record_id
      }
      const res = await initPreference(p)
      console.log('init params', p)
      console.log('init Res', res)
      this.$refs.instoolInvitePopup.onClose()
      await this.initApi()
    },
    gotoLogin() {
      cmmRoutes.reLaunch_login('/pages/index/index')
    },
    async getGoodsApi() {
      // if (this.isHasAuthor || this.existPreRecommend) {
      //   await this.getGoods()
      // } else {
      //   await this.getGoodsList()
      // }
      // 有无登录都走这个接口
      await this.getGoods()
      // if (this.token) {
      //   await this.getGoods()
      // } else {
      //   await this.getGoodsList()
      // }
    },
    // 返回选品方向id
    async goodsDirection(obj = {}, currentIndex = 0, currentCategoryName) {
      this.currentCategoryName = currentCategoryName
      this.isCurrentPalletIndex = currentIndex
      this.queryParams = {
        ...this.queryParams,
        ...obj
      }
      if (obj?.is_rank) {
        this.rankType = obj.rank_type
        this.isRank = true
      } else {
        this.isRank = false
      }
      const wrapHeight = await this.getRectDom('#content-wrap')
      const dataHeight = await this.getRectDom('#homeRecommendDataId')
      const recommendTypeHeight = await this.getRectDom('#homeRecommendType')
      const totalHeight =
        wrapHeight + Vue.prototype.statusBar + Vue.prototype.customBar - recommendTypeHeight - dataHeight - 30
      // this.category_id = category_id
      this.loadingDou = true
      uni.pageScrollTo({
        scrollTop: totalHeight,
        duration: 500
      })
      this.resetList()
      this.getGoods()
    },
    goodsExposure({ item, index }) {
      trackEvent('为你推荐', '浏览', '商品曝光', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: FROMINDEX_HOME,
          index: index,
          user_last_levl: item.user_last_levl
        }
      })
      trackEvent(
        'Recommend',
        'View',
        'GoodsExposure',
        JSON.stringify({
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: this.isCurrentPalletIndex ? FROM_INDEX_NEW_HOME : FROMINDEX_HOME,
          index: index,
          user_last_levl: item.user_last_levl,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
          recommendtype: this.currentCategoryName,
          product_label: (item?.tag_list ?? []).map((item) => item.name)
        })
      )
    },
    // 获取选品方向商品信息
    async getGoods() {
      const api = this.isRank ? getProductRank : getPerferenceGoods
      this.loadStatus = 'loading'
      this?.requestInstance?.value?.abort?.()
      try {
        const {
          data: { errCode, data, errMsg }
        } = await api(
          {
            ...this.queryParams,
            ...this.pageInfo
          },
          this.requestInstance
        )
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        const { list, page_info } = data
        const productList = this.isRank ? list ?? [] : list?.product_list ?? []
        productList.forEach((item, index) => {
          if (this.isRank) {
            item.day7_volume = item.volume
            item.cover = item.product_url
            if (item.is_jx_product) {
              item.price = item.price * 100
              item.activity_cos_ratio = item.activity_cos_ratio || item.cos_ratio
              item.activity_cos_fee = (item.activity_cos_fee || item.cos_fee) * 100
            }
          }
          item.indexInList = (page_info.page - 1) * page_info.size + index
        })
        this.product_list = concat(this.product_list, productList)
        if (!this.isRank) {
          const obj = {
            showEvaluate: list?.score_status,
            showPrice: list?.condition_status,
            showDou: list?.author_status,
            product_id: '',
            category_name: list?.condition?.category_name
          }
          this.product_list.push(obj)
        }
        this.pageInfo = page_info
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
        this.loadingDou = false
      }
    },
    // 获取是否有选品方向信息
    async getSelectGoods() {
      const {
        data: { errCode, data, errMsg }
      } = await getPreferenceOfficer()
      if (errCode !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      return data
    },
    // 获取抖音号列表
    async getDouList() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getUserAuthor()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.result[1] = data
      } catch (e) {
        console.log(e)
      }
    },
    // 初始化，判断是否有选品方向
    async initApi() {
      this.loadingDou = true
      if (gls('token')) {
        // 并发执行多个异步任务来提升性能
        const [selectGoodsResult] = await Promise.all([
          this.getSelectGoods()
          // 将其他请求延后到组件加载完成后执行
        ])
        this.isHasAuthor = !!selectGoodsResult.preferenceOfficer
        this.existPreRecommend = selectGoodsResult.existPreRecommend
        this.result = [selectGoodsResult]
      }
      if (!this.isHasAuthor) {
        if (this.homeShareInfo.cur_user_id) {
          if (shouldOpenInstoolInvitePopup) {
            this.$refs.instoolInvitePopup.onOpen()
          } else {
            shouldOpenInstoolInvitePopup = true
          }
        }
        sls('showIndexPopup', true)
      } else {
        if (this.showHasAuthorFlag) {
          showToast('已有专属选品官，无需重复认领！')
        }
      }
      trackEvent(this.isHasAuthor ? '为你推荐' : '选品', '浏览', '打开小程序')

      // 延迟执行非关键数据请求，提升首屏渲染速度
      await this.getGoodsApi()

      this.loadingDou = false
    },
    // 判断是否走选取抖音号的流程
    async isHasDou(fromOk = false, fromIsNotMe = false) {
      if (fromOk) {
        store.commit('home/setNextGoBackFlag', true)
      }
      if (fromIsNotMe) {
        store.commit('home/setFromIsNotMeFlag', true)
      } //13067033020
      await this.getDouList()
      console.log('result', this.result)
      const result = this.result
      if (this.isHasAuthor) {
        if (this.fromIsNotMeFlag) {
          showToast('已有专属选品官，无需重复认领！')
        }
        return
      }
      if (!this.isHasAuthor) {
        console.log('fromIsNotMe,', this.fromIsNotMeFlag)
        if (this.fromIsNotMeFlag) {
          this.$refs.douPopup.onOpen()
          return
        }
        if (result[0].authorId) {
          await this.$refs.homeRangePopup.open({ author_id: result[0].authorId, avatar: result[0].avatar })
          return false
        } else if (result[1].length > 0) {
          const ageNameSort = sortWith([descend(prop('follower_count')), ascend(prop('author_id'))])
          const authorId = join(pluck('author_id', take(2, ageNameSort(result[1]))), ',')
          const avatar = join(pluck('avatar', take(1, ageNameSort(result[1]))), ',')
          await this.$refs.homeRangePopup.open({ author_id: authorId, avatar: avatar })
          return false
        } else {
          if (!gls('showIndexPopup')) {
            // this.$refs.indexSelectPopup.onOpen()
            // sls('showIndexPopup', true)
            return false
          }
        }
      }
      store.commit('home/setFromIsNotMeFlag', false)
      console.log('result', this.result)
      if (!fromIsNotMe) {
        this.$refs.douPopup.onOpen()
      }
      return true
    },
    async getGoodsRecommend() {
      await this.initPage()
      await this.getRecommendNumber()
      await this.$refs?.homeRecommendTypeRef?.getCategoryList()
      uni.navigateTo({
        url: '/pagesA/myDirection/myDirection'
      })
    },
    async initPage() {
      this.resetList()
      await this.initApi()
    },
    resetList() {
      this.product_list = []
      this.flowList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    },
    addUser(item, index) {
      trackEvent(
        'Home',
        'Click',
        'AddShowcase',
        JSON.stringify({
          product_id: item.product_id,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
          ab_test: item.layerid_expid,
          resource: this.isCurrentPalletIndex ? HOME_1118 : HOME_1112,
          match_id: item.match_id,
          product_label: (item?.tag_list ?? []).map((item) => item.name)
        })
      )
      if (!this.token) {
        this.$refs.loginPopupRef.onOpen()
        return
      }
      if (this.$refs.homeRecommendTypeRef) {
        this.$refs.homeRecommendTypeRef.showPopupMore = false
      }
      this.$refs.douShowcasePopup.onOpen([item], index)
    },
    openRange(row) {
      this.$refs.homeRangePopup.open(row)
    },
    onCloseDom() {
      const index = findIndex(propEq('showEvaluate', true), this.product_list)
      this.product_list.splice(index, 1)
    },
    onClosePrice() {
      const index = findIndex(propEq('showPrice', true), this.product_list)
      this.product_list.splice(index, 1)
    },
    showEvaluate(item) {
      return item?.showEvaluate
    },
    showPrice(item) {
      return item?.showPrice
    },
    showDou(item) {
      return item?.showDou
    },
    onPageScroll(top) {
      this.$refs.homeTopRef?.onScroll(top)

      this.$refs.VT.topData(top.scrollTop)
      this.$refs.homeRecommendTypeRef?.onScroll(top)
      this.$refs.homeRecommendDataRef?.onScroll(top)
    },
    async getRecommendNumber() {
      uni.showToast({
        title: `小蝉同学为你更新推荐商品`,
        icon: 'none',
        duration: 3000
      })
    },
    onSuccessGuide() {
      this.showSuccessGuide = true
    },
    // 获取高度
    setSwiperHeight(height) {
      // #ifdef H5
      this.tabHeight = height - 8
      // #endif
      // #ifndef H5
      this.tabHeight = height - 1
      // #endif
    },
    // 获取高度
    getRectDom(selector) {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(selector)
          .boundingClientRect((res) => {
            resolve(res.height)
          })
          .exec()
      })
    },
    onNextGuide() {
      this.$refs.homeTopRef.onOpenPlatformSwitchPopup()
    },
    // 处理认证抖音弹窗
    handleShowAuthDouPopup() {
      // 首页不需要处理认证抖音弹窗，因为认证过期弹窗会自动处理
      console.log('首页收到认证抖音弹窗事件')
    },
    // 处理认证过期弹窗
    handleShowAuthExpiredPopup(params) {
      if (this.$refs.authExpiredPopupRef) {
        this.$refs.authExpiredPopupRef.onOpen(params[0], params[1], params[2])
      }
    },
    hasPath,
    showIndexRegularPopup(data) {
      this.$refs.indexRegularPopupRef.onOpen(data)
    }
  }
}
</script>

<style scoped>
.page-index {
  transform: translateZ(0);
  will-change: transform;
}

.mescroll-body {
  contain: layout style paint;
}
</style>

<style lang="scss" scoped>
.page-index {
  min-height: 100vh;
  background: #f6f6f6;

  .content {
    position: relative;
  }
}

.bottom-login-tips {
  position: fixed;
  bottom: 34rpx;
  left: 24rpx;
  z-index: 100;
  background: #fff;
  border-radius: 26rpx;
  box-shadow: 0 0 40rpx 0 rgb(0 0 0 / 32%);

  .login-btn {
    width: 150rpx;
    height: 82rpx;
    background: #ff5628;
    border-radius: 16rpx;
  }
}

.area-button {
  position: relative;
  background: linear-gradient(to bottom, #fff, #fbfbfb);
}

::v-deep .u-tabs {
  .u-tab-bar {
    background-color: #ff7752 !important;
  }
}

.first-show-box {
  transform: translateY(-15%);

  .know-btn {
    width: 500rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    background: #ff5628;
    box-shadow: 0 5px 20px rgb(96 82 255 / 10%);
  }
}

.success-guide {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  height: 160rpx;
  background: linear-gradient(180deg, rgb(245 245 245 / 0%) 0%, rgb(249 249 249 / 95%) 69.79%);
}
</style>
