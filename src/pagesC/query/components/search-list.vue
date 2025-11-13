<template>
  <view>
    <template v-if="showSort">
      <sort
        :custom-bar="customBar"
        :type-list="typeList"
        :index-type="indexType"
        show-new-index
        class="sort-content"
        :sort-style="sortStyle"
        @onClickType="onClickType"
        @selectColor="selectColor"
      />
    </template>
    <div
      class="relative bg-#FFF pl-12 pr-25 pb-25 pt-10"
      style="position: sticky; z-index: 9999"
      :style="{ top: sortBottom }"
    >
      <scroll-view scroll-x style="width: 100%">
        <div class="flex">
          <div
            class="w-184 h-56 flex items-center justify-center flex-shrink-0 text-24 text-#333 border-2 border-solid border-#C9CDD4 rounded-40"
            :class="{ isSelectedTag: false }"
            @click="selecteCategory()"
          >
            <div class="ellipsis-1 inline-block">{{ categoryName }}</div>
            <u-icon name="arrow-down-fill" size="8" class="ml-8"></u-icon>
          </div>
          <div
            v-for="(item, index) in selectList"
            :key="index"
            class="tag-item-box"
            :class="{ isSelectedTag: item.isSelected }"
            @click="selecteTag(item)"
          >
            {{ item.name }}
          </div>
          <div style="padding: 0 62rpx"></div>
        </div>
      </scroll-view>
      <image
        :src="require('@cdn?3b5ddbf8dbb7')"
        style="position: absolute; top: 8rpx; right: 124rpx; width: 20rpx; height: 60rpx"
      ></image>
      <div
        class="flex bg-f align-items-center justify-content-center pr6"
        style="position: absolute; top: 8rpx; right: 0; width: 124rpx; height: 60rpx"
        @click="openFilterPopup"
      >
        <image :src="require('@cdn?1cb9876cf406')" style="width: 32rpx; height: 32rpx"></image>
        <span class="fs24 c333 ml12">筛选</span>
      </div>
    </div>
    <!--    <no-data-com v-if="flowList.length === 0 && loadStatus === 'nomore'" :margin-top="150" text="暂无数据" mode="list"></no-data-com>-->
    <div
      v-if="showError && !extra_info.is_porudct_id_search"
      class="flex pt80 pb80 justify-content-center align-items-center"
    >
      <img src="@cdn?3fc3a0d19a56" style="width: 200rpx; height: 200rpx" class="flex-shrink-0" />
      <div class="ml24">
        <span class="c999 fs32 font-weight-600">该商品不支持在小程序显示</span>
        <div
          style="width: 336rpx; height: 72rpx; background: #ff5628"
          class="flex br36 align-items-center justify-content-center cfff fs28 font-weight-600 mt24"
          @click="onOpenCode(1)"
        >
          联系小蝉同学推品
        </div>
      </div>
    </div>
    <div
      v-if="showTotalEmpty && !extra_info.is_porudct_id_search"
      class="flex pb80 justify-content-center align-items-center"
      style="padding-top: 120rpx"
    >
      <emptyContentVue @concat="onOpenCode(2)" />
    </div>
    <template
      v-if="showGoodList || extra_info.is_porudct_id_search || showHighCommissionList || otherKeys.length > 0"
    >
      <view
        v-if="showSimilarList"
        class="c999 font-weight-400 fs24 mt32 mb32 w100p flex align-items-center justify-content-center nowrap"
      >
        <div class="similar-line mr20" />
        暂无&quot;
        <view class="ellipsis">{{ keyword }}</view>
        &quot;匹配商品，为您推荐以下商品
        <div class="similar-line ml20" />
      </view>
      <view
        :class="['item-list', { 'similar-list': showSimilarList }]"
        :style="{ minHeight: onShowGoodList.length > 0 ? minHeight : '0rpx' }"
      >
        <!-- 品牌小店详情 -->
        <view
          v-if="bsInfo && bsInfo.product_list && bsInfo.product_list.length"
          class="mx-24 mt-24 rounded-24"
          style="padding: 1rpx; background: linear-gradient(180deg, #ffede8, #fff)"
        >
          <view
            class="flex flex-col p-24"
            style="background: linear-gradient(180deg, #fff4f1 0%, #fff 57.44%); border-radius: 23rpx"
          >
            <!-- 店铺头部信息 -->
            <view class="flex justify-between" @click="goShopDetail(bsInfo.code)">
              <view class="flex items-center shop-container">
                <!-- <img src="@cdn?d5b5f958c3f1" class="w-80 h-80 rounded-16 mr-16" /> -->
                <u--image :src="bsInfo.logo" class="mr-16" width="40" height="40" radius="50%">
                  <img
                    slot="error"
                    src="https://cdn-static.chanmama.com/sub-module/static-file/2/3/dac0eaad0c"
                    class="w-full h-full"
                    style="border-radius: 50%"
                  />
                </u--image>
                <view class="ml-16">
                  <view class="text-32 font-500 text-#1D2129 mb-8">{{ bsInfo.name }}</view>
                  <view class="text-24 text-#86909C flex items-center h-32">
                    30天销售额
                    <span class="text-#1D2129 font-600 ml-4 mr-12">{{ getNumberShow(+bsInfo.month_amount) }}</span>
                    <uni-ec-canvas
                      ref="uni-ec-canvas"
                      :force-use-old-canvas="forceUseOldCanvas"
                      class="uni-ec-canvas flex-shrink-0 mt-12"
                      :canvas-id="'uni-ec-canvas'"
                      :ec="setData()"
                      style="width: 150rpx; height: 36rpx"
                    />
                  </view>
                </view>
              </view>
              <view v-if="bsInfo.recommended_type === 'shop'" class="flex items-start text-24 text-#86909C">
                <span>店铺详情</span>
                <img src="@cdn?bb00eca3a117" class="w-24 h-24 mt-6" />
              </view>
            </view>
            <view class="w-full bg-#E5E6EB my-24" style="height: 1rpx"></view>
            <view class="whitespace-nowrap">
              <view class="flex gap-16">
                <view
                  v-for="(product, index) in bsInfo.product_list"
                  :key="index"
                  class="flex-shrink-0 bg-#fff rounded-16 relative flex"
                  @click="onClickDetail(product)"
                >
                  <view
                    class="absolute top-0 left-0 bg-#FF5628 text-white text-20 px-12 py-4 rounded-tl-8 rounded-br-8"
                    style="z-index: 10"
                  >
                    {{ index === 0 ? '卖得最好' : '佣金最高' }}
                  </view>
                  <img :src="product.cover" class="w-124 h-124 rounded-8" />
                  <view class="flex flex-col ml-8">
                    <view
                      class="text-24 text-#1D2129 mb-16 leading-32 w-194 overflow-hidden whitespace-nowrap text-ellipsis font-500"
                    >
                      {{ product.title }}
                    </view>
                    <view class="flex items-center justify-between mb-12">
                      <!-- <div class="text-#1D2129 text-24 font-600">
                        ￥{{ formatPenny(product.activity_price) || formatPenny(product.price) }}
                      </div> -->
                      <view class="flex items-center">
                        <view class="text-20 text-#4E5969"
                          >30日销量 {{ getNumberShow(product.day30_volume) }}</view
                        >
                      </view>
                    </view>
                    <view class="flex">
                      <view
                        :class="[
                          'h-36',
                          'inline-flex',
                          'items-center',
                          'fs22',
                          'pl12',
                          'pr12',
                          'border-1',
                          'border-solid',
                          'rounded-4',
                          product.jx_status === 2 ? 'border-#FFD9CC text-#FF5628' : 'border-#E5E6EB text-#4E5969'
                        ]"
                        :style="{
                          background:
                            product.jx_status === 2 ? 'linear-gradient(235deg, #fff9f6, #ffefea)' : '#f2f3f5'
                        }"
                      >
                        {{ product.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}
                        <span
                          :class="[
                            'font-weight-600',
                            'ml8',
                            'fs24',
                            product.jx_status === 2 ? 'cFF5628' : 'c4E5969'
                          ]"
                          >{{ isActivityRatio(product) }}%</span
                        >
                      </view>
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
        <subscribe-result
          v-if="onShowGoodList.length === 0 && loadStatus !== 'loading'"
          :extra_info="extra_info"
          :keyword="keyword"
          :on-show-good-list="onShowGoodList"
          :other-keys="otherKeys"
          :show-high-commission-list="showHighCommissionList && otherKeys.length > 0"
          @onOpenCode="onOpenCode(2, '联系小蝉同学')"
          @changeExtra_info="changeExtra_info"
          @onSearchKeyword="$emit('onSearchKeyword', $event)"
        ></subscribe-result>
        <waterfalls-flow v-if="onShowGoodList.length > 0" :wf-list="onShowGoodList">
          <template #default="{ item, index }">
            <item
              id-prefix="query-list-item-id-"
              :item="item"
              :index="index"
              @onClickDetail="onClickDetail"
              @goodsExposure="goodsExposure"
            />
          </template>
        </waterfalls-flow>
      </view>
      <div v-if="!showSimilarList && highCommSuggestList.length > 0">
        <div class="c-#111 text-28 font-500 mb-10 px-24" :class="onShowGoodList.length === 0 ? 'mt-24' : ''">
          为您推荐相似高佣商品
        </div>
        <waterfalls-flow :wf-list="highCommSuggestList">
          <template #default="{ item, index }">
            <item id-prefix="query-similar-item-id-" :item="item" :index="index" @onClickDetail="onClickDetail" />
            <!--            <search-item :item="item" :index="index" @onClickDetail="onClickDetail" />-->
          </template>
        </waterfalls-flow>
      </div>
      <view
        v-if="showSimilarList"
        class="flex align-items-center justify-content-center c999 font-weight-400 fs24"
        style="margin-top: 60rpx"
        @click="onOpenCode(2)"
      >
        没有找到合适商品?&nbsp;&nbsp;<span class="cp">联系专属选品官去招商&nbsp;></span>
      </view>
    </template>
    <u-loadmore
      v-if="!showSimilarList && !extra_info.is_porudct_id_search && !showTotalEmpty"
      :margin-top="24"
      :status="loadStatus"
      icon-color="#FF7752"
      @loadmore="addRandomData"
    ></u-loadmore>
    <customer-service-popup ref="customerServicePopup"></customer-service-popup>
    <filtrate-goods-popup ref="filtrateGoodsPopupRef" @ok="confirmParams"></filtrate-goods-popup>
    <cx-five-category ref="cxFiveCategoryRef" @ok="onSelectSearch"></cx-five-category>
  </view>
</template>

<script>
import Vue from 'vue'
import { formatPenny, getNumberShow, getRect } from '@/utils/tools'
import { clone, hasPath, indexOf, join, path, pluck } from 'ramda'
import { isRelease } from '@/utils/env'
import WaterfallsFlow from '@/components/waterfalls-flow/index'
import CustomerServicePopup from '@/components/common/customer-service-popup'
// import SearchItem from '@/pagesA/query/components/search-item'
import { FROMINDEX_HOME, FROMINDEX_SHOP_DETAIL, FROMINDEX_WELFARE } from '@/utils/const/from-index'
import { trackEvent } from '@/common/event'
import { cmmRoutes } from '@/routes'
import Sort from '../../selectGoods/components/sort'
import { report } from '@/services/module/config'
import Item from '../../selectGoods/components/item.vue'
import SubscribeResult from './subscribe-result.vue'
import {
  getHotBannerKV,
  getSelectGoodsList,
  getFiveCategoryList,
  getRecommendedBsList
} from '@/services/module/column'
import FiltrateGoodsPopup from '../../selectGoods/components/filtrate-goods-popup.vue'
import CxFiveCategory from '../../components/cx-fiveCategory'
import echartOption from '../../chart-config/home/line-chart-option'
import emptyContentVue from './empty-content.vue'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'SearchList',
  components: {
    FiltrateGoodsPopup,
    SubscribeResult,
    Item,
    WaterfallsFlow,
    CustomerServicePopup,
    Sort,
    CxFiveCategory,
    emptyContentVue,
    uniEcCanvas
  },
  provide: function () {
    return {
      isEditStatus: () => false,
      showEdit: () => false,
      goEdit: () => {},
      quitEdit: () => {},
      getHotList: () => this.hotList ?? [],
      selectChange: () => {},
      getSelectGoodsData: () => {},
      getBannerData: () => []
    }
  },
  props: {
    shouldReport: {
      type: Boolean,
      default: () => {
        return false
      }
    },
    similarList: {
      type: Array,
      default: () => {
        return []
      }
    },
    highCommSuggestList: {
      type: Array,
      default: () => {
        return []
      }
    },
    from_index: {
      type: String,
      required: true
    },
    flowList: {
      type: Array,
      default: () => {
        return []
      }
    },
    loadStatus: {
      type: String,
      default: () => {
        return 'loadmore'
      }
    },
    customBar: {
      type: String,
      default: () => {
        return Vue.prototype.customBar + Vue.prototype.statusBar + 44 + 'px'
      }
    },
    minHeight: {
      type: String,
      default: () => {
        return '0rpx'
      }
    },
    showSort: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    isSortByOneDay: {
      type: Boolean,
      default: () => false
    },
    // 是否是什么值得买的商品列表
    isFirstBanner: {
      type: Number,
      default: () => 0
    },
    showNewIndex: {
      type: Boolean,
      default: () => false
    },
    errCode: {
      type: Number,
      default: () => 0
    },
    keyword: {
      type: String
    },
    extra_info: {
      type: Object,
      default: () => {}
    },
    topHeight: {
      type: String,
      default: '0px'
    },
    otherKeys: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isRelease,
      indexType: 0,
      sortIndex: true,
      selectList: [],
      filterParams: {},
      hotList: [],
      categoryName: '商品类目',
      selectCategory: [],
      fiveCategorylist: [],
      sortBottom: '0px',
      bsInfo: null
      //customBar: (Vue.prototype.customBar + Vue.prototype.statusBar + 44) + 'px',
    }
  },
  computed: {
    showError() {
      return this.errCode === 50008
    },
    showTotalEmpty() {
      return (
        !this.showError &&
        (this?.onShowGoodList?.length ?? 0) === 0 &&
        this.loadStatus === 'nomore' &&
        !this.showHighCommissionList &&
        this.otherKeys.length === 0
      )
    },
    showGoodList() {
      return !this.showError && (this.onShowGoodList?.length ?? 0) > 0
    },
    showSimilarList() {
      return (this.similarList?.length ?? 0) > 0
    },
    onShowGoodList() {
      console.log('=======')
      console.log(this.showSimilarList ? this.similarList : this.flowList)
      return this.showSimilarList ? this.similarList : this.flowList
    },
    showHighCommissionList() {
      return this.highCommSuggestList.length > 0
    },
    typeList() {
      const typeList = [
        {
          title: '综合',
          sort_column: 'base_score',
          need_sort: false
        },
        {
          title: '7日销量',
          sort_column: 'order_count',
          need_sort: true
        },
        {
          title: '佣金率',
          sort_column: 'activity_cos_ratio',
          need_sort: true
        },
        {
          title: '佣金',
          sort_column: 'activity_cos_fee',
          need_sort: true
        },
        {
          title: '到手价',
          sort_column: 'activity_price',
          need_sort: true
        }
      ]
      //如果是需要以一天来排序的
      if (this.isSortByOneDay) {
        typeList[1] = {
          title: '昨日销量',
          sort_column: 'day_order_count',
          need_sort: true
        }
      }
      return typeList
    },
    shouldReportClick() {
      // return this.shouldReport
      return isRelease && this.shouldReport
    },
    sortStyle() {
      return `position: sticky; top: ${this.topHeight}; z-index: 99;`
    },
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    }
  },
  watch: {
    keyword: {
      immediate: true,
      handler(value) {
        console.log('🚀 ~ keyword ~ value:', value)
        if (value) {
          this.getBsList()
        }
      }
    }
  },
  mounted() {
    this.getSelectList()
    this.getHotList()
    this.getType5()
  },
  methods: {
    isActivityRatio(item) {
      return item.jx_status === 2
        ? item.score_status === 1
          ? item.score_cos_ratio
          : item.activity_cos_ratio
        : item.cos_ratio
    },
    setData() {
      return echartOption(this.bsInfo.day_30_sales_trend, '#FF8260', 'value', false, '#FFA071', 0.1)
    },
    getDomBottom(className = '.sort-content', key = 'sortBottom') {
      this.$nextTick(() => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(className)
          .boundingClientRect((data) => {
            if (data) {
              console.log(data, 'ddd')

              this[key] = data.bottom + 'px'
            }
          })
          .exec()
      })
    },
    goodsExposure({ item, index }) {
      console.log({ item, index })
      trackEvent(
        'Search',
        'View',
        'GoodsExposure',
        JSON.stringify({
          product_id: item.product_id,
          activity_id: item.activity_id,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(',')
        })
      )
    },
    addRandomData() {
      this.$nextTick(() => {
        this.$emit('loadMore')
      })
    },
    onClickType(item, index) {
      if (this.indexType === index) {
        this.sortIndex = !this.sortIndex
      }
      this.indexType = index
      this.$emit('onClickType', item, this.sortIndex, true)
    },
    selectColor(index, type, callback) {
      let color
      if (type === 'up') {
        color = this.sortIndex ? '#D8D8D8' : this.indexType === index ? '#FF7752' : '#D8D8D8'
      } else {
        color = this.sortIndex ? (this.indexType === index ? '#FF7752' : '#D8D8D8') : '#D8D8D8'
      }
      callback && callback(color)
    },
    getRectDom(selector) {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(selector)
          .boundingClientRect((res) => {
            resolve(res)
          })
          .exec()
      })
    },
    onOpenCode(n, title) {
      this.$refs.customerServicePopup.onOpen({
        title: title ? title : '联系小蝉同学',
        img: n === 1 ? require('@cdn?b66fe8ae3f5c') : require('@cdn?d30e98a227ee'),
        desc: '长按二维码添加'
      })
    },
    changeExtra_info(val) {
      this.$emit('changeExtra_info', val)
    },
    selecteCategory() {
      this.$refs.cxFiveCategoryRef.onOpen(this.fiveCategorylist, this.selectCategory)
    },
    selecteTag(item) {
      item.isSelected = !item.isSelected
      this.filterParams = {}
      this.selectList
        .filter((item) => item.isSelected)
        .map((item) => {
          this.filterParams[item.keyName] = item.value
        })
      console.log(this.filterParams, 'filterParams')
      this.$forceUpdate()
      this.$emit('getFilterGoods', this.filterParams)
    },
    // 获取快捷筛选列表
    async getSelectList() {
      try {
        const {
          data: { data, errCode }
        } = await getSelectGoodsList()
        this.selectList = data.list ?? []
        this.$nextTick(() => {
          this.getDomBottom()
        })
      } catch (e) {
        console.log(e)
      }
    },
    async getHotList() {
      const {
        data: { data, errCode }
      } = await getHotBannerKV()
      this.hotList = data?.list
    },
    openFilterPopup() {
      this.$refs.filtrateGoodsPopupRef.onOpen(this.filterParams)
    },
    confirmParams(obj = {}) {
      this.filterParams = obj
      this.updateBannerData(obj)
      this.$emit('getFilterGoods', this.filterParams)
    },
    updateBannerData(obj) {
      this.selectList.forEach((item) => {
        item.isSelected = false
      })
      for (const key in obj) {
        this.selectList.forEach((item) => {
          if (item.keyName === key && item.value === obj[key]) {
            item.isSelected = true
          }
        })
      }
    },
    onSelectSearch(category) {
      this.selectCategory = clone(category)
      const categoryFather = this.selectCategory[0]?.categoryFather ?? []
      this.categoryName =
        categoryFather.length > 0 ? categoryFather[0] : this.selectCategory[0]?.cat_name ?? '商品类目'
      console.log(this.selectCategory)
      this.$emit('getFilterCategory', this.selectCategory)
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
    getNumberShow,
    formatPenny,
    hasPath,
    path,
    getRect,
    onClickDetail(item) {
      trackEvent(
        'Search',
        'Click',
        'GoodsDetail',
        JSON.stringify({
          product_id: item.product_id,
          activity_id: item.activity_id,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(',')
        })
      )
      if (this.shouldReportClick) {
        try {
          report({
            first_category: '',
            big_category: '',
            action: 'click_jx_product',
            keyword: this.keyword,
            result_num: item.result_num,
            location: 'detail',
            page: item.page,
            request_id: item.request_id,
            result_array: [item.product_id]
          })
        } catch (e) {
          console.log(e)
        }
      }
      if (this.from_index == FROMINDEX_WELFARE) {
        trackEvent('CicadaChooseWelfareDetails', 'Click', 'CicadaChooseGoods', '', {
          product_info: {
            product_id: item.product_id,
            activity_id: item.activity_id,
            match_id: item.match_id
          }
        })
      }
      if (this.from_index == FROMINDEX_SHOP_DETAIL) {
        trackEvent('ShopDetail', 'Click', 'Goods', '', {
          product_info: {
            product_id: item.product_id,
            activity_id: item.activity_id,
            match_id: item.match_id
          }
        })
      }
      if (this.from_index == FROMINDEX_HOME) {
        trackEvent('选品', '点击', '查看商品详情', {
          product_info: {
            product_id: item.product_id,
            activity_id: item.activity_id,
            match_id: item.match_id
          }
        })
      }
      if (this.isFirstBanner === 1) {
        trackEvent('什么值得卖', '点击', '商品', item.product_id)
      }
      if (this.isFirstBanner === 2) {
        trackEvent('分享赚', '点击', '商品', item.product_id)
      }
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.from_index,
          request_id: item.request_id,
          reportKeyword: encodeURIComponent(this.keyword)
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    async getBsList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getRecommendedBsList({ search: this.keyword })
        const { rate_best, sale_best, ...temp } = data
        const product_list = [sale_best, rate_best].filter((item) => item)
        this.bsInfo = { ...temp, product_list }
      } catch (error) {
        console.log('🚀 ~ getBsList ~ error:', error)
      }
    },
    goShopDetail(code) {
      if (this.bsInfo.recommended_type === 'shop') {
        uni.navigateTo({
          url: '/pagesA/shop/detail?shop_id=' + code
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.sort-type {
  height: 90rpx;
  background: #f5f5f5;
}

.similar-line {
  width: 100rpx;
  height: 1rpx;
  background: #e9e9e9;
}
//.item-list {
//  display: grid;
//  grid-template-columns: 1fr 1fr;
//  grid-gap: 24rpx;
//}
.tag-item-box {
  display: flex;
  height: 55rpx;
  padding: 0 32rpx;
  margin-left: 12rpx;
  font-size: 24rpx;
  color: #333;
  background: #fff;
  border: 2rpx solid #d1d1d1;
  border-radius: 80rpx;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}

.isSelectedTag {
  color: #ff5628;
  background: #fff6f3;
  border: 2rpx solid #ff5628;
}

.shop-container {
  ::v-deep .u-image__error {
    background-color: transparent !important;
  }
}
</style>
