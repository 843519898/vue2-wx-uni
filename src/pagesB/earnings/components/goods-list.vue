<template>
  <div>
    <div>
      <!-- 其他筛选 -->
      <div class="bg-f py-24 px-24">
        <div class="flex justify-content-space-between align-items-center relative">
          <div class="flex flex-wrap" style="gap: 16rpx 0">
            <select-button default-text="排序" :text="saleText" @click="saleDescAscChoose"></select-button>
            <select-button default-text="账号" :text="accountText" @click="accountChoose"></select-button>
            <select-button default-text="店铺" :text="shopText" @click="shopShowMet"></select-button>
            <select-button
              default-text="商品类型"
              :text="productTypeText"
              @click="productTypeChoose"
            ></select-button>
          </div>
          <img src="@cdn?0e709db30430" class="w-60 h-60 shrink-0" alt="" @click="openSearch('keyWord')" />
          <!-- 搜索框 -->
          <div
            class="absolute right-0 top-0 h-full bg-f transition-width duration-500 overflow-hidden flex flex-direction-column justify-content-center"
            :class="[isSearch ? 'w-full' : 'w-0']"
          >
            <div class="flex align-items-center">
              <div class="flex-1 relative">
                <img
                  src="@cdn?a2d3cc8c4e1f"
                  class="w-30 h-30 absolute top-17 left-20 select-none"
                  @click.stop="toSearch"
                />
                <u--input
                  ref="uInputRef"
                  v-model="keywordEdit"
                  border="none"
                  placeholder-style="fontSize: '24rpx'"
                  font-size="24rpx"
                  placeholder="请输入商品名称"
                  :custom-style="searchInputStyle"
                  :focus="isInputFocus"
                  :maxlength="20"
                  :clearable="true"
                  @confirm="toSearch"
                  @focus="isInputFocus = true"
                ></u--input>
              </div>
              <div class="ml-16 text-24 shrink-0" @click="closeSearch">取消</div>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-24">
        <div class="px-24 pt-24 card-title-box h-184 relative">
          <div class="flex justify-between items-center">
            <div class="flex items-baseline">
              <div class="flex flex-direction-column align-items-center">
                <div class="text-#333 text-28 font-600 leading-48">
                  {{ tableType === 'table-list' ? '商品列表' : '商品卡片' }}
                </div>
                <div class="w-32 h-8 rounded-4 bg-#ff5628"></div>
              </div>
              <div v-if="tableType === 'table-list'" class="ml-24 flex align-items-center">
                <div class="text-#666 text-24">字段</div>
                <img src="@cdn?2f1f3e9337c5" class="w-24 h-24 ml-8" alt="" @click="fieldSetting" />
              </div>
            </div>
            <card-table-switch :def-type="tableType" @change="chooseListType" />
          </div>
        </div>
        <div
          class="px-24 -mt-80 relative"
          :class="[tableType === 'card' ? 'bg-#f5f5f5' : 'bg-f py-30 rounded-20']"
        >
          <scroll-view scroll-y class="safe-area-inset-bottom">
            <div v-if="tableType == 'card' && list.length > 0">
              <goods-item-card
                v-for="(item, index) in list"
                :key="index"
                :item="item"
                @click="toGoodsDetail(item)"
                @setViewBoolemWidthField="setViewBoolemWidthField"
              />
            </div>
            <div v-else-if="tableType == 'table-list'" class="pb-18">
              <configurable-table
                :columns="filterAfterColumn"
                :table-data="formatHtml"
                @click-item="toGoodsDetail"
              />
            </div>
            <loading-empty-box
              :list-length="list.length"
              :total="totalCount"
              :loading="listLoading"
              :background-color="'#fff'"
              @loadmore="loadmore"
            />
          </scroll-view>
        </div>
      </div>
    </div>
    <field-setting-popup ref="fieldSettingPopupRef" @ok="fieldSettingSave" />
    <!-- 销售额 -->
    <u-picker
      ref="uPicker"
      :show="salePickerShow"
      :columns="salePickerColumnList"
      key-name="name"
      confirm-color="#FF5628"
      @confirm="salePickerConfig"
      @cancel="closePicker('salePickerShow')"
    ></u-picker>
    <!-- 账号选择弹框 -->
    <douyin-accround-filter-popup
      ref="douyinAccoundFilterRef"
      :loading="accroundDropLoading"
      @success="accountChoose"
      @ok="accountFilterChoose"
    />
    <!-- 店铺选择弹框 -->
    <shop-filter-popup ref="shopFilterPopupRef" :loading="shopDropLoading" @ok="shopChooseSuccess" />
    <!-- 商品类型选择器 -->
    <u-picker
      ref="uProductTypePicker"
      :show="productTypeShow"
      :columns="productTypeList"
      key-name="name"
      confirm-color="#FF5628"
      @confirm="productTypeConfig"
      @cancel="closePicker('productTypeShow')"
    ></u-picker>
  </div>
</template>

<script>
import ConfigurableTable from './configurable-table.vue'
import GoodsItemCard from './goods-item-card.vue'
import SelectButton from './select-button.vue'
import { getColumnListWithName, slsColumnList, listConversion } from '../enum'
import FieldSettingPopup from './field-setting-popup.vue'
import CardTableSwitch from './card-table-switch.vue'
import selectCommonMixins from '../select-common-mixins'
import { getOrderTeamProductList } from '@/services/module/team-view.js'
import DouyinAccroundFilterPopup from './douyin-accround-filter-popup.vue'
import ShopFilterPopup from './shop-filter-popup.vue'
import { concat, clone } from 'ramda'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import SearchMixins from '../search-mixins'
import { trackEvent, reportWxEvent } from '@/common/event'
export default {
  components: {
    SelectButton,
    GoodsItemCard,
    ConfigurableTable,
    FieldSettingPopup,
    CardTableSwitch,
    DouyinAccroundFilterPopup,
    ShopFilterPopup,
    LoadingEmptyBox
  },
  mixins: [selectCommonMixins, SearchMixins],
  data() {
    return {
      goodsCardColumnList: getColumnListWithName('product'),
      formatHtml: [],
      keywordEdit: '',
      keyword: ''
    }
  },
  computed: {
    filterAfterColumn() {
      return this.goodsCardColumnList.filter((item) => {
        return item.show === true
      })
    },
    isShowPopup() {
      return this.salePickerShow || this.productTypeShow
    }
  },
  watch: {
    isShowPopup(val) {
      this.$emit('toggleScrollLock', val)
    }
  },
  methods: {
    async getList(isFirst = false) {
      if (this.keyword) {
        this.setFielterListField('product_name', this.keyword)
      }
      if (isFirst) {
        this.formData.page = 1
        this.list = []
        this.formatHtml = []
      }
      this.listLoading = true
      try {
        const {
          data: { data, code }
        } = await getOrderTeamProductList(this.formData)
        if (code === 0) {
          const getList = data?.list ?? []
          this.list = concat(this.list, this.setViewBoolem(getList))
          this.formatHtml = concat(
            this.formatHtml,
            listConversion(this.setViewBoolem(getList), this.goodsCardColumnList, 'productHtml')
          )
          this.totalCount = data?.page_info?.total_count
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.listLoading = false
      }
    },
    chooseListType(listType) {
      this.tableType = listType
      this.setCardTypeTrack('商品', listType)
    },
    fieldSetting() {
      const editList = this.goodsCardColumnList.filter((item) => {
        return !item.canNotEdit
      })
      this.$refs.fieldSettingPopupRef.open(editList)
    },
    fieldSettingSave(list) {
      const canEditList = this.goodsCardColumnList.filter((item) => {
        return item.canNotEdit
      })
      this.goodsCardColumnList = [...canEditList, ...list]
      slsColumnList('product', this.goodsCardColumnList)
      this.setFieldShowTrack('商品', list)
    },
    toGoodsDetail(item) {
      trackEvent(
        'TeamIncomeGoodsTab',
        'Click',
        'GoodsDetail',
        JSON.stringify({
          product_id: item.product_id
        })
      )
      trackEvent('IncomeAnalysis', 'Click', '', JSON.stringify({ tab_type: '商品', id: item.product_id }))
      reportWxEvent('incomeanalysis_click_goodsdetail')
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=goods&id=${item.product_id}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    toSearch() {
      this.keyword = clone(this.keywordEdit)
      this.confirm()
      this.setFielterListField('product_name', this.keyword)
      this.getList(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.card-title-box {
  background: linear-gradient(180deg, #fff 0%, #f5f5f5 100%);
  border-radius: 20rpx 20rpx 0 0;
}
</style>
