<template>
  <view>
    <template v-if="showSort && !showTotalEmpty">
      <sort
        :custom-bar="customBar"
        :type-list="typeList"
        :index-type="indexType"
        show-new-index
        :sort-style="sortStyle"
        :current-sort="currentSort"
        @onClickType="onClickType"
        @selectColor="selectColor"
      />
    </template>
    <!--    <no-data-com v-if="flowList.length === 0 && loadStatus === 'nomore'" :margin-top="150" text="暂无数据" mode="list"></no-data-com>-->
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
        class="c999 font-weight-400 fs24 mt32 mb32 w100p flex align-items-center justify-content-center nowrap"
      >
        <div class="similar-line mr20" />
        暂无&quot;
        <view class="ellipsis">{{ keyword }}</view>
        &quot;匹配商品，为您推荐以下商品
        <div class="similar-line ml20" />
      </view>

      <view :class="['item-list', { 'similar-list': showSimilarList }]" :style="{ minHeight: minHeight }">
        <waterfalls-flow :wf-list="onShowGoodList">
          <template #default="{ item, index }">
            <item
              id-prefix="query-list-item-id-"
              :item="item"
              :index="index"
              @onClickDetail="onClickDetail"
              @goodsExposure="goodsExposure"
            />
            <!--            <search-item-->
            <!--              :item="item"-->
            <!--              :index="index"-->
            <!--              exposure-id="search-item"-->
            <!--              @onClickDetail="onClickDetail"-->
            <!--              @goodsExposure="goodsExposure"-->
            <!--            />-->
          </template>
        </waterfalls-flow>
      </view>
      <u-loadmore
        v-if="!showSimilarList"
        :margin-top="24"
        :status="loadStatus"
        icon-color="#FF7752"
        @loadmore="addRandomData"
      ></u-loadmore>
      <div v-if="!showSimilarList && highCommSuggestList.length > 0">
        <div class="c-#333 text-36 font-600 mt-70 mb-24 px-24">为您推荐相似高佣商品</div>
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
    <customer-service-popup ref="customerServicePopup"></customer-service-popup>
  </view>
</template>

<script>
import Vue from 'vue'
import { formatPenny, getNumberShow, getRect } from '@/utils/tools'
import { hasPath, path } from 'ramda'
import WaterfallsFlow from '@/components/waterfalls-flow/index'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import { cmmRoutes } from '@/routes'
import Sort from '@/pages_kuaishou/selectGoods/components/sort'
import Item from '../../selectGoods/components/item.vue'
import { platformEnum } from '@/store/modules/platform'

export default {
  name: 'SearchList',
  components: {
    Item,
    WaterfallsFlow,
    CustomerServicePopup,
    Sort
  },
  props: {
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
    sortStyle: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      indexType: 0,
      sortIndex: true,
      currentSort: {}
      //customBar: (Vue.prototype.customBar + Vue.prototype.statusBar + 44) + 'px',
    }
  },
  computed: {
    showError() {
      return this.errCode === 50008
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
    onShowGoodList() {
      console.log('=======')
      console.log(this.showSimilarList ? this.similarList : this.flowList)
      return this.showSimilarList ? this.similarList : this.flowList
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
      return this.shouldReport
    }
  },
  watch: {},
  mounted() {
    console.log(platformEnum, 'platformEnum')

    //this.addRandomData();
  },
  methods: {
    goodsExposure({ item, index }) {
      console.log({ item, index })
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
      this.currentSort = {
        ...item,
        sort_type: this.sortIndex ? 'down' : 'up'
      }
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
    onOpenCode(n) {
      this.$refs.customerServicePopup.onOpen({
        title: '联系小蝉同学',
        img: n === 1 ? require('@cdn?00448d313f5e') : require('@cdn?ed0173eeefa4'),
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
    getNumberShow,
    formatPenny,
    hasPath,
    path,
    getRect,
    onClickDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.from_index
        },
        {
          cover: item.cover ?? ''
        },
        platformEnum.KUAISHOU
      )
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
</style>
