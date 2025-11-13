<template>
  <div class="mt16">
    <div class="br24">
      <div class="flex justify-between items-center">
        <scroll-view class="h-full mb-16 pl-8" scroll-x="true" style="width: 548rpx">
          <div class="flex items-center">
            <div
              v-for="item in sortSelect"
              :key="item.key"
              class="flex justify-center items-center text-24 px-24 py-10 rounded-40 mr-16"
              style="word-break: keep-all"
              :class="
                item.key === sort_column
                  ? 'bg-#FFEDE8 cFF5628 border-#FF5628 border-0.5 border-solid'
                  : 'c1D2129 bg-#fff border-0.5 border-solid border-#FFF'
              "
              @click="onChangeSort(item.key)"
            >
              {{ item.name }}
            </div>
            <div
              class="flex justify-center items-center text-24 px-24 py-10 rounded-40"
              style="word-break: keep-all"
              :class="
                is_cx_product === 1
                  ? 'bg-#FFEDE8 cFF5628 border-#FF5628 border-0.5 border-solid'
                  : 'c1D2129 bg-#fff border-0.5 border-solid border-#FFF'
              "
              @click="onIsCxProductChange"
            >
              蝉选高佣商品
            </div>
          </div>
        </scroll-view>
        <div
          class="flex-center text-28 px-32 mb-16"
          style="word-break: keep-all"
          :class="sortPopupActive ? 'cFF5628' : 'c4E5969'"
          @click="onClickRight"
        >
          筛选
          <img :src="sortImgUrl" class="ml-8 w-28 h-28" />
        </div>
      </div>

      <div>
        <div v-for="(item, index) in goodsList" :key="index">
          <sell-similar-item
            :source_position="source_position"
            :item="item"
            :show-check-box="showCheckBox"
            :from_index="from_index"
            :good-detail-from-index="goodDetailFromIndexFromInject || goodDetailFromIndex"
            :current-tab="currentTab"
            :add_source="add_source"
            @addUser="addUser(item, index)"
            @onChangeBox="onChangeBox"
            @changeFav="(val) => changeFav(val, index)"
            @onOpenCode="onOpenCode"
          >
            <div v-if="showCheckBox" slot="checkbox" class="flex-shrink-0 flex align-items-center">
              <u-checkbox-group v-model="item.checkboxValue" @change="onCheckChange($event, item.product_id)">
                <u-checkbox
                  :name="item.product_id"
                  size="36rpx"
                  shape="circle"
                  active-color="#FF5628"
                ></u-checkbox>
              </u-checkbox-group>
            </div>
          </sell-similar-item>
          <!--          <u-line v-if="index !== goodsList.length - 1" margin="36rpx 0 24rpx 0" color="#EBEDF0"></u-line>-->
        </div>
      </div>
    </div>
    <no-data-com v-if="loadingGoods === 'nomore' && goodsList.length === 0" title="暂无数据"></no-data-com>
    <u-loadmore
      v-else
      :margin-top="24"
      :status="loadingGoods"
      icon-color="#FF7752"
      @loadmore="getMoreList"
    ></u-loadmore>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :add_source="add_source"
      :from_index="from_index"
    ></dou-showcase-popup>
    <search-param-popup
      ref="SearchParamPopupRef"
      @confirmParams="confirmParams"
      @change="onChangeSortActive"
    ></search-param-popup>
    <new-customer-service-popup ref="customerServicePopup"></new-customer-service-popup>
  </div>
</template>

<script>
import { formatNumber, getNumberShow } from '@/utils/tools'
import { filter, hasPath, indexOf, pluck } from 'ramda'
import SellSimilarItem from './sell-similar-item'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import SearchParamPopup from './search-param-popup'
import { reportWxEvent, trackEvent } from '@/common/event'
import NewCustomerServicePopup from '@/components/common/new-customer-service-popup'

export default {
  name: 'SellGoodsItem',
  components: { NewCustomerServicePopup, SearchParamPopup, DouShowcasePopup, SellSimilarItem },
  inject: ['trackPoint', 'getGoodDetailFromIndex'],
  props: {
    source_position: {
      type: String,
      default: ''
    },
    product_list: {
      type: Array,
      default: () => []
    },
    category_map: {
      type: Array,
      default: () => []
    },
    loadingGoods: {
      type: String,
      default: () => 'loading'
    },
    showCheckBox: {
      type: Boolean,
      default: () => false
    },
    from_index: {
      type: String,
      default: () => ''
    },
    // 跳到商品详情页的fromIndex
    goodDetailFromIndex: {
      type: String,
      default: () => ''
    },
    add_source: {
      type: Number,
      default: () => 0
    },
    currentTab: {
      type: Number,
      default: () => 0
    },
    searchParams: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    const isCxProduct =
      typeof this.searchParams.is_cx_product === 'undefined' ? 0 : this.searchParams.is_cx_product
    return {
      goodsList: [],
      checkboxList: [],
      checkboxGoodsList: [],
      sort_column: this.searchParams.sort_column || 'amount',
      is_cx_product: isCxProduct, // 是否是蝉选高佣，0不限，1是
      checkRecordList: [], // 记录选中的check
      sortPopupActive: false
    }
  },
  computed: {
    goodDetailFromIndexFromInject() {
      return this?.getGoodDetailFromIndex?.() ?? ''
    },
    sortSelect() {
      return [
        {
          name: '按销售额降序',
          key: 'amount'
        },
        {
          name: '按销量降序',
          key: 'volume'
        }
      ]
    },
    sortImgUrl() {
      return this.sortPopupActive ? require('@cdn?494f85514ab8') : require('@cdn?758bb718780f')
    }
  },
  watch: {
    product_list(newVal, oldVal) {
      this.goodsList = newVal
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    getMoreList() {},
    addUser(item, index) {
      console.log(this.from_index, 'from_indexfrom_index')
      this?.trackPoint?.(item, this.from_index)
      this.$refs.douShowcasePopup.onOpen([item], index)
    },
    onClickLeft() {
      this.$refs.pickerComRef.show = true
    },
    confirmParams(obj) {
      console.log('🚀 ~ confirmParams ~ obj:', obj)
      if (obj) {
        this.sort_column = obj.sort_column
        this.is_cx_product = obj.is_cx_product
      }
      this.$emit('onSearchList', {
        sort_column: this.sort_column,
        is_cx_product: this.is_cx_product,
        ...obj
      })
    },
    onClickRight() {
      trackEvent(
        this.currentTab === 0
          ? 'BulletinDetailsLiveTab'
          : this.currentTab === 1
          ? 'BulletinDetailsVideosTab'
          : 'BulletinDetailsProductsTab',
        'Click',
        'Screen'
      )
      reportWxEvent(
        this.currentTab === 0
          ? 'bulletindetailslivetab_click_screen'
          : this.currentTab === 1
          ? 'bulletindetailsvideostab_click_screen'
          : 'bulletindetailsproductstab_click_screen'
      )
      this.$refs.SearchParamPopupRef.onOpen(this.category_map, this.currentTab, {
        sort_column: this.sort_column,
        is_cx_product: this.is_cx_product,
        ...this.searchParams
      })
    },
    getCheckBox() {
      const isEven = (n) => n.checkboxValue.length > 0
      return [...this.checkboxList, ...(this.goodsList |> filter(isEven))]
    },
    onChangeBox(e) {
      this.checkboxList = e
    },
    changeFav(val, index) {
      this.$emit('changeFav', val, index)
    },
    onChangeSort(key) {
      if (key === this.sort_column) {
        return
      }
      this.sort_column = key
      this.$emit('onSearchList', {
        ...this.searchParams,
        sort_column: this.sort_column,
        is_cx_product: this.is_cx_product
      })
      trackEvent(
        this.currentTab === 0
          ? 'BulletinDetailsLiveTab'
          : this.currentTab === 1
          ? 'BulletinDetailsVideosTab'
          : 'BulletinDetailsProductsTab',
        'Click',
        'Rank'
      )
      reportWxEvent(
        this.currentTab === 0
          ? 'bulletindetailslivetab_click_rank'
          : this.currentTab === 1
          ? 'bulletindetailsvideostab_click_rank'
          : 'bulletindetailsproductstab_click_rank'
      )
    },
    onOpenCode() {
      this.$refs.customerServicePopup.onOpen({
        title: '联系小蝉同学',
        img: require('@cdn?5c6b7cdc9abf'),
        desc: '长按二维码联系'
      })
    },
    onIsCxProductChange() {
      this.is_cx_product = this.is_cx_product === 1 ? 0 : 1
      this.$emit('onSearchList', {
        ...this.searchParams,
        sort_column: this.sort_column,
        is_cx_product: this.is_cx_product
      })
    },
    onCheckChange(value, product_id) {
      if (value && value.length > 0) {
        this.checkRecordList.push(...value)
      } else {
        this.checkRecordList = this.checkRecordList.filter((i) => i !== product_id)
      }
      this.$emit('updateCheckRecord', this.checkRecordList)
      this.$nextTick(() => {
        const list = this.getCheckBox()
        this.$emit('updateCheckObj', { select: list.length, total: this.goodsList.length })
      })
    },
    resetCheckRecord() {
      this.checkRecordList = []
    },
    reverseAllCheckBox() {
      this.goodsList.forEach((i) => {
        i.checkboxValue = []
      })
    },
    onChangeSortActive(value) {
      console.log('🚀 ~ onChangeSortActive ~ value:', value)
      this.sortPopupActive = value
    }
  }
}
</script>

<style lang="scss" scoped></style>
