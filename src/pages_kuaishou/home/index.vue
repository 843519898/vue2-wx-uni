<template>
  <div class="page-index">
    <home-top
      ref="homeTopRef"
      show-batch-edit
      :show-logo="showLogo"
      :is-edit-status="isEditStatus"
      :top-bg-color="topBgColor"
      @onBeforeEnterSwitch="onBeforeEnterSwitch"
      @onBeforeLeaveSwitch="showSwitchPlatform = false"
      @change-edit-status="onChangeEditStatus"
      @sticky-top="offsetTop = $event"
      @closeSwitchPopup="onCloseSwitchPopup"
    ></home-top>
    <mescroll-body
      ref="mescrollRef"
      class="mescroll-body bg-[#F6F6F6] relative z-99"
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
        :style="{
          marginTop: showSwitchPlatform ? '324rpx' : '0rpx',
          transition: `margin ease-in-out ${showSwitchPlatform ? 0.15 : 0.2}s`
        }"
      >
        <home-search-label :result="result" />
        <kuaishou-zone-action :result="result" @goLogin="goLogin" />
        <view
          id="content-wrap"
          class="relative pl10 pr80 bg-f bar-tab z-99"
          :style="{ position: offsetTop ? 'sticky' : 'relative', top: offsetTop + 'px' }"
        >
          <u-tabs
            key-name="cat_name"
            :list="tabList"
            :duration="200"
            :current="current"
            line-color="#FF5628"
            inactive-color="#333333"
            :height="90"
            @change="change"
          ></u-tabs>
          <image
            :src="require('@cdn?ab86fc98d17e')"
            style="position: absolute; top: 27%; right: 24rpx; width: 36rpx; height: 36rpx"
            @click="onNavCategory"
          ></image>
          <view v-if="showDrop" class="drop-down"> </view>
        </view>

        <item-list
          id="home-item-list"
          ref="itemListRef"
          show-tag
          :custom-bar="tabCategoryHeight + offsetTop + 'px'"
          is-sticky
          :top-height="topHeight + tabCategoryHeight + offsetTop + 'px'"
          :show-edit="true"
          :is-edit-status="isEditStatus"
          :flow-list="flowList"
          :load-status="loadStatus"
          :min-height="minHeight"
          :from_index="FROMINDEX_KUAISHOU_SELECT_GOODS"
          :is_limit="pageInfo.is_limit"
          :tab-current="current"
          :select-category="selectCategory"
          :list-padding-bottom="listPaddingBottom"
          @loadMore="loadMore"
          @onClickType="onClickType"
          @getFilterGoods="getFilterGoods"
          @itemClickDetail="itemClickDetail"
          @goodsExposure="goodsExposure"
          @updateBannerData="updateBannerData"
          @tab-category="topHeight = $event"
        ></item-list>
        <div v-if="showTabarPlaceHolder" class="h-100 w-full"></div>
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
          <u-tabbar-item text="我的" :icon="myIcon"></u-tabbar-item>
        </u-tabbar>
        <bottom-batch-addition
          v-if="isEditStatus"
          ref="bottomBatchAdditionRef"
          :total="listTotal"
          :select-num="selectNum"
          :max-num="maxLimitEditNum"
          @selectAll="selectAll"
          @copyLink="copyLink"
          @addShowcase="bottomAddShowcase"
        />
        <dou-showcase-popup
          ref="douShowcasePopup"
          :add_source="SOURCE_KUAISHOU_BATCH_ADD_SHELF"
          :from_index="FROMINDEX_KUAISHOU_SELECT_GOODS"
          title="选择快手号"
        />
        <cx-five-category ref="cxFiveCategoryRef" @ok="onSelectSearch"></cx-five-category>
        <customer-service-popup ref="customerServicePopup"></customer-service-popup>
        <back-app></back-app>
        <view-top ref="VT" :scroll-top="0" :threshold="800" />
        <cx-limit-popup ref="cxLimitPopupRef" @ok="onResetData"></cx-limit-popup>
        <login-popup
          ref="loginPopupRef"
          from-page="/pages_kuaishou/home/index"
          @openKefu="openKefu"
          @success="loginSuccess"
        />
        <code-popup ref="codePopupRef"></code-popup>
        <!-- 抖音号授权过期弹窗 -->
        <auth-expired-popup ref="authExpiredPopupRef"></auth-expired-popup>
        <!-- 快手CID弹窗 -->
        <ks-cid-popup ref="ksCidPopupRef"></ks-cid-popup>
      </div>
    </mescroll-body>
  </div>
</template>

<script>
import Vue from 'vue'
import { clone, concat, findIndex, hasPath, indexOf, join, pluck, propEq } from 'ramda'
import ItemList from '@/pages_kuaishou/selectGoods/components/item-list.vue'
import ViewTop from '@/components/common/view-top'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import { showToast, solveCdnImgUrlResize } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROMINDEX_KUAISHOU_SELECT_GOODS } from '@/pages_kuaishou/const/from-index'
import lottery from '@/mixins/lottery'
import CxFiveCategory from '@/pages_kuaishou/components/cx-fiveCategory'
import { mapGetters } from 'vuex'
import BottomBatchAddition from '@/pages_kuaishou/components/batch-addition/bottom-batch-addition'
import DouShowcasePopup from '@/pages_kuaishou/components/dou-showcase-popup'
import {
  SOURCE_KUAISHOU_BATCH_ADD_SHELF,
  SOURCE_KUAISHOU_BATCH_COPY_LINK
} from '@/pages_kuaishou/const/add-source'
import CxLimitPopup from './components/cx-limit-popup/index.vue'
import HomeTop from '../../components/home/home-top.vue'
import HomeSearchLabel from '@/pages_kuaishou/home/components/home-search-label.vue'
import CodePopup from '@/components/home/code-popup.vue'
import loginPopup from '@/components/login/login-popup.vue'
import kuaishouZoneAction from './components/kuaishou-zone-action.vue'
import AuthExpiredPopup from '@/pages_kuaishou/home/components/auth-expired-popup.vue'
import { platformEnum } from '@/store/modules/platform.js'
import store from '@/store'
import {
  getGoodsPage,
  getProductTag,
  getProductCategory,
  authList,
  copyLink,
  bindKsCid
} from '@/services/module/kuaishou'
import { gls, sls } from '@/utils/storage'

import { MAX_LIMIT_EDIT_NUM } from '@/pages_kuaishou/const/enum'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import ksCidPopup from './components/ks-cid-popup.vue'
import { isRelease } from '@/utils/env'
import { statusbarShow } from '@/utils/js-bridge'

const KS_CID_LAUNCH = 10083

export default {
  components: {
    CxLimitPopup,
    DouShowcasePopup,
    BottomBatchAddition,
    CxFiveCategory,
    CustomerServicePopup,
    ItemList,
    ViewTop,
    HomeTop,
    HomeSearchLabel,
    loginPopup,
    CodePopup,
    kuaishouZoneAction,
    AuthExpiredPopup,
    MescrollBody,
    ksCidPopup
  },
  mixins: [MescrollMixin, lottery, globalGestureMixin],
  provide: function () {
    return {
      getBannerData: () => this.bannerList,
      getSelectGoodsData: () => this.selectGoodsList,
      selectChange: this.selectChange,
      isEditStatus: true
    }
  },
  data() {
    return {
      FROMINDEX_KUAISHOU_SELECT_GOODS,
      SOURCE_KUAISHOU_BATCH_ADD_SHELF,
      tabList: [{ id: '', cat_name: '全部', sub_categories: [] }],
      fiveCategorylist: [],
      current: 0,
      showDrop: false,
      imageList: [],
      loadingAd: false,
      loadingAd2: false,
      //滑块的高度(单位px)
      // swiperHeight: 0,
      //当前索引
      currentIndex: 0,
      flowList: [],
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1,
        is_limit: 0
      },
      loadStatus: 'loadmore',
      brandLoading: false,
      sort_column: 'base_score', //初始值综合
      order_by: 'desc',
      selectCategory: [],
      minHeight: '0rpx',
      filterParamsObj: {},
      bannerList: [],
      selectGoodsList: [],
      isEditStatus: false,
      maxLimitEditNum: MAX_LIMIT_EDIT_NUM,
      showSwitchPlatform: false,
      topBgColor: `linear-gradient(90deg, #FFB585 0%, #FFE3CF 100%)`, // 顶部切换平台占位背景色跟随轮播图变化
      result: [],
      offsetTop: 0,
      tabCategoryHeight: 0,
      topHeight: 0,
      tabbarValue: 0,
      listPaddingBottom: '54px',
      showLogo: true,
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    listTotal() {
      if (this.flowList.length === 0) {
        return 0
      } else {
        const total = this.flowList?.length ?? 0
        if (total >= this.maxLimitEditNum) {
          return this.maxLimitEditNum
        } else {
          return total
        }
      }
    },
    selectNum() {
      let count = 0
      if (this.flowList.length === 0) {
        return 0
      } else {
        this.flowList.forEach((item) => {
          if (item.is_select) count++
        })
      }
      return count
    },
    homeIcon() {
      if (this.tabbarValue === 0) {
        return require('@cdn?067deb005057')
      }
      return require('@cdn?27fce5c21c04')
    },
    myIcon() {
      if (this.tabbarValue === 1) {
        return require('@cdn?93962ce6217b')
      }
      return require('@cdn?5ecd8e86e405')
    },
    showTabarPlaceHolder() {
      return (this.loadStatus === 'nomore' && this.flowList.length === 0) || this.token
    }
  },
  async onLoad(option) {
    store.commit('platform/setCurrentPlatform', platformEnum.KUAISHOU)
    console.log(store.state.platform.currentPlatform, 'currentPlatform')
    if (option?.fromToPage) {
      uni.navigateTo({
        url: option?.fromToPage
      })
      return
    }
    // 这是中转页情况调整
    //监听从二级分类页面传来的消息
    uni.$on('handleQueryBySubCategory', (p) => {
      const index = this.tabList |> findIndex(propEq('cat_name', p.c1.id))
      this.second_category = p?.c2?.id ?? ''
      this.change({ index }, true)
    })
    this.getSelectList()
    this.getType5(option.label)
    this.getType1()
    if (!option.label) {
      this.getGoods()
    }

    if (this.token) {
      await this.getkuaishouList(true)
      if (this.expiredAuthorList.length > 0) {
        this.$refs.authExpiredPopupRef.onOpen(this.expiredAuthorList)
      }
    }

    if (option?.callback) {
      sls('KS_CID_INFO', {
        callback: option.callback,
        channel_id: option.channel_id,
        is_bind: false
      })
    }

    uni.$on('onSuccessLoginEvent', () => {
      this.initPage()
      this.getGoods()
      this.pageInfo.is_limit = 0
      this.ksCidPopupOpen()
    })

    this.$nextTick(() => {
      this.ksCidPopupOpen()
      this.getDomHeight('#content-wrap', 'tabCategoryHeight')
    })
  },
  onReady() {
    if (Vue.prototype.isInAndroidWebView) {
      setTimeout(() => {
        statusbarShow(false)
      }, 1000)
    }
  },
  onShow() {
    if (Vue.prototype.isInAndroidWebView) {
      setTimeout(() => {
        statusbarShow(false)
      }, 1000)
    }
    store.commit('platform/setCurrentPlatform', platformEnum.KUAISHOU)
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.backSuccessInfo) {
      this.$nextTick(() => {
        this.change({ index: 0 })
        prePage.data.backSuccessInfo = false
      })
    }
  },
  onUnload() {
    uni.$off('handleQueryBySubCategory')
    uni.$off('onSuccessLoginEvent')
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  onHide() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    if (this.pageInfo.is_limit === 1) return
    this.getGoods()
  },
  onPageScroll(e) {
    this.$refs.VT.topData(e.scrollTop)
    this.$refs.homeTopRef?.onScroll(e)
    // this.$refs.itemListRef.onItemScroll()
  },
  methods: {
    onBeforeEnterSwitch() {
      this.mescroll.optDown.use = false
      this.$nextTick(() => {
        this.showSwitchPlatform = true
      })
    },
    onCloseSwitchPopup() {
      this.mescroll.optDown.use = true
      this.showLogo = true
    },
    async ksCidPopupOpen() {
      try {
        const onLoadOption = gls('KS_CID_INFO')
        // 快手CID活动进入线索追踪
        if (onLoadOption?.callback && +onLoadOption?.channel_id === KS_CID_LAUNCH && !onLoadOption?.is_bind) {
          if (this.token) {
            // 先显示弹窗，再绑定CID
            await this.$nextTick()
            this.$refs.ksCidPopupRef.onOpen()
            await bindKsCid({ cid: onLoadOption?.callback })
            // 绑定成功后更新状态
            sls('KS_CID_INFO', {
              callback: onLoadOption.callback,
              channel_id: onLoadOption.channel_id,
              is_bind: true
            })
          } else {
            this.goLogin()
          }
        }
      } catch (error) {
        console.log('🚀 ~ ksCidPopupOpen ~ error:', error)
      }
    },
    loginSuccess() {
      this.getkuaishouList()
      this.ksCidPopupOpen()
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.$refs.homeTopRef.onSwitchPlatform(true)
      }
    },
    async downCallback() {
      this.initPage()
      await this.getGoods()
      uni.showToast({
        title: `小蝉同学为你更新推荐商品`,
        icon: 'none',
        duration: 3000
      })
      this.mescroll.endSuccess()
    },
    getDomHeight(selector, key) {
      const query = uni.createSelectorQuery()
      query
        .select(selector)
        .boundingClientRect((res) => {
          if (res) {
            this[key] = res.height
          }
        })
        .exec()
    },
    // 获取快手号列表
    async getkuaishouList() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await authList()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }

        // 过滤出已过期的
        this.expiredAuthorList = data.list
          .map((item) => {
            return {
              ...item,
              ...item.info
            }
          })
          .filter((item) => item.type != 2)
      } catch (e) {
        console.log(e)
      }
    },
    bottomAddShowcase() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const flowlist_urls_product_id = this.flowList.filter((item) => {
        return item.is_select
      })
      this.$refs.douShowcasePopup.onOpen(flowlist_urls_product_id)
    },
    async copyLink() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const productList = this.flowList
        .filter((item) => {
          return item.is_select
        })
        .map((item) => {
          return {
            product_id: item.product_id,
            pre_activity_id: item.pre_activity_id,
            activity_id: item.activity_id,
            product_url: item.detail_url || ''
          }
        })
      const params = {
        transfer: {
          add_source: SOURCE_KUAISHOU_BATCH_COPY_LINK,
          from_index: FROMINDEX_KUAISHOU_SELECT_GOODS,
          channel_id: ''
        },
        product: productList
      }
      const {
        data: { data, errCode, errMsg }
      } = await copyLink(params)
      if (errCode == 0) {
        const fail_list = data?.list.filter((i) => i.product_url === '') ?? []
        const succ_list = data?.list.filter((i) => i.product_url) ?? []
        if (fail_list.length > 0 && succ_list.length == 0) {
          showToast(`${fail_list.length}款商品复制链接失败`)
          return
        }
        const copyList = succ_list |> pluck('product_url')
        let copyStr = ''
        for (let i = 0; i < copyList.length; i++) {
          const item = copyList[i]
          copyStr += item + (i != copyList.length - 1 ? ',' : '')
        }
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(copyStr),
          envVersion: require('@/../get-version-env')()
        })
      } else {
        showToast(errMsg)
      }
    },
    async selectAll(v) {
      let maxItem = null
      let maxIndex = 0
      this.flowList.forEach((item, index) => {
        if (this.selectNum === this.maxLimitEditNum - 1) {
          maxItem = item
          maxIndex = index
        }
        if (this.selectNum < this.maxLimitEditNum || !v) item.is_select = v
      })
      if (maxItem && v) {
        const scrollDomTop = await this.getDomTop(this.$refs['itemListRef'], '.item-list')
        const maxDomTop = await this.getDomTop(
          this.$refs.itemListRef.$refs[`homeGoodsListRef${maxIndex}`][0],
          `#list-item-id-${maxIndex}`
        )
        uni.pageScrollTo({
          scrollTop: maxDomTop - scrollDomTop,
          duration: 300
        })
        showToast(`每次限选${this.maxLimitEditNum}个商品，已补充排名前列的商品`)
      }
    },
    selectChange(item) {
      const product_id = item.product_id
      const v = item.is_select
      if (this.selectNum >= this.maxLimitEditNum && !v) {
        uni.showToast({
          title: `每次最多可选${this.maxLimitEditNum}个商品！已超出限制`,
          icon: 'none'
        })
        return
      }
      if (this.flowList?.length ?? 0 > 0) {
        const flowItem = this.flowList.find((item) => {
          return item.product_id == product_id
        })
        if (flowItem) flowItem.is_select = !flowItem.is_select
      }
    },
    onChangeEditStatus(status) {
      this.isEditStatus = status

      if (!status) {
        this.flowList.forEach((item) => {
          item.is_select = false
        })
      }
    },
    async getDomTop(whichIn, select) {
      return new Promise((resolve) => {
        uni
          .createSelectorQuery()
          .in(whichIn)
          .select(select)
          .boundingClientRect(function (rect) {
            if (rect) {
              resolve(rect.top)
            } else {
              resolve(null)
            }
          })
          .exec()
      })
    },
    // 获取快捷筛选列表
    async getSelectList() {
      try {
        const {
          data: { data, errCode }
        } = await getProductTag()

        this.selectGoodsList = data ?? []
      } catch (e) {
        console.log(e)
      }
    },
    itemClickDetail({ product_id, activity_id, biz_tag_arr = [], indexInList = '', tag_list = [] }) {},
    // 获取类目数据
    async getType5(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getProductCategory({
          deep: 4
        })
        this.fiveCategorylist = data
      } catch (e) {
        console.log(e)
      }
    },
    async getType1(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getProductCategory({
          deep: 0
        })
        this.tabList = data |> concat(this.tabList)
      } catch (e) {
        console.log(e)
      }
    },
    // 筛选获取商品
    getFilterGoods(obj) {
      this.filterParamsObj = obj || {}
      this.initPage()
      this.getGoods()
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    // 获取商品全部信息
    async getGoods() {
      this.loadStatus = 'loading'
      try {
        const categoryFatherId = `${this.selectCategory[0]?.categoryFatherId?.join('-') ?? ''}${
          this.selectCategory[0]?.categoryFatherId?.join('-') ? '-' : ''
        }${(this.selectCategory |> pluck('id') |> join('、')) ?? ''}`
        const categoryFatherName = `${this.selectCategory[0]?.categoryFather?.join('-') ?? ''}${
          this.selectCategory[0]?.categoryFather?.join('-') ? '-' : ''
        }${(this.selectCategory |> pluck('cat_name') |> join('、')) ?? ''}`
        const page = {
          sort_column: this.sort_column,
          order_by: this.order_by,
          page: this.pageInfo.page,
          size: 10,
          search_str: '',
          ...this.filterParamsObj,
          category_id: categoryFatherId,
          category_name: categoryFatherName
        }
        const {
          data: { data, errCode, errMsg }
        } = await getGoodsPage(page)
        if (data === null) {
          this.loadStatus = 'nomore'
          return
        }
        if (errCode === 42001) {
          this.pageInfo.total_page = 0
          this.$refs.cxLimitPopupRef?.onOpen()
          return
        }
        data.list?.forEach((item, index) => {
          item.indexInList = (data.page_info.page - 1) * data.page_info.size + index
          item.is_select = false
          item.is_demo = data?.is_demo ?? 0
          this.flowList.push(item)
        })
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
    getRect(selector, that) {
      return new Promise((resolve) => {
        let view = uni.createSelectorQuery().in(that).select(selector)
        view
          .fields(
            {
              size: true,
              rect: true,
              scrollOffset: true
            },
            (res) => {
              resolve(res)
            }
          )
          .exec()
      })
    },
    //点击条件搜索
    onClickType(item, sortIndex) {
      console.log(item, sortIndex, this.current, 'item, sortIndex')
      if (this.current === 0) {
        this.$nextTick(() => {
          this.getRect('#home-item-list', this).then((res) => {
            this.minHeight = '1100rpx'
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
        })
      } else {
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
      }
    },
    loadMore() {
      if (this.token) {
        this.getGoods()
      }
    },
    initPage() {
      this.flowList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
    },
    //点击跳转三级类目页面
    onNavCategory() {
      this.$refs.cxFiveCategoryRef.onOpen(this.fiveCategorylist, this.selectCategory)
      // this.$refs.selectCategoryPopup.onOpen(this.fiveCategorylist, this.selectedCategory)
      // cmmRoutes.nav2_category(this.selectedCategory, this.second_category, JSON.stringify(this.tabList))
    },
    // 打开tabs菜单选项
    openDropDown() {
      if (this.showDrop) {
        this.showDrop = false
        return
      }
      this.showDrop = true
      this.$nextTick(() => {
        this.$refs.uDropdown.open(0)
      })
    },
    onClickDropItem(index) {
      this.change(index)
      this.$refs.uDropdown.close()
    },
    onCloseDrop() {
      this.$nextTick(() => {
        this.showDrop = false
      })
    },
    onClickLogin() {
      if (!this.token) {
        cmmRoutes.nav2_login()
      }
    },
    // tabs通知swiper切换
    change(item, isFromCategory = false) {
      try {
        const { index } = item
        this.minHeight = '0rpx'
        if (index == 0) {
          this.selectCategory = []
        } else {
          if (!isFromCategory) {
            this.selectCategory = [this.tabList[index]]
          }
        }
        // 初始化排序参数
        // this.sort_column = 'base_score'
        // this.order_by = 'desc'
        this.current = index
        this.initPage()
        this.getGoods()
        uni.pageScrollTo({
          scrollTop: 0,
          duration: 100
        })
      } catch (e) {
        console.log(e)
      }
    },
    onTalent() {
      this.$refs.customerServicePopup.onOpen({
        title: '与蝉选合作，获取专属高佣',
        img: 'https://cdn-static.chanke.com/uploads/scrm/image20220507174208621302.png',
        desc: '扫码添加微信'
      })
    },
    onOkCategory(category = []) {
      this.selectedCategory = category
      if (category[0]?.id) {
        this.tabList.forEach((item, index) => {
          if (item.cat_name === category[0].name) {
            this.current = index
          }
        })
        this.change(
          {
            index: this.current
          },
          true
        )
      } else {
        this.change({
          index: 0
        })
      }
    },
    onSelectSearch(category) {
      this.selectCategory = clone(category)
      if (this.selectCategory.length === 0) {
        this.change({ index: 0 })
        return
      }
      const lth = category[0]?.categoryFatherId?.length || 0
      const index =
        this.tabList |> pluck('id') |> indexOf(lth !== 0 ? category[0]?.categoryFatherId[0] : category[0]?.id)
      this.change({ index }, true)
    },
    onMoreColumn() {
      cmmRoutes.nav2_column_list()
    },
    onLogin() {
      cmmRoutes.nav2_login()
    },
    onColumn(banner, from_index) {
      cmmRoutes.nav2_column(banner.id, from_index)
    },
    onQuery() {
      cmmRoutes.nav2_query(0, '', '', platformEnum.KUAISHOU)
    },
    goActivityPage() {
      cmmRoutes.nav2_goods()
    },
    goodsExposure({ item, index }) {},
    updateBannerData(obj) {
      this.selectGoodsList.forEach((item) => {
        item.isSelected = false
      })
      for (const key in obj) {
        this.selectGoodsList.forEach((item) => {
          if (item.keyName === key && item.value === obj[key]) {
            item.isSelected = true
          }
        })
      }
    },
    onResetData() {
      this.initPage()
      this.getGoods()
    },
    hasPath,
    solveCdnImgUrlResize,
    goLogin() {
      this.$refs.loginPopupRef.onOpen()
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    onTabbarChange(value) {
      this.tabbarValue = value
      // 跳转个人中心
      if (value === 1) {
        uni.reLaunch({
          url: '/pages_kuaishou/mine/index'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page-index {
  min-height: 100vh;
  background: #f6f6f6;

  .drop-down {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
  }

  .drop-down-item {
    height: 60rpx;
    background: #fff;
    border: 1rpx solid #d1d1d1;
    border-radius: 4rpx;
  }

  .drop-active {
    color: #ff7752;
    background: #ffefe8;
    border: 1rpx solid #ff7752;
  }
}

.bar {
  width: 340rpx;
  padding: 10rpx 0;
  font-size: 28rpx;
  color: #fff;
  background: rgb(255 255 255 / 30%);
  border-radius: 32rpx;
}

.bar-button {
  width: 150rpx;
  padding: 10rpx 0;
  font-size: 28rpx;
  color: #ff7752;
  background: #fff;
  border-radius: 32rpx;
}

.bar-tab {
  //position: fixed;
  //z-index: 100;
}

.content {
  /* 定义变量 */
  /* stylelint-disable-next-line */
  --customBar: '12px';
  //min-height: 80vh;
  //min-height: calc(100vh - 300rpx);
  //height: calc(100vh - var(--customBar));
  background: #f5f5f5;
  border-radius: 24rpx 24rpx 0 0;
  //padding: 26rpx
  .nav-card {
    position: relative;
    width: 343rpx;
    height: 140rpx;
    background: linear-gradient(315deg, #fe5622 0%, #ff8a66 100%) !important;

    &:first-child {
      margin-right: 24rpx;
    }

    .nav-card-title {
      position: absolute;
      top: 35rpx;
      left: 33rpx;
      width: 104rpx;
      height: 34rpx;
    }

    .nav-card-searchTips {
      position: absolute;
      top: 84rpx;
      left: 32rpx;
      width: 88rpx;
      height: 30rpx;
      font-family: PingFangSC-Regular, 'PingFang SC';
      font-size: 22rpx;
      font-weight: 400;
      line-height: 30rpx;
      color: #fff;
    }

    .nav-card-arrow {
      position: absolute;
      top: 92rpx;
      left: 128rpx;
      width: 8rpx;
      height: 14rpx;
    }

    .nav-card-cartoon {
      position: absolute;
      top: 0;
      left: 153rpx;
      width: 190rpx;
      height: 140rpx;
    }
  }
  //padding: 26rpx;
  .first-card {
    width: 100%;
    overflow: hidden;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

    .card-title {
      height: 100rpx;
      background: url('~@cdn?9cad33bb926f') no-repeat;
      background-size: 100% auto;
    }
  }

  .swiper-banner {
    display: grid;
    grid-template-columns: repeat(2, 1fr);

    .column {
      height: 80rpx;
    }

    .column0 {
      background: url('~@cdn?fa8773d2b699');
      background-size: 100% auto;
    }

    .column1 {
      background: url('~@cdn?ead2c7c53814');
      background-size: 100% auto;
    }

    .column2 {
      background: url('~@cdn?2c13683907b8');
      background-size: 100% auto;
    }

    .column3 {
      background: url('~@cdn?d3c8c0b15c71');
      background-size: 100% auto;
    }
  }

  .box {
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
    flex: 1;
  }
}

::v-deep .u-tabs {
  .u-tab-bar {
    background-color: #ff7752 !important;
  }
}

::v-deep .u-navbar__content__left--hover {
  opacity: 1 !important;
}

::v-deep .u-dropdown {
  .u-dropdown__menu {
    display: none;
  }
}

.swiper1 {
  width: 100%;
  height: 334rpx;

  .swiper-item {
    & > .swiper-item-3n {
      margin-right: 8px;

      &:nth-child(3n + 1) {
        margin-left: 8px;
      }
    }
  }
}

.swiper2 {
  width: 100%;
  height: 234rpx;

  .swiper-item {
    & > .swiper-item-2n {
      margin-right: 8px;

      &:nth-child(2n + 1) {
        margin-left: 8px;
      }
    }
  }
}

.activity-goods {
  position: fixed;
  right: 19rpx;
  bottom: 20rpx;
  z-index: 100000;
}
</style>
