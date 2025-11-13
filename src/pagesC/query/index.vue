<template>
  <div class="page-query">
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
      <u-navbar title="搜索" :title-style="{ fontWeight: 'bold' }" :safe-area-inset-top="true">
        <div slot="left" class="u-nav-slot flex items-center w-300! outline-none">
          <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
          <u-line direction="column" color="#E5E6EB" :hairline="false" length="16" margin="0 0rpx 0 0rpx"></u-line>
          <platform-switch
            ref="platformSwitchRef"
            :platform-pages="SEARCH_PAGE_URL"
            location="搜索"
            @onBeforeEnterSwitch="onBeforeEnterSwitch"
            @onBeforeLeaveSwitch="showSwitchPlatform = false"
            @closeSwitchPopup="mescroll.optDown.use = true"
          ></platform-switch>
        </div>
      </u-navbar>
      <div
        :style="{
          paddingTop: showSwitchPlatform ? 0 : topHeight + 'px',
          marginTop: showSwitchPlatform ? '440rpx' : '0rpx',
          transition: `all ease-in-out 0.2s`
        }"
      >
        <!--搜索框-->
        <view
          style="position: sticky; height: 110rpx"
          :style="{ top: topHeight + 'px' }"
          class="flex align-items-center pl24 pr24 bg-f search-content z-9999!"
        >
          <u-search
            v-model="keyword"
            :show-action="true"
            action-text="搜索"
            :search-icon-size="16"
            search-icon="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
            :animation="false"
            :height="40"
            :placeholder="placeholder"
            style="width: 100%"
            :focus="showFocus"
            @search="search"
            @custom="search"
            @focus="focus"
            @blur="onBlur"
          />
        </view>
        <view>
          <!--搜索历史-->
          <view v-if="!showList" class="fs28 pl24 pr24">
            <view v-if="historyList.length > 0" class="flex justify-content-space-between mt30">
              <text class="c333 font-weight-500">搜索历史</text>
              <text class="c999" @click="clearList">清除</text>
            </view>
            <view class="flex flex-flow-row-wrap mt24">
              <view
                v-for="(item, index) in historyList"
                :key="index"
                class="histroy-item content-box ellipsis-1 w-h-60 flex-content-center c666 fs28 mr16 mb16"
                @click="onHistroy(item)"
              >
                {{ item.name }}
              </view>
            </view>
            <!-- 搜索页推荐词-->
            <search-recommend-keyword @onClickSearchItem="onClickSearchItem" />
            <!-- 搜索页 banner-->
            <search-banner v-if="isRelease" />
            <!-- 搜索页榜单-->
            <search-hot-list />
          </view>
          <!--搜索结果列表内容-->
          <div v-else class="pb24 h-full">
            <div
              style="position: sticky; z-index: 9999; background: #fff"
              :style="{ top: topHeight + searchContentHeight + 'px' }"
              class="type-tab"
            >
              <u-tabs
                :list="list"
                :current="current"
                :scrollable="false"
                :active-style="{ color: '#333333' }"
                :inactive-style="{ color: '#666666' }"
                line-color="#FF5628"
                @change="change"
              />
            </div>
            <search-list
              v-if="current === 0"
              :flow-list="flowList"
              :err-code="errCode"
              :load-status="loadStatus"
              should-report
              :keyword="keyword"
              :custom-bar="customBar"
              :from_index="from_index_external || FROM_INDEX_SEARCH_TO_DETAILS"
              :similar-list="similarList"
              :high-comm-suggest-list="highCommSuggestList"
              :other-keys="otherKeys"
              :top-height="typeTabBottom"
              :extra_info="extra_info"
              min-height="200rpx"
              @loadMore="loadMore"
              @onClickType="onClickType"
              @getFilterGoods="getFilterGoods"
              @getFilterCategory="getFilterCategory"
              @onSearchKeyword="onSearchKeyword"
            />
            <cx-material
              v-if="current === 1"
              ref="cxMaterialRef"
              :top-height="typeTabBottom"
              :keyword="keyword"
            ></cx-material>
            <masterial-list
              v-if="current === 2"
              ref="masterialListRef"
              :top-height="typeTabBottom"
              :keyword="keyword"
            ></masterial-list>
          </div>
        </view>
        <no-login-popup v-if="current === 0 && showList" @loginSuccess="loginSuccess"></no-login-popup>
        <cx-limit-popup ref="cxLimitPopupRef" @ok="onResetData"></cx-limit-popup>
        <view-top ref="VT" :scroll-top="0" />
        <back-app />
      </div>
    </mescroll-body>
    <u-toast ref="uToast"></u-toast>
  </div>
</template>

<script>
import Vue from 'vue'
import { gls, rls, sls } from '@/utils/storage'
import { getGoodsPage, getPlaceholderList } from '@/services/module/column'
import { mapState } from 'vuex'
import {
  FROM_INDEX_EVERYONE_SEARCH,
  FROM_INDEX_SEARCH_PLACEHOLDER,
  FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
  FROM_INDEX_SEARCH_TO_DETAILS
} from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import MasterialList from './components/masterial-list'
import ViewTop from '@/components/common/view-top'
import { copyToClipboard, getBaseJxUrl, getQueryVariable, showToast, rpx2px } from '@/utils/tools'
import SearchList from './components/search-list'
import SearchBanner from './components/search-banner'
import SearchHotList from './components/search-hot-list'
import SearchRecommendKeyword from './components/search-recommend-keyword'
import CxMaterial from './components/cx-material'
import { cmmRoutes } from '@/routes'
import NoLoginPopup from './components/no-login-popup.vue'
import CxLimitPopup from '../components/cx-limit-popup/index.vue'
import { join, pluck } from 'ramda'
import PlatformSwitch from '@/components/platform-switch'
import { SEARCH_PAGE_URL } from '@/store/modules/platform'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import routeMixin from '@/mixins/route'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import { isRelease } from '@/utils/env'

const INIT_PLACEHOLDER = '输入商品链接/标题、达人昵称'
export default {
  name: 'Index',
  components: {
    NoLoginPopup,
    CxMaterial,
    MasterialList,
    SearchList,
    SearchHotList,
    SearchBanner,
    SearchRecommendKeyword,
    ViewTop,
    CxLimitPopup,
    PlatformSwitch,
    MescrollBody
  },
  mixins: [globalGestureMixin, routeMixin, MescrollMixin],
  data() {
    return {
      showFocus: false,
      isFocus: false,
      FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
      FROM_INDEX_SEARCH_TO_DETAILS,
      customBar: '109rpx',
      isFirstShowPlaceholder: true,
      placeholder: INIT_PLACEHOLDER,
      placeholderList: null,
      placeholderTimer: null,
      showPlaceholderList: true,
      keyword: '',
      request_id: '',
      // 同list内容，原始搜索无结果时，通过兜底策略查找相似的商品
      similarList: [],
      highCommSuggestList: [],
      historyList: [],
      flowList: [],
      extra_info: {},
      loadStatus: 'loadmore',
      sort_column: 'base_score',
      order_by: 'desc',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      },
      showList: false,
      fromShares: false,
      fromShareSearched: false,
      current: 0,
      errCode: 0,
      list: [
        {
          name: '商品'
        },
        {
          name: '素材'
        },
        {
          name: '作品'
        }
      ],
      bannerList: [],
      from_index: FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
      from_index_external: '',
      filterParams: {},
      selectCategory: [],
      showSwitchPlatform: false,
      SEARCH_PAGE_URL,
      topHeight: do {
        //#ifdef MP-WEIXIN
        44 + Vue.prototype.statusBar - 1
        //#endif
        //#ifdef H5
        44
        //#endif
      },
      searchContentHeight: 0,
      typeTabBottom: '0px',
      isDownStartMoving: false,
      isRelease,
      otherKeys: []
    }
  },
  onLoad(opt) {
    console.log(opt, 'options')
    if (opt?.searchType) {
      this.current = opt?.searchType - 0 ?? 0
    } else {
      this.current = 0
    }
    this.from_index_external = opt?.from_index || ''
    uni.$on('checkClipboardData', this.onCheckClipboardData)
    this.historyList = this.gls('historyList') ?? []
    if (opt?.keyword) {
      this.keyword = decodeURIComponent(opt?.keyword) ?? ''
      this.showFocus = false
      // this.fromShares = true // 这个会影响第一个页面的搜索框聚焦问题 （先注释）
      this.$nextTick(() => {
        this.search(this.keyword)
      })
    }
    if (opt.placeholder) {
      this.placeholder = opt.placeholder
      this.showFocus = true
    }
    trackEvent('SearchRank', 'View')

    // 获取search-content的高度
    this.$nextTick(() => {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.search-content')
        .boundingClientRect((data) => {
          if (data) {
            this.searchContentHeight = data.height
          }
        })
        .exec()
    })
  },
  onShow() {
    reportWxEvent('search_page_view')
    let pages = getCurrentPages()
    let prePage = pages[pages.length - 1]
    if (prePage?.data?.backSuccessInfo) {
      this.onResetData()
      prePage.data.backSuccessInfo = false
    }
  },
  onUnload() {
    clearTimeout(this.placeholderTimer)
    uni.$off('checkClipboardData', this.onCheckClipboardData)
  },
  onReachBottom() {
    if (this.current === 0) {
      if (this.loadStatus === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getApiList()
    } else if (this.current === 2) {
      this.$nextTick(() => {
        this.$refs?.masterialListRef?.onMoreList()
      })
    } else {
      this.$nextTick(() => {
        this.$refs?.cxMaterialRef?.onMoreList()
      })
    }
  },
  onPageScroll(e) {
    this.$refs.VT.topData(e.scrollTop)
  },
  computed: {
    ...mapState('share', ['normalShareFunction']),
    shouldShowPlaceholderList() {
      return this.showPlaceholderList && !this.keyword && !this.isFocus && this.current == 0
    }
  },
  watch: {
    shouldShowPlaceholderList: {
      handler(v) {
        if (v) {
          if (!this.placeholderList) {
            this.getPlaceholder()
          } else {
            this.autoShowPlaceholder(this)
          }
        }
      },
      immediate: true
    },
    showFocus: {
      handler(v) {
        this.isFocus = v
      },
      immediate: true
    },
    current() {
      this.getDomBottom()
    }
  },
  onShareAppMessage() {
    return {
      title: '蝉选，达人选品服务平台',
      path: `pagesC/query/index?keyword=${encodeURIComponent(this.keyword)}&searchType=${this.current}&user_id=${
        gls('info')?.id ?? ''
      }&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  methods: {
    onBeforeEnterSwitch() {
      this.showSwitchPlatform = true
      this.mescroll.optDown.use = false
    },
    onDownScroll() {
      if (this.showList) {
        this.onResetData()
      }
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
    rpx2px,
    getDomBottom(className = '.type-tab', key = 'typeTabBottom') {
      this.$nextTick(() => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(className)
          .boundingClientRect((data) => {
            if (data) {
              this[key] = data.bottom + 'px'
            }
          })
          .exec()
      })
    },
    autoShowPlaceholder: (() => {
      let lastPlaceHolderIndex = -1
      const cb = (_this) => {
        try {
          _this.isFirstShowPlaceholder = false
          if (!_this.shouldShowPlaceholderList) {
            return
          }
          const currentIndex = do {
            const index = lastPlaceHolderIndex + 1
            if (_this.placeholderList.length <= index) {
              lastPlaceHolderIndex = -1
              0
            } else {
              lastPlaceHolderIndex = index
              index
            }
          }
          _this.placeholder = _this.placeholderList[currentIndex]?.keyword || '输入商品链接/标题、达人昵称'
          _this.autoShowPlaceholder(_this)
        } catch (e) {
          console.log(e)
        }
      }
      return (_this) => {
        try {
          if (_this.placeholderTimer) {
            clearTimeout(_this.placeholderTimer)
          }
          if (_this.isFirstShowPlaceholder) {
            console.log('isFirst')
            cb(_this)
          } else {
            _this.placeholderTimer = setTimeout(() => cb(_this), 3000)
          }
        } catch (e) {
          console.log(e)
        }
      }
    })(),
    async getPlaceholder() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getPlaceholderList()
        if (errCode != 0) {
          showToast(errMsg)
        } else {
          this.placeholderList = data
          this.autoShowPlaceholder(this)
        }
      } catch (e) {
        // this.placeholderList = null
        console.log(e)
      }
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
            this.keyword = data
            this.initPage()
            this.search()
          }
        },
        complete: () => {
          uni.hideToast()
        }
      })
    },
    copyLink() {
      const url = `${getBaseJxUrl()}/library?search=${
        this.keyword
      }&category=%E5%85%A8%E9%83%A8&second_category=&cos_ratio=&volume=&pv_count=&activity_price=&author_count=&free_sample_condition=0&most_aweme_volume=0&most_live_volume=0&shareable=0&has_live=0&has_video=0`
      copyToClipboard(url, '复制成功，请使用浏览器打开查找商品', 3000)
    },
    // 搜索事件
    async search(value) {
      this.keyword = value
      this.from_index = FROM_INDEX_SEARCH_TO_DETAILS
      if (!this.keyword) {
        const item = this.placeholderList.find((item) => item.keyword == this.placeholder)
        if (item) {
          trackEvent('Search', 'Click', this.placeholder)
          reportWxEvent('search_click_placeholderword', this.placeholder)
        }
        const jump_link_mini = item?.jump_link
        console.log('jump_link_mini-----', jump_link_mini)
        if (jump_link_mini) {
          const promise = new Promise((resolve, reject) => {
            if (jump_link_mini.includes('WxappId')) {
              wx.navigateToMiniProgram({
                appId: getQueryVariable(jump_link_mini, 'WxappId'),
                path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
                success: () => {
                  resolve(true)
                },
                fail: (err) => {
                  console.log(err, 'errfailfailfailfailfail')
                  resolve(false)
                }
              })
            } else if (jump_link_mini.includes('#小程序')) {
              wx.navigateToMiniProgram({
                shortLink: jump_link_mini,
                success: () => {
                  resolve(true)
                },
                fail: (err) => {
                  console.log(err, 'errfailfailfailfailfail')
                  resolve(false)
                }
              })
            } else if (/^https?.+/.test(jump_link_mini)) {
              cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
            } else if (jump_link_mini.includes('switchTab')) {
              uni.reLaunch({
                url: jump_link_mini,
                success: () => {
                  resolve(true)
                },
                fail: (res) => {
                  resolve(false)
                }
              })
            } else if (jump_link_mini.includes('directSearch')) {
              const strIndex = jump_link_mini.indexOf('directSearch=') + 13
              this.placeholder = jump_link_mini.slice(strIndex)
              resolve(false)
            } else {
              let url = jump_link_mini
              if (url.includes('?')) {
                url += '&from_index=' + FROM_INDEX_SEARCH_PLACEHOLDER
              } else {
                url += '?from_index=' + FROM_INDEX_SEARCH_PLACEHOLDER
              }
              uni.navigateTo({
                url: url,
                success: () => {
                  resolve(true)
                },
                fail: (res) => {
                  resolve(false)
                }
              })
            }
          })
          const isJumpSuccess = await promise
          if (isJumpSuccess) {
            return
          }
        }
        if (this.placeholder !== INIT_PLACEHOLDER) {
          this.keyword = this.placeholder
        }
        if (this.placeholderList.length > 0) {
          this.from_index = FROM_INDEX_SEARCH_PLACEHOLDER
        }
      }
      trackEvent('选品', '点击', '搜索')
      reportWxEvent('search_click')
      this.showPlaceholderList = false
      // 初始化参数
      this.showList = true
      this.resetSearchInfo()
      setTimeout(() => {
        this.getApiList()
      })
      if (!this.keyword) return
      this.setList()
    },
    resetSearchInfo(keepRequestId = false) {
      this.sort_column = 'base_score'
      this.order_by = 'desc'
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
      if (!keepRequestId) {
        this.request_id = ''
      }
      this.flowList = []
      this.similarList = []
      this.highCommSuggestList = []
      this.errCode = 0
    },
    // 存缓存list
    setList() {
      const p = this.historyList.some((item) => {
        return item.name === this.keyword
      })
      if (p) return
      this.historyList.unshift({ name: this.keyword })
      if (this.historyList.length > 10) {
        this.historyList.pop()
      }
      this.sls('historyList', this.historyList)
    },
    // 清除历史
    clearList() {
      this.historyList = []
      this.sls('historyList', this.historyList)
    },
    // 获取焦点
    focus() {
      this.isFocus = true
      this.initPage()
      if (this.fromShares && !this.fromShareSearched) {
        this.search()
        this.fromShareSearched = true
      } else {
        this.showList = false
      }
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    onBlur() {
      this.isFocus = false
      this.showPlaceholderList = true
    },
    // 初始化
    initPage(keepRequestId = false) {
      this.resetSearchInfo(keepRequestId)
      this.$nextTick(() => {
        this.$refs?.masterialListRef?.initPage()
      })
    },
    getFilterGoods(filterParams) {
      this.filterParams = filterParams ?? {}
      this.initPage()
      this.getApiList()
    },
    getFilterCategory(selectCategory) {
      this.selectCategory = selectCategory ?? []
      this.initPage()
      this.getApiList()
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
          search_str: encodeURIComponent(this.keyword),
          request_id: this.request_id,
          search_str_encode: 1,
          category_id: categoryFatherId,
          category_name: categoryFatherName,
          ...this.filterParams
        }
        const {
          data: { data, errCode }
        } = await getGoodsPage(page)
        if (errCode === 42001) {
          this.pageInfo.total_page = 0
          this.$refs.cxLimitPopupRef?.onOpen()
          return
        }
        this.errCode = errCode
        this.extra_info = data?.extra_info
        if (errCode != 0) {
          this.similarList = []
          this.flowList = []
          if (errCode === 50007) {
            this.$refs.noSeeTips.onOpen()
          }
          return
        }
        this.highCommSuggestList = data?.high_comm_suggest ?? []
        this.otherKeys = data?.recommended_words.slice(0, 4) ?? []
        // this.similarList = data.similar ?? []
        this.similar_title = data.similar_title
        this.request_id = data.request_id
        data.list?.forEach((item, index) => {
          // 结果，点击为在相应页中的第几个
          item.result_num = index
          // 结果，点击为在相应页中的第几页
          item.page = page.page
          item.is_demo = data?.is_demo ?? 0
          this.flowList.push(item)
        })
        this.similarList = []
        ;(data.similar ?? []).forEach((item, index) => {
          // 结果，点击为在相应页中的第几个
          item.result_num = index
          // 结果，点击为在相应页中的第几页
          item.page = page.page
          this.similarList.push(item)
        })
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
      if (this.current === 0 && this.typeTabBottom === '0px') {
        this.getDomBottom()
      }
    },
    // 加载更多
    loadMore() {
      this.getApiList()
    },
    // 点击分类事件回调
    onClickType(item, sortIndex, keepRequestId = false) {
      this.initPage(keepRequestId)
      this.order_by = do {
        if (!item.need_sort) {
          ;('desc')
        } else {
          sortIndex ? 'desc' : 'asc'
        }
      }
      this.sort_column = item.sort_column
      this.getGoods()
    },
    // 点击历史记录
    onHistroy({ name }) {
      trackEvent('Search', 'Click', 'SearchHistory')
      reportWxEvent('search_click_searchhistory')
      this.keyword = name
      this.$nextTick(() => {
        this.resetSearchInfo()
        this.showList = true
        this.getApiList()
      })
    },
    onClickSearchItem(keyword) {
      this.from_index = FROM_INDEX_EVERYONE_SEARCH
      this.onSearchKeyword(keyword)
    },
    onSearchKeyword(keyword) {
      this.keyword = keyword
      this.$nextTick(async () => {
        this.resetSearchInfo()
        this.showList = true
        await this.getApiList()
      })
    },
    async onClickOtherKeys(keyword) {
      this.keyword = keyword
      this.$nextTick(async () => {
        this.resetSearchInfo()
        this.showList = true
        await this.getApiList()
      })
    },
    change({ index }) {
      this.current = index
      this.getApiList()
    },
    onResetData() {
      this.flowList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
      this.similarList = []
      this.errCode = 0
      this.getApiList()
    },
    getApiList() {
      this.$nextTick(() => {
        if (this.current === 0) {
          this.getGoods()
        } else if (this.current === 2) {
          this.$refs.masterialListRef?.getMaterialList()
          this.$refs.masterialListRef?.getIsShowLikeList()
        } else {
          this.$refs.cxMaterialRef?.getMaterialList()
        }
      })
    },
    loginSuccess() {
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
      this.flowList = []
      this.similarList = []
      this.errCode = 0
      this.getApiList()
    },
    changeExtra_info(val) {
      this.extra_info.monitor_status = val ?? 0
    },
    sls,
    gls,
    rls,
    onBackpage() {
      if (getCurrentPages().length === 1) {
        uni.reLaunch({
          url: '/index/index'
        })
      } else {
        uni.navigateBack()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page-query {
  min-height: 100vh;
  background: #f5f5f5;

  ::v-deep .u-navbar--fixed {
    z-index: 10078 !important;
  }

  ::v-deep .u-navbar__content__left--hover {
    opacity: 1 !important;
  }

  .histroy-item {
    max-width: 240rpx;
    padding: 0 24rpx;
    line-height: 60rpx;
    background: #ebebeb;
    border-radius: 30rpx;
  }
}
</style>
