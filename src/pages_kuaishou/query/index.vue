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
            :show-tip="showTip"
            @onShowTip="showTip = $event"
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
        <!--搜索框-->
        <view
          style="position: sticky; height: 110rpx"
          class="flex align-items-center pl24 pr24 bg-f search-content z-9999!"
          :style="{ top: topHeight, zIndex: showTip ? 99 : 9999 }"
        >
          <view class="custom-search">
            <view class="search-icon">
              <image
                src="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
                mode="aspectFit"
                class="icon"
              ></image>
            </view>
            <input
              v-model="keyword"
              type="text"
              class="search-input"
              :placeholder="placeholder"
              :focus="showFocus"
              @confirm="search"
              @focus="focus"
              @blur="onBlur"
            />
            <view class="search-action" @click="search(keyword)">搜索</view>
          </view>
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
                @click.native="onHistroy(item)"
              >
                {{ item.name }}
              </view>
            </view>
          </view>
          <!--搜索结果列表内容-->
          <div v-else class="pb24">
            <search-list
              :flow-list="flowList"
              :err-code="errCode"
              :load-status="loadStatus"
              :keyword="keyword"
              :custom-bar="customBar"
              :from_index="FROMINDEX_KUAISHOU_SEARCH"
              :similar-list="similarList"
              :sort-style="sortStyle"
              @loadMore="loadMore"
              @onClickType="onClickType"
            />
          </div>
        </view>
        <no-login-popup v-if="current === 0 && showList" @loginSuccess="loginSuccess"></no-login-popup>
        <cx-limit-popup ref="cxLimitPopupRef" @ok="onResetData"></cx-limit-popup>
        <view-top ref="VT" :scroll-top="0" />
        <back-app />
      </div>
    </mescroll-body>
  </div>
</template>

<script>
import Vue from 'vue'
import { gls, rls, sls } from '@/utils/storage'
import { getGoodsPage } from '@/services/module/kuaishou'
import { mapState, mapGetters } from 'vuex'
import { FROMINDEX_KUAISHOU_SEARCH } from '@/pages_kuaishou/const/from-index'
import ViewTop from '@/components/common/view-top'
import { copyToClipboard, getBaseJxUrl, getQueryVariable, showToast } from '@/utils/tools'
import SearchList from './components/search-list.vue'
import { cmmRoutes } from '@/routes'
import NoLoginPopup from './components/no-login-popup.vue'
import CxLimitPopup from '../components/cx-limit-popup/index.vue'
import PlatformSwitch from '@/components/platform-switch'
import { SEARCH_PAGE_URL } from '@/store/modules/platform'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import routeMixin from '@/mixins/route'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import store from '@/store'
import { platformEnum } from '@/store/modules/platform.js'
const INIT_PLACEHOLDER = '输入商品链接/标题、达人昵称'
export default {
  name: 'Index',
  components: {
    NoLoginPopup,
    SearchList,
    ViewTop,
    CxLimitPopup,
    PlatformSwitch,
    MescrollBody
  },
  mixins: [globalGestureMixin, routeMixin, MescrollMixin],
  provide: function () {
    return {
      isEditStatus: () => false,
      showEdit: false,
      goEdit: () => {},
      quitEdit: () => {},
      selectChange: () => {}
    }
  },
  data() {
    return {
      showFocus: false,
      isFocus: false,
      FROMINDEX_KUAISHOU_SEARCH,
      customBar: '109rpx',
      isFirstShowPlaceholder: true,
      placeholder: INIT_PLACEHOLDER,
      keyword: '',
      request_id: '',
      // 同list内容，原始搜索无结果时，通过兜底策略查找相似的商品
      similarList: [],
      historyList: [],
      flowList: [],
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
      from_index: FROMINDEX_KUAISHOU_SEARCH,
      showSwitchPlatform: false,
      SEARCH_PAGE_URL,
      showTip: false,
      topHeight: do {
        //#ifdef MP-WEIXIN
        44 + Vue.prototype.statusBar - 1 + 'px'
        //#endif
        //#ifdef H5
        Vue.prototype.isInApp
          ? 44 + (Vue.prototype.isInAndroidWebView ? 0 : Vue.prototype.statusBar + 10) + 'px'
          : '44px'
        //#endif
      },
      searchContentHeight: '',
      isInAndroidWebView: Vue.prototype.isInAndroidWebView
    }
  },
  onLoad(opt) {
    store.commit('platform/setCurrentPlatform', platformEnum.KUAISHOU)

    if (opt?.searchType) {
      this.current = opt?.searchType - 0 ?? 0
    } else {
      this.current = 0
    }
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

    const guideKey = `PLATFORM_SWITCH_SEARCH_TIP_OPENED`
    const guideOpened = gls(guideKey)
    if (!guideOpened) {
      this.showTip = true
    }
    // 获取search-content的高度
    this.$nextTick(() => {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.search-content')
        .boundingClientRect((data) => {
          if (data) {
            this.searchContentHeight = data.bottom + 'px'
          }
        })
        .exec()
    })
  },
  onShow() {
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
    if (this.loadStatus === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getApiList()
  },
  onPageScroll(e) {
    this.$refs.VT.topData(e.scrollTop)
  },
  computed: {
    ...mapState('share', ['normalShareFunction']),
    ...mapGetters('user', ['info']),
    sortStyle() {
      return `position: sticky; top: ${this.searchContentHeight}; z-index: 99;`
    }
  },
  watch: {
    showFocus: {
      handler(v) {
        this.isFocus = v
      },
      immediate: true
    }
  },
  onShareAppMessage() {
    return {
      title: '蝉选，达人选品服务平台',
      path: `pages_kuaishou/query/index?keyword=${encodeURIComponent(this.keyword)}&searchType=${
        this.current
      }&user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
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
    // 搜索事件
    async search(value) {
      if (typeof value === 'string') {
        this.keyword = value
      } else {
        this.keyword = value.target.value
      }
      if (!this.keyword) {
        if (this.placeholder !== INIT_PLACEHOLDER) {
          this.keyword = this.placeholder
        }
      }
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
    },
    // 初始化
    initPage(keepRequestId = false) {
      this.resetSearchInfo(keepRequestId)
    },
    // 获取商品全部信息
    async getGoods() {
      this.loadStatus = 'loading'
      try {
        const page = {
          sort_column: this.sort_column,
          order_by: this.order_by,
          page: this.pageInfo.page,
          size: 10,
          search_str: this.keyword,
          request_id: this.request_id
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
        if (errCode != 0) {
          this.similarList = []
          this.flowList = []
          return
        }
        this.request_id = data.request_id || ''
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
      this.keyword = name
      this.$nextTick(() => {
        this.resetSearchInfo()
        this.showList = true
        this.getApiList()
      })
    },
    onSearchKeyword(keyword) {
      this.keyword = keyword
      this.showList = true
      this.getApiList()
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
      this.getGoods()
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
    sls,
    gls,
    rls,
    onBackpage() {
      if (getCurrentPages().length === 1) {
        uni.reLaunch({
          url: '/pages_kuaishou/home/index'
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

  ::v-deep .u-navbar__content__left--hover {
    opacity: 1 !important;
  }

  .histroy-item {
    z-index: 9999;
    max-width: 240rpx;
    padding: 0 24rpx;
    line-height: 60rpx;
    background: #ebebeb;
    border-radius: 30rpx;
  }

  .custom-search {
    display: flex;
    width: 100%;
    height: 80rpx;
    padding: 0 20rpx;
    background-color: #f6f6f6;
    border-radius: 40rpx;
    align-items: center;

    .search-icon {
      display: flex;
      width: 32rpx;
      height: 32rpx;
      margin-right: 10rpx;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;

      .icon {
        width: 32rpx;
        height: 32rpx;
      }
    }

    .search-input {
      flex: 1;
      height: 80rpx;
      font-size: 28rpx;
      background-color: transparent;
    }

    .search-action {
      padding-left: 20rpx;
      font-size: 28rpx;
      color: #333;
      flex-shrink: 0;
    }
  }
}
</style>
