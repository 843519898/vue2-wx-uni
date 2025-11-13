<template>
  <view>
    <template v-if="showSort">
      <div :style="{ position: showTag ? 'inherit' : 'sticky', top: customBar, zIndex: 99 }">
        <sort
          :type-list="typeList"
          :index-type="indexType"
          show-new-index
          @onClickType="onClickType"
          @selectColor="selectColor"
        />
      </div>
    </template>
    <template v-if="showTag">
      <div
        class="relative bg-f pl12 pr25 pb25 pt10"
        style="position: sticky; z-index: 99"
        :style="{ top: topHeight }"
      >
        <scroll-view scroll-x style="width: 100%">
          <div class="flex">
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
          <img v-if="isHaveQueryParams" src="@cdn?1cb9876cf406" class="w-32 h-32" />
          <img v-else src="@cdn?ec96cf73b129" class="w-32 h-32" />
          <span class="text-24 text-#333 ml-12" :class="[isHaveQueryParams ? '' : 'text-primary']">筛选</span>
        </div>
        <div
          v-if="showSavePallet"
          class="absolute top-100 h-162 w-414 left-180 bg-gradient-to-b box-sizing-border-box from-[#FF6B40] to-[#FF9C72] z-100 rounded-12 pt-18 pl-24 pr-24"
        >
          <img src="@cdn?2549986faa8b" class="w-28 h-16 absolute -top-12 left-192" />
          <div class="cfff font-weight-500 fs-22">将筛选条件保存为“货盘”，自定义专属 选品策略，快速选品</div>
          <div class="flex justify-content-space-between align-items-center mt-18 nowrap">
            <span class="cfff fs-20" @click="onClosePopup">我知道了</span>
            <div>
              <u-button
                type="primary"
                color="#ffffff"
                shape="circle"
                :custom-style="{
                  width: '120rpx',
                  height: '48rpx',
                  color: '#FF5628',
                  fontSize: '20rpx'
                }"
                @click="() => onClickAdd()"
                >立即保存
              </u-button>
            </div>
          </div>
        </div>
      </div>
    </template>
    <!--    <no-data-com v-if="flowList.length === 0 && loadStatus === 'nomore'" :margin-top="150" text="暂无数据" mode="list"></no-data-com>-->
    <div class="pt25 pl25 pr25">
      <div v-if="showError" class="flex pt80 pb80 justify-content-center align-items-center">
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
      <div v-if="showTotalEmpty" class="flex pt80 pb80 justify-content-center align-items-center">
        <img src="@cdn?3fc3a0d19a56" style="width: 200rpx; height: 200rpx" class="flex-shrink-0" />
        <div class="ml24">
          <span class="c999 fs32 font-weight-600">未找到该商品</span>
          <div
            style="width: 336rpx; height: 72rpx; background: #ff5628"
            class="flex br36 align-items-center justify-content-center cfff fs28 font-weight-600 mt24"
            @click="onOpenCode(2)"
          >
            联系专属选品官去招商
          </div>
        </div>
      </div>
      <template v-if="showGoodList">
        <view
          v-if="showSimilarList"
          class="c999 font-weight-400 fs24 mb32 w100p flex align-items-center justify-content-center nowrap"
        >
          <div class="similar-line mr20" />
          暂无&quot;
          <view class="ellipsis">{{ keyword }}</view>
          &quot;匹配商品，为您推荐以下商品
          <div class="similar-line ml20" />
        </view>
        <view :class="['item-list', { 'similar-list': showSimilarList }]" :style="{ minHeight: minHeight }">
          <item
            v-for="(item, index) in onShowGoodList"
            :ref="'homeGoodsListRef' + index"
            :key="index"
            id-prefix="list-item-id-"
            :item="item"
            :index="index"
            :is-edit-status="isEditStatus"
            :show-edit="showEdit"
            @onClickDetail="onClickDetail"
            @goodsExposure="goodsExposure"
          />
        </view>
      </template>
      <u-loadmore
        v-if="showLoadMore"
        :margin-top="24"
        :status="loadStatus"
        icon-color="#FF7752"
        @loadmore="addRandomData"
      ></u-loadmore>

      <view
        v-if="showSimilarList && loadStatus !== 'loading'"
        class="flex align-items-center justify-content-center c999 font-weight-400 fs24"
        style="margin-top: 60rpx"
        @click="onOpenCode(2)"
      >
        没有找到合适商品?&nbsp;&nbsp;<span class="cp">联系专属选品官去招商&nbsp;></span>
      </view>

      <div class="relative -left-24 -mt-108">
        <limit-tips v-if="!showLoadMore && !showSimilarList && !showTotalEmpty && loadStatus !== 'loading'" />
      </div>
    </div>
    <save-pallet-popup ref="savePalletPopupRef" @onSavePallet="onSavePallet"></save-pallet-popup>
    <customer-service-popup ref="customerServicePopup"></customer-service-popup>
    <!--    <filtrate-goods-popup ref="filtrateGoodsPopup" @confirmParams="confirmParams"></filtrate-goods-popup>-->
    <filtrate-goods-popup ref="filtrateGoodsPopupRef" @ok="confirmParams"></filtrate-goods-popup>
    <edit-popup ref="editPopupRef" save-success-text="货盘保存成功！将在【选品】首页推荐商品"></edit-popup>
  </view>
</template>

<script>
import Vue from 'vue'
import { formatPenny, getNumberFloorShow, getNumberShow, getRect } from '@/utils/tools'
import { clone, filter, hasPath, join, path, pluck, take } from 'ramda'
import Sort from './sort'
import { cmmRoutes } from '@/routes'
import { isRelease } from '@/utils/env'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import FiltrateGoodsPopup from './filtrate-goods-popup'
import { report } from '@/services/module/config'
import {
  FROMINDEX_HOME,
  FROMINDEX_SHOP_DETAIL,
  FROMINDEX_WELFARE,
  INDEX_LIBRARY_SERVICR_BIT
} from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import {
  SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL,
  SOURCE_POSITION_LIBRARY_CARD_TO_DETAIL
} from '@/utils/source-point/const'
import SavePalletPopup from './save-pallet-popup.vue'
import LimitTips from '@/components/common/limit-tips.vue'
import { mapGetters } from 'vuex'
import { gls, rls, sls } from '@/utils/storage'
import EditPopup from '../../myDirection/components/edit-popup.vue'
import { api2Code, code2Api } from '../../myDirection/transformFromData'
import dayjs from 'dayjs'
import { savePreference } from '@/services/module/person'
import Item from './item.vue'
import { getHotBannerKV } from '@/services/module/column'

export default {
  name: 'ItemList',
  components: { Item, EditPopup, LimitTips, SavePalletPopup, CustomerServicePopup, FiltrateGoodsPopup, Sort },
  inject: ['getSelectGoodsData', 'getBannerData', 'goEdit', 'showEdit'],
  provide: function () {
    return {
      isEditStatus: () => false,
      showEdit: this.showEdit,
      goEdit: () => {
        this.goEdit()
      },
      quitEdit: () => {},
      getHotList: () => this.hotList ?? []
    }
  },
  props: {
    is_limit: {
      type: Number,
      default: 0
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
    similarList: {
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
    similarTitle: {
      type: String,
      default: () => {
        return '为你推荐'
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
    shouldReport: {
      type: Boolean,
      default: () => {
        return false
      }
    },
    keyword: {
      type: String
    },
    showTag: {
      type: Boolean,
      default: () => false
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
    sourcePosition: {
      type: String,
      default: () => SOURCE_POSITION_LIBRARY_CARD_TO_DETAIL
    },
    tabCurrent: {
      type: Number,
      default: () => 0
    },
    selectCategory: {
      type: Array,
      default: () => []
    },
    showEdit: {
      type: Boolean,
      default: () => false
    },
    isEditStatus: {
      type: Boolean,
      default: () => false
    },
    topHeight: {
      type: String,
      default: '0px'
    }
  },
  data() {
    return {
      isRelease,
      indexType: 0,
      sortIndex: true,
      tagList: [
        {
          tag_name: '创作素材',
          isSelected: false,
          keyName: 'jx_material_status',
          value: 2,
          we: ''
        },
        {
          tag_name: '现货',
          isSelected: false,
          keyName: 'presell_type',
          value: 1,
          we: ''
        },
        {
          tag_name: '体验分高',
          isSelected: false,
          keyName: 'shop_score',
          value: '4.7-',
          we: 'selectionstore_click_screeningexperiencehigh'
        },
        {
          tag_name: '佣金高',
          isSelected: false,
          keyName: 'cos_ratio',
          value: '30-',
          we: 'selectionstore_click_screeninghighlycommission'
        },
        {
          tag_name: '关联达人多',
          isSelected: false,
          keyName: 'author_count',
          value: '5000-',
          we: 'selectionstore_click_screeningmanyrelatedtalents'
        },
        {
          tag_name: '浏览量高',
          isSelected: false,
          keyName: 'pv_count',
          value: '200000-',
          we: 'selectionstore_click_screeningshakegoodstuff'
        },
        { tag_name: '销量高', isSelected: false, keyName: 'volume', value: '50000-', we: '' },
        {
          tag_name: '抖in好物',
          isSelected: false,
          keyName: 'has_douyin_goods_tag',
          value: 1,
          we: 'selectionstore_click_screeningshakegoodstuff'
        },
        {
          tag_name: '安心购',
          isSelected: false,
          keyName: 'is_assured',
          value: 1,
          we: 'selectionstore_click_screeningpeacemindshopping'
        },
        {
          tag_name: '品牌',
          isSelected: false,
          keyName: 'has_shop_brand_tag',
          value: 1,
          we: 'selectionstore_click_screeningbrand'
        }
      ],
      filterParams: {},
      showPopupMore: false,
      hotList: []
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    showError() {
      return this.errCode === 50008 && this.loadStatus !== 'loading'
    },
    showTotalEmpty() {
      return !this.showError && (this?.onShowGoodList?.length ?? 0) === 0 && this.loadStatus === 'nomore'
    },
    showGoodList() {
      return !this.showError && (this.onShowGoodList?.length ?? 0) > 0
    },
    showSimilarList() {
      return (this.similarList?.length ?? 0) > 0
    },
    showLoadMore() {
      return !this.showTotalEmpty && !this.showError && !this.showSimilarList && this.is_limit !== 1
    },
    onShowGoodList() {
      return this.showSimilarList ? this.similarList : this.flowList
    },
    shouldReportClick() {
      // return this.shouldReport
      return isRelease && this.shouldReport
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
    showSavePallet() {
      const arr = this.tagList |> pluck('isSelected') |> filter((n) => n)
      const show = this.showTag && this.tabCurrent !== 0 && arr.length > 0
      return show && this.showPopupMore
    },
    selectList() {
      return this.getSelectGoodsData?.() ?? []
    },
    isHaveQueryParams() {
      const obj = Object.keys(this.filterParams)
        .filter((key) => this.filterParams[key] !== '' || this.filterParams[key] !== 0)
        .reduce((result, key) => {
          result[key] = this.filterParams[key]
          return result
        }, {})
      return Object.keys(obj).length === 0
    }
  },
  watch: {},
  mounted() {
    this.getHotList()
    if (!gls('showSelectGoodsSavePalletPopup')) {
      this.showPopupMore = true
      sls('showSelectGoodsSavePalletPopup', true)
    }
    //this.addRandomData();
    // this.openFilterPopup()
  },
  methods: {
    goodsExposure(params) {
      this.$emit('goodsExposure', params)
    },
    onItemScroll() {
      // setTimeout(() => {
      //   this.flowList.map((item, index) => {
      //     if (item.isBrowse || !item.product_id) {
      //       return item
      //     } else {
      //       const observer = uni.createIntersectionObserver(this)
      //       observer.relativeToViewport({ bottom: -20 }).observe(`#homeGoodsListRef${index}`, async (res) => {
      //         this.$emit('goodsExposure', { item, index })
      //         item.isBrowse = true
      //         observer.disconnect()
      //       })
      //       return item
      //     }
      //   })
      // })
    },
    selecteTag(item) {
      const obj = {
        shop_score: 'ScreeningExperienceHigh',
        cos_ratio: 'ScreeningHighlyCommission',
        author_count: 'ScreeningManyRelatedTalents',
        pv_count: 'ScreeningHighPageViews',
        has_douyin_goods_tag: 'ScreeningShakeGoodStuff',
        is_assured: 'ScreeningPeaceMindShopping',
        has_shop_brand_tag: 'ScreeningBrand'
      }
      obj[item.keyName] ? trackEvent('SelectionStore', 'Click', obj[item.keyName]) : ''
      item.we ? reportWxEvent(item.we) : ''
      item.isSelected = !item.isSelected
      this.filterParams = {}
      this.selectList
        .filter((item) => item.isSelected)
        .map((item) => {
          this.filterParams[item.keyName] = item.value
        })
      this.$emit('getFilterGoods', this.filterParams)
    },
    confirmParams(obj = {}) {
      this.filterParams = obj
      this.$emit('updateBannerData', obj)
      this.$emit('getFilterGoods', this.filterParams)
      let isNoneParams = false
      for (let key in this.filterParams) {
        if (key !== 'has_live' && key !== 'has_video' && this.filterParams[key]) {
          isNoneParams = true
        }
      }
      const date = dayjs().format('YYYY-MM-DD')
      if (gls('isSelectGoodsPalletSearchDate') != date && this.tabCurrent !== 0 && isNoneParams) {
        this.$refs.savePalletPopupRef.onOpen()
        rls('isSelectGoodsPalletSearchDate')
      }
    },
    openFilterPopup() {
      reportWxEvent('selectionstore_click_screening')
      trackEvent('SelectionStore', 'Click', 'Screening')
      this.$refs.filtrateGoodsPopupRef.onOpen(this.filterParams)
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
      this.$emit('onClickType', item, this.sortIndex)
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
    onClickDetail(item) {
      this.$emit('itemClickDetail', item)
      if (this.shouldReportClick) {
        try {
          report({
            first_category: '',
            big_category: '',
            action: 'click_jx_product',
            location: 'detail',
            keyword: this.keyword,
            result_num: item.result_num,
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
      if (this.sourcePosition == SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL) {
        reportWxEvent('commoditysubject_click_productcard')
        trackEvent('CommoditySubject', 'Click', 'ProductCard', item.product_id)
      }
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: item.is_recommend ? INDEX_LIBRARY_SERVICR_BIT : this.from_index,
          request_id: item.request_id,
          reportKeyword: encodeURIComponent(this.keyword),
          source_position: this.sourcePosition,
          index_in_list: item.indexInList
        },
        {
          cover: item.cover ?? ''
        }
      )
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
    onOpenCode(n) {
      this.$refs.customerServicePopup.onOpen({
        title: '联系小蝉同学',
        img: n === 1 ? require('@cdn?b66fe8ae3f5c') : require('@cdn?b98d711e9bd9'),
        desc: '长按二维码联系'
      })
    },
    getObserver(index) {
      return new Promise((resolve) => {
        const observer = uni.createIntersectionObserver(this)
        observer
          .relativeTo('.item-list')
          .relativeToViewport({ bottom: 0 })
          .observe(`.homeGoodsListRef${index}`, (res) => {
            if (res.intersectionRatio > 0) {
              observer.disconnect()
              resolve(res)
            }
          })
      })
    },
    isShowAssured(item) {
      return item.is_assured && (item.presell_type != 1 || !item.has_douyin_goods_tag)
    },
    isShowBrandTag(item) {
      const tempList = [item.presell_type === 1, item.has_douyin_goods_tag, item.is_assured]
      return item.has_shop_brand_tag && tempList.filter((item) => item).length <= 1
    },
    onClosePopup() {
      this.showPopupMore = false
    },
    async onSavePallet() {
      console.log(this.filterParams, 'filterParams')
      const categoryFatherId = `${this.selectCategory[0]?.categoryFatherId?.join('-') ?? ''}${
        this.selectCategory[0]?.categoryFatherId?.join('-') ? '-' : ''
      }${(this.selectCategory |> pluck('id') |> join('、')) ?? ''}`
      const categoryFatherName = `${this.selectCategory[0]?.categoryFather?.join('-') ?? ''}${
        this.selectCategory[0]?.categoryFather?.join('-') ? '-' : ''
      }${(this.selectCategory |> pluck('cat_name') |> join('、')) ?? ''}`
      // this.$refs.editPopupRef.onOpen({
      //   ...api2Code(clone({ ...this.filterParams })),
      //   category_id: categoryFatherId,
      //   category_name: categoryFatherName
      // })
      let formData = {}
      formData = clone({
        ...api2Code(clone({ ...this.filterParams })),
        category_id: categoryFatherId,
        category_name: categoryFatherName
      })
      if (formData.category_id === '') {
        formData.category_id = this.findCategoryIdByName(formData.category_name)
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await savePreference(code2Api(formData))
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '货盘保存成功！将在【选品】首页推荐商品',
          icon: 'none',
          duration: 2000
        })
        uni.$emit('onSuccessLoginEvent') // tabbar页面需要事件触发
      } catch (e) {
        console.log(e)
      }
    },
    onClickAdd() {
      this.showPopupMore = false
      const categoryFatherId = `${this.selectCategory[0]?.categoryFatherId?.join('-') ?? ''}${
        this.selectCategory[0]?.categoryFatherId?.join('-') ? '-' : ''
      }${(this.selectCategory |> pluck('id') |> join('、')) ?? ''}`
      const categoryFatherName = `${this.selectCategory[0]?.categoryFather?.join('-') ?? ''}${
        this.selectCategory[0]?.categoryFather?.join('-') ? '-' : ''
      }${(this.selectCategory |> pluck('cat_name') |> join('、')) ?? ''}`
      this.$refs.editPopupRef.onOpen({
        ...api2Code(clone({ ...this.filterParams })),
        category_id: categoryFatherId,
        category_name: categoryFatherName
      })
    },
    findCategoryIdByName(targetString) {
      const data = this.categoryList

      const stringArray = targetString.split('、')
      const idArray = []

      function findIdRecursive(categories, searchString) {
        for (const category of categories) {
          if (category.cat_name === searchString) {
            idArray.push(category.id)
          }
          if (category.sub_categories && category.sub_categories.length > 0) {
            findIdRecursive(category.sub_categories, searchString)
          }
        }
      }

      for (const str of stringArray) {
        findIdRecursive(data, str)
      }

      const finalString = idArray.join('|')
      return finalString
    },
    async getHotList() {
      const {
        data: { data, errCode }
      } = await getHotBannerKV()
      this.hotList = data?.list
    },
    getNumberShow,
    formatPenny,
    hasPath,
    path,
    getRect,
    getNumberFloorShow,
    take
  }
}
</script>

<style lang="scss" scoped>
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

.sort-type {
  height: 90rpx;
  background: #f5f5f5;
}

.item-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 24rpx;
  //&.similar-list{
  //}
}
</style>
