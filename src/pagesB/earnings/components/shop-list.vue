<template>
  <div>
    <div>
      <!-- 其他筛选 -->
      <div ref="othorFilterRef" class="bg-f py-24 px-24 othor-filter-box">
        <div class="flex justify-content-space-between align-items-center relative">
          <div class="flex flex-wrap" style="gap: 16rpx 0">
            <select-button default-text="排序" :text="saleText" @click="saleDescAscChoose"></select-button>
            <select-button default-text="店铺" :text="shopText" @click="shopShowMet"></select-button>
            <select-button
              default-text="商品类型"
              :text="productTypeText"
              @click="productTypeChoose"
            ></select-button>
          </div>
          <img src="@cdn?0e709db30430" class="w-60 h-60 shrink-0" alt="" @click="shopShowMet('keyWord')" />
          <!-- 搜索框 -->
          <div
            class="absolute right-0 top-0 h-full bg-f transition-[width] duration-500 overflow-hidden flex flex-direction-column justify-content-center"
            :class="[isSearch ? 'w-full' : 'w-0']"
          >
            <div class="flex align-items-center">
              <div class="flex-1 relative">
                <img src="@cdn?a2d3cc8c4e1f" class="w-30 h-30 absolute top-17 left-20" @click="confirm" />
                <u--input
                  ref="uInputRef"
                  v-model="keywordEdit"
                  border="none"
                  placeholder-style="fontSize: '24rpx'"
                  font-size="24rpx"
                  placeholder="请输入店铺名称"
                  :custom-style="searchInputStyle"
                  :focus="isInputFocus"
                  :maxlength="20"
                  :clearable="true"
                  @confirm="confirm"
                  @focus="isInputFocus = true"
                ></u--input>
              </div>
              <div class="ml-16 text-24 shrink-0" @click="closeSearch">取消</div>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-24 relative" :class="[tableType === 'table-list' ? 'bg-f' : 'bg-#f5f5f5']">
        <div class="px-24 pt-24 card-title-box h-184">
          <div class="flex justify-content-space-between">
            <div class="flex items-baseline">
              <div class="flex flex-direction-column align-items-center">
                <div class="text-#333 text-28 font-600 leading-48">
                  {{ tableType === 'table-list' ? '店铺列表' : '店铺卡片' }}
                </div>
                <div class="w-32 h-8 rounded-4 bg-#ff5628"></div>
              </div>
              <div v-if="tableType === 'table-list'" class="ml-24 flex align-items-center" @click="fieldSetting">
                <div class="text-#666 text-24">字段</div>
                <img src="@cdn?2f1f3e9337c5" class="w-24 h-24 ml-8" alt="" />
              </div>
            </div>

            <card-table-switch :def-type="tableType" @change="chooseListType" />
          </div>
        </div>
        <div class="-mt-80 px-24" :class="{ 'bg-f': tableType === 'table-list' }">
          <scroll-view scroll-y class="safe-area-inset-bottom">
            <div v-if="tableType == 'card' && list.length > 0">
              <shop-item-card
                v-for="(item, index) in searchFilterList"
                :key="index"
                :item="item"
                @click="toShopDetail(item)"
                @setViewBoolemWidthField="setViewBoolemWidthField"
              />
            </div>
            <div v-else-if="tableType == 'table-list'" class="pb-18">
              <configurable-table
                :columns="filterAfterColumn"
                :table-data="searchFilterFormatHtmlList"
                @click-item="toShopDetail"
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
    <cx-position-select-popup ref="cxPositionSelectRef" @ok="saleSelect" />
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
import SelectButton from './select-button.vue'
import { saleCountFilterList, getColumnListWithName, slsColumnList, listConversion } from '../enum'
import CxPositionSelectPopup from '@/pagesB/components/cx-position-select-popup.vue'
import ShopItemCard from './shop-item-card.vue'
const saleFilterDefaultText = '销售额'
import ConfigurableTable from './configurable-table.vue'
import FieldSettingPopup from './field-setting-popup.vue'
import SearchMixin from '../search-mixins'
import selectCommonMixins from '../select-common-mixins'
import CardTableSwitch from './card-table-switch.vue'
import ShopFilterPopup from './shop-filter-popup.vue'
import { getShopList } from '@/services/module/team-view.js'
import { concat } from 'ramda'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { trackEvent, reportWxEvent } from '@/common/event'

export default {
  components: {
    SelectButton,
    CxPositionSelectPopup,
    ShopItemCard,
    ConfigurableTable,
    FieldSettingPopup,
    CardTableSwitch,
    ShopFilterPopup,
    LoadingEmptyBox
  },
  mixins: [SearchMixin, selectCommonMixins],
  data() {
    return {
      saleCountFilterList,
      saleFilterText: saleFilterDefaultText,
      shopCardColumnList: getColumnListWithName('shop'),
      list: [],
      keyWord: '',
      formatHtml: []
    }
  },
  computed: {
    filterAfterColumn() {
      return this.shopCardColumnList.filter((item) => {
        return item.show === true
      })
    },
    searchFilterFormatHtmlList() {
      if (!this.keyWord) return this.formatHtml
      return this.formatHtml.filter((item) => {
        return item.shop_name.includes(this.keyWord)
      })
    },
    searchFilterList() {
      if (!this.keyWord) return this.list
      return this.list.filter((item) => {
        return item.shop_name.includes(this.keyWord)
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
      if (isFirst) {
        this.formData.page = 1
        this.list = []
        this.formatHtml = []
      }
      this.listLoading = true
      try {
        const {
          data: { data, code }
        } = await getShopList(this.formData)
        if (code === 0) {
          const getList = data?.list ?? []
          this.list = concat(this.list, this.setViewBoolem(getList))
          this.formatHtml = concat(this.formatHtml, listConversion(getList, this.shopCardColumnList, 'shopHtml'))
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
      this.setCardTypeTrack('店铺', listType)
    },
    fieldSetting() {
      const editList = this.shopCardColumnList.filter((item) => {
        return !item.canNotEdit
      })
      this.$refs.fieldSettingPopupRef.open(editList)
    },
    fieldSettingSave(list) {
      const canEditList = this.shopCardColumnList.filter((item) => {
        return item.canNotEdit
      })
      this.shopCardColumnList = [...canEditList, ...list]
      slsColumnList('shop', this.shopCardColumnList)
      this.setFieldShowTrack('店铺', list)
    },
    toShopDetail(item) {
      trackEvent(
        'TeamIncomeShopTab',
        'Click',
        'ShopDetail',
        JSON.stringify({
          shop_id: item.shop_id
        })
      )
      trackEvent('IncomeAnalysis', 'Click', '', JSON.stringify({ tab_type: '店铺', id: item.shop_id }))
      reportWxEvent('incomeanalysis_click_goodsdetail')
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=shop&id=${item.shop_id}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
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
