<template>
  <div class="page-index">
    <mescroll-body
      sticky
      :up="{ use: false, toTop: { src: '' } }"
      :down="{
        auto: false,
        offset: 60
      }"
      opt-down-bg-color="linear-gradient(90deg, #C9F0E1 0%, #C0D1FA 100%)"
      @enterSecondFloor="enterSecondFloor"
      @down="onDownScroll"
      @init="mescrollInit"
    >
      <u-navbar title="选品库" :title-style="{ fontWeight: 'bold' }" :safe-area-inset-top="true">
        <div slot="left" class="u-nav-slot flex items-center w-300! outline-none">
          <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
          <u-line direction="column" color="#E5E6EB" :hairline="false" length="16" margin="0 0rpx 0 0rpx"></u-line>
          <platform-switch
            ref="platformSwitchRef"
            :platform-pages="SELECT_GOODS_PAGE_URL"
            location="选品库"
            @onBeforeEnterSwitch="onBeforeEnterSwitch"
            @onBeforeLeaveSwitch="showSwitchPlatform = false"
            @closeSwitchPopup="mescroll.optDown.use = true"
          ></platform-switch>
        </div>
      </u-navbar>
      <div
        :style="{
          paddingTop: showSwitchPlatform ? 0 : topHeight,
          marginTop: showSwitchPlatform ? '440rpx' : '0rpx',
          transition: `all ease-in-out 0.2s`
        }"
      >
        <view class="flex items-center justify-between pl24 pr24 bg-f">
          <u-search
            :show-action="false"
            :height="40"
            placeholder="搜索您想要的商品"
            style="width: 100%"
            disabled
            @click="onQuery"
            @custom="onQuery"
          ></u-search>
          <div class="ml-16 w-96">
            <div v-if="!isEditStatus" class="flex items-center" @click="goEdit">
              <img class="w-28 h-28 mr-8" src="@cdn?e38ac209a370" alt="" />
              <div class="text-24 c-#4E5969">批量</div>
            </div>
            <div v-else @click="quitEdit">
              <div class="c-primary text-24">退出批量</div>
            </div>
          </div>
        </view>
        <view id="content-wrap" class="relative pl10 pr80 bg-f bar-tab">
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
          id="item-list"
          ref="itemListRef"
          show-tag
          :top-height="topHeight"
          :show-edit="true"
          :is-edit-status="isEditStatus"
          :flow-list="flowList"
          :load-status="loadStatus"
          custom-bar="190rpx"
          :min-height="minHeight"
          :from_index="FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY"
          should-report
          :is_limit="pageInfo.is_limit"
          :tab-current="current"
          :select-category="selectCategory"
          @loadMore="loadMore"
          @onClickType="onClickType"
          @getFilterGoods="getFilterGoods"
          @itemClickDetail="itemClickDetail"
          @goodsExposure="goodsExposure"
          @updateBannerData="updateBannerData"
        ></item-list>
        <div v-if="isEditStatus" class="h-300 w-full"></div>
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
        <dou-showcase-popup ref="douShowcasePopup" :add_source="SOURCE_SELECTION_BATCH_ADD" title="选择抖音号" />
        <cx-five-category ref="cxFiveCategoryRef" @ok="onSelectSearch"></cx-five-category>
        <customer-service-popup ref="customerServicePopup"></customer-service-popup>
        <back-app></back-app>
        <view-top ref="VT" :scroll-top="0" :threshold="800" />
        <cx-limit-popup ref="cxLimitPopupRef" @ok="onResetData"></cx-limit-popup>
      </div>
    </mescroll-body>
  </div>
</template>

<script>
import Vue from 'vue'
import {
  clone,
  concat,
  filter,
  findIndex,
  hasPath,
  indexOf,
  join,
  map,
  pluck,
  propEq,
  splitEvery,
  tail,
  take
} from 'ramda'
import ItemList from './components/item-list'
import ViewTop from '@/components/common/view-top'
import { bannerPage, getGoodsPage } from '@/services/module/column'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import { getRect, showToast, solveCdnImgUrlResize } from '@/utils/tools'
import { getHomeBrands } from '@/services/module/brand'
import { cmmRoutes } from '@/routes'
import {
  FROMINDEX_MINIPROGRAM_HOME_BANNER,
  FROMINDEX_MINIPROGRAM_HOME_BRAND,
  FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
  FROMINDEX_MINIPROGRAM_HOME_HOT_TOPIC,
  FROMINDEX_MINIPROGRAM_HOME_WHAT_TO_BUY
} from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import lottery from '@/mixins/lottery'
import { getFiveCategoryList, getHotBannerList, getSelectGoodsList } from '@/services/module/column'
import CxFiveCategory from '../components/cx-fiveCategory'
import { mapGetters } from 'vuex'
import BottomBatchAddition from '../components/batch-addition/bottom-batch-addition.vue'
import DouShowcasePopup from '@/components/common/dou-showcase-popup.vue'
import { myCache } from '@/utils/storage'
import { getBatchCommonUc } from '@/services/module/product'
import { SOURCE_SELECTION_BATCH_ADD, SOURCE_SELECTION_BATCH_COPY } from '@/utils/const/add-source'
import CxLimitPopup from '../components/cx-limit-popup/index.vue'
import PlatformSwitch from '@/components/platform-switch'
import { SELECT_GOODS_PAGE_URL } from '@/store/modules/platform'

const navCardCommissionTitleImg = require('@cdn?7f14c6164a7e')
const navCardCommissionCartoonImg = require('@cdn?e5ea75a39dbc')
const navCardShareTitleImg = require('@cdn?935515d1a95c')
const navCardShareCartoonImg = require('@cdn?e23854872ab0')
import globalGestureMixin from '@/mixins/globalGestureMixin'
import routeMixin from '@/mixins/route'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import { isRelease } from '@/utils/env'

export default {
  components: {
    CxLimitPopup,
    DouShowcasePopup,
    BottomBatchAddition,
    CxFiveCategory,
    CustomerServicePopup,
    ItemList,
    ViewTop,
    PlatformSwitch,
    MescrollBody
  },
  mixins: [lottery, globalGestureMixin, routeMixin, MescrollMixin],
  provide: function () {
    return {
      getBannerData: () => this.bannerList,
      getSelectGoodsData: () => this.selectGoodsList,
      selectChange: this.selectChange,
      isEditStatus: true,
      goEdit: () => {
        this.goEdit()
      },
      showEdit: false
    }
  },
  data() {
    return {
      FROMINDEX_MINIPROGRAM_HOME_BRAND,
      FROMINDEX_MINIPROGRAM_HOME_WHAT_TO_BUY,
      FROMINDEX_MINIPROGRAM_HOME_HOT_TOPIC,
      FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
      FROMINDEX_MINIPROGRAM_HOME_BANNER,
      SOURCE_SELECTION_BATCH_ADD,
      tabList: [{ id: '', cat_name: '全部', sub_categories: [] }],
      fiveCategorylist: [],
      current: 0,
      showDrop: false,
      imageList: [],
      ad1List: [],
      ad2List: [],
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
      brands: [],
      filterParamsObj: {},
      navCardList: [
        {
          id: 'commission',
          titleImg: navCardCommissionTitleImg,
          tipsText: '点击查询',
          cartoonImg: navCardCommissionCartoonImg
        },
        {
          id: 'share',
          titleImg: navCardShareTitleImg,
          tipsText: '点击参与',
          cartoonImg: navCardShareCartoonImg
        }
      ],
      bannerList: [],
      selectGoodsList: [],
      isEditStatus: false,
      maxLimitEditNum: 100,
      showSwitchPlatform: false,
      SELECT_GOODS_PAGE_URL,
      topHeight: do {
        //#ifdef MP-WEIXIN
        44 + Vue.prototype.statusBar - 1 + 'px'
        //#endif
        //#ifdef H5
        44 + 'px'
        //#endif
      },
      shareData: {
        title: '100万+达人都在用的选品服务平台',
        imageUrl: require('@cdn?306b4175c920'),
        path: 'pagesC/selectGoods/index'
      },
      isRequestingGoods: false,
      requestDebounceTimer: null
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
    }
  },
  watch: {},
  onLoad(option) {
    //监听从二级分类页面传来的消息
    uni.$on('handleQueryBySubCategory', (p) => {
      const index = this.tabList |> findIndex(propEq('cat_name', p.c1.id))
      this.second_category = p?.c2?.id ?? ''
      this.change({ index }, true)
    })
    this.getBannerList()
    this.getSelectList()
    this.getType5(option.label)
    this.getType1()
    this.getBanner()
    this.getBrand()
    if (!option.label) {
      this.getGoods()
    }
  },
  onShow() {
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.backSuccessInfo) {
      this.$nextTick(() => {
        this.change({ index: 0 })
        prePage.data.backSuccessInfo = false
      })
    }
    trackEvent('底部导航', '点击', '首页')
    reportWxEvent('home_view')
  },
  onUnload() {
    uni.$off('handleQueryBySubCategory')
    // 清理定时器
    if (this.requestDebounceTimer) {
      clearTimeout(this.requestDebounceTimer)
      this.requestDebounceTimer = null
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
    // this.$refs.itemListRef.onItemScroll()
  },
  onShareAppMessage(res) {
    const tempList = [
      { title: '实时爆品榜 - 蝉选，达人选品服务平台', img: require('@cdn?d9af36017cbb') },
      { title: '一键锁定最适合视频带货的商品', img: require('@cdn?354abcc6323a') },
      { title: '一键锁定最适合图文带货的商品', img: require('@cdn?23873d608704') },
      { title: '一键锁定最适合直播带货的商品', img: require('@cdn?80010082deec') }
    ]
    const title = tempList[this.currentTabs].title
    return {
      title,
      imageUrl: tempList[this.currentTabs].img,
      path: `pagesC/hotCake/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  methods: {
    onBeforeEnterSwitch() {
      this.showSwitchPlatform = true
      this.mescroll.optDown.use = false
    },
    onDownScroll() {
      this.initPage()
      this.getBrand()
      this.getGoods()
      this.mescroll.endSuccess()
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.mescroll.endSuccess()
        setTimeout(() => {
          this.mescroll.optDown.use = false
          this.$refs.platformSwitchRef.onSelectPlatform(false, true)
        }, 100)
      }
    },
    bottomAddShowcase() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const flowlist_urls_product_id = this.flowList
        .filter((item) => {
          return item.is_select
        })
        .map((item) => {
          return {
            product_id: item.product_id
          }
        })
      this.$refs.douShowcasePopup.onOpen(flowlist_urls_product_id)
    },
    async copyLink() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const urls =
        this.flowList.filter((item) => {
          return item.is_select && item.detail_url
        }) |> pluck('detail_url')
      const obj = {
        product_urls: urls,
        add_source: SOURCE_SELECTION_BATCH_COPY,
        // from_index: SELECTION_FORM_INDEX + '',
        user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
      }
      const {
        data: { data, errCode, errMsg }
      } = await getBatchCommonUc(obj)
      if (errCode == 0) {
        const fail_list = data?.fail_list ?? []
        const succ_list = data?.succ_list ?? []
        if (fail_list.length > 0 && succ_list.length == 0) {
          showToast(`${fail_list.length}款商品复制链接失败`)
          return
        }
        const copyList = succ_list |> pluck('new_url')
        let copyStr = ''
        for (let i = 0; i < copyList.length; i++) {
          const item = copyList[i]
          copyStr += item + (i != copyList.length - 1 ? ',' : '')
        }
        // if (fail_list.length > 0) {
        //   showToast(`部分商品仅供蝉选切片达人添加,其余${succ_list.length}款商品复制链接成功`)
        // } else {
        //   showToast('商品链接复制成功')
        // }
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
    goEdit() {
      this.isEditStatus = true
    },
    quitEdit() {
      this.isEditStatus = false
      this.flowList.forEach((item) => {
        item.is_select = false
      })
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
    // 获取专题列表
    async getBannerList() {
      try {
        const {
          data: { data, errCode }
        } = await getHotBannerList()
        this.bannerList = data?.list ?? []
      } catch (e) {
        console.log(e)
      }
    },
    // 获取快捷筛选列表
    async getSelectList() {
      try {
        const {
          data: { data, errCode }
        } = await getSelectGoodsList()
        this.selectGoodsList = data.list ?? []
      } catch (e) {
        console.log(e)
      }
    },
    itemClickDetail({ product_id, activity_id, biz_tag_arr = [], indexInList = '', tag_list = [] }) {
      trackEvent(
        'Library',
        'Click',
        'GoodsDetail',
        JSON.stringify({
          product_id,
          activity_id,
          dimension_id: (biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
          index: indexInList,
          product_label: tag_list ?? [] |> pluck('name')
        })
      )
    },
    // 获取类目数据
    async getType5(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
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
        } = await getFiveCategoryList({
          deep: 0
        })
        this.tabList = data |> concat(this.tabList)
      } catch (e) {
        console.log(e)
      }
    },
    // 获取专题信息
    async getBanner() {
      this.loadingAd2 = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await bannerPage({
          page: 1,
          size: 5
        })
        console.log('bannerpage', data)
        this.ad1List = data.list |> take(1)
        this.ad1List.map((item) => {
          item.product_list = splitEvery(3, item.product_list)
          item.list = item.product_list |> take(2)
          return item
        })
        this.ad2List = tail(data.list) |> take(4)
        this.ad2List.map((item) => {
          item.product_list = item.product_list |> take(2)
          return item
        })
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingAd2 = false
      }
    },
    // 获取品牌列表
    async getBrand() {
      this.brandLoading = true
      const {
        data: {
          data: { brands }
        }
      } = await getHomeBrands()
      this.brands =
        brands
        |> map((item) => {
          item.product_list = take(5)(item.product_list)
          return item
        })
        |> filter((n) => n.product_list.length > 0)
      this.brandLoading = false
    },
    // 筛选获取商品
    getFilterGoods(obj) {
      this.filterParamsObj = obj || {}
      console.log(this.filterParamsObj, 'this.filterParamsObjthis.filterParamsObj')
      this.initPage()
      this.debouncedGetGoods()
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    debouncedGetGoods(delay = 300) {
      if (this.requestDebounceTimer) {
        clearTimeout(this.requestDebounceTimer)
      }
      this.requestDebounceTimer = setTimeout(() => {
        this.getGoods()
      }, delay)
    },
    // 获取商品全部信息
    async getGoods() {
      this.loadStatus = 'loading'

      if (this.isRequestingGoods) {
        return
      }
      this.isRequestingGoods = true

      try {
        const categoryConfig = this.selectCategory[0]
        const categoryFatherIdParts = categoryConfig?.categoryFatherId
        const categoryFatherParts = categoryConfig?.categoryFather

        const categoryFatherId = this.buildCategoryString(categoryFatherIdParts, this.selectCategory, 'id')
        const categoryFatherName = this.buildCategoryString(categoryFatherParts, this.selectCategory, 'cat_name')

        const requestParams = {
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
        } = await getGoodsPage(requestParams)

        if (errCode === 42001) {
          this.pageInfo.total_page = 0
          this.$refs.cxLimitPopupRef?.onOpen()
          return
        }

        if (data?.list?.length) {
          const processedList = this.processGoodsList(data.list, data.page_info)
          this.flowList = this.flowList.concat(processedList)
        }

        this.pageInfo = data.page_info
      } catch (e) {
        console.error('getGoods error:', e)
      } finally {
        this.isRequestingGoods = false
        this.updateLoadStatus()
      }
    },

    buildCategoryString(fatherParts, selectCategory, key) {
      const fatherStr = fatherParts?.join('-') ?? ''
      const separator = fatherStr ? '-' : ''
      const selectStr = (selectCategory |> pluck(key) |> join('、')) ?? ''
      return `${fatherStr}${separator}${selectStr}`
    },

    processGoodsList(list, pageInfo) {
      const baseIndex = (pageInfo.page - 1) * pageInfo.size
      return list.map((item, index) => ({
        ...item,
        indexInList: baseIndex + index,
        is_select: false,
        is_demo: pageInfo?.is_demo ?? 0
      }))
    },

    // 优化：抽取状态更新逻辑
    updateLoadStatus() {
      if (this.pageInfo.page >= this.pageInfo.total_page) {
        this.loadStatus = 'nomore'
      } else {
        this.loadStatus = 'loadmore'
      }
      this.pageInfo.page++
    },
    //点击条件搜索
    onClickType(item, sortIndex) {
      if (this.current === 0) {
        this.getRect('#item-list', this).then((res) => {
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
      // 清理之前的请求状态和定时器
      this.isRequestingGoods = false
      if (this.requestDebounceTimer) {
        clearTimeout(this.requestDebounceTimer)
        this.requestDebounceTimer = null
      }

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
        this.sort_column = 'base_score'
        this.order_by = 'desc'
        this.current = index
        this.initPage()
        this.getGoods()
        uni.pageScrollTo({
          scrollTop: 0,
          duration: 100
        })
        // trackEvent('首页-分类', '点击', this.selectedCategory[0]?.name ?? '')
      } catch (e) {
        console.log(e)
      }
    },
    onTalent() {
      trackEvent('首页', '点击', '我是达人')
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
      trackEvent('首页-什么值得卖', '点击', '更多')
      cmmRoutes.nav2_column(banner.id, from_index)
    },
    onQuery() {
      cmmRoutes.nav2_query()
    },
    goActivityPage() {
      cmmRoutes.nav2_goods()
    },
    goodsExposure({ item, index }) {
      trackEvent(
        'Library',
        'View',
        'GoodsExposure',
        JSON.stringify({
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
          index: item.indexInList,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
          product_label: item?.tag_list ?? [] |> pluck('name')
        })
      )
    },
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
    getRect,
    solveCdnImgUrlResize,
    onBackpage() {
      if (getCurrentPages().length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      } else {
        uni.navigateBack()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page-index {
  min-height: 100vh;
  background: #fff;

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
