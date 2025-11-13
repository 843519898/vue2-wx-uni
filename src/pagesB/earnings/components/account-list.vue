<template>
  <div>
    <div>
      <!-- 其他筛选 -->
      <div ref="othorFilterRef" class="bg-f py-24 px-24 othor-filter-box relative">
        <div class="flex justify-content-space-between align-items-center relative">
          <div class="flex flex-wrap" style="gap: 16rpx 0">
            <select-button default-text="排序" :text="saleText" @click="saleDescAscChoose"></select-button>
            <select-button default-text="账号" :text="accountText" @click="accountChoose"></select-button>
            <select-button
              v-if="isTeam"
              default-text="员工"
              :text="staffText"
              @click="staffChoose"
            ></select-button>
          </div>
          <img src="@cdn?0e709db30430" class="w-60 h-60 shrink-0" alt="" @click="accountChoose('keyWord')" />
          <!-- 搜索框 -->
          <div
            class="absolute right-0 top-0 h-full bg-f transition-width duration-500 overflow-hidden flex flex-direction-column justify-content-center"
            :class="[isSearch ? 'w-full' : 'w-0']"
          >
            <div class="flex align-items-center">
              <div class="flex-1 relative">
                <img src="@cdn?a2d3cc8c4e1f" class="w-30 h-30 absolute top-17 left-20 select-none" />
                <u--input
                  ref="uInputRef"
                  v-model="keywordEdit"
                  border="none"
                  placeholder-style="fontSize: '24rpx'"
                  font-size="24rpx"
                  placeholder="请输入员工账号"
                  :custom-style="searchInputStyle"
                  :focus="isInputFocus"
                  :maxlength="20"
                  :clearable="true"
                  @confirm="confirm"
                  @change="confirm"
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
                  {{ tableType === 'table-list' ? '账号列表' : '账号卡片' }}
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
              <account-item-card
                v-for="(item, index) in searchFilterList"
                :key="index"
                :item="item"
                :store-info="storeInfoMap[item.access_id]"
                @click="toAccountDetail(item)"
                @onResetData="getStoreCommissionList()"
                @setViewBoolemWidthField="setViewBoolemWidthField"
              />
            </div>
            <div v-else-if="tableType == 'table-list'" class="pb-18">
              <configurable-table
                :columns="filterAfterColumn"
                :table-data="searchFilterFormatHtmlList"
                @click-item="toAccountDetail"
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
    <!-- 员工选择 -->
    <u-picker
      ref="uPicker"
      :show="staffStatusShow"
      :columns="staffDropList"
      key-name="nick_name"
      confirm-color="#FF5628"
      :loading="staffDropLoading"
      @confirm="staffChooseConfig"
      @cancel="closePicker('staffStatusShow')"
    ></u-picker>
  </div>
</template>

<script>
import SelectButton from './select-button.vue'
import { saleCountFilterList, getColumnListWithName, slsColumnList, listConversion } from '../enum'
import AccountItemCard from './account-item-card.vue'
import ConfigurableTable from './configurable-table.vue'
import FieldSettingPopup from './field-setting-popup.vue'
import SearchMixin from '../search-mixins'
import selectCommonMixins from '../select-common-mixins'
import CardTableSwitch from './card-table-switch.vue'
import DouyinAccroundFilterPopup from './douyin-accround-filter-popup.vue'
import { getOrderTeamAuthorList } from '@/services/module/team-view.js'
import { concat } from 'ramda'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { trackEvent, reportWxEvent } from '@/common/event'
import PersonalMenuPermissions from '../personal-menu-permissions.js'
import { getStoreMergeList } from '@/services/module/store'

const saleFilterDefaultText = '销售额'
export default {
  components: {
    SelectButton,
    AccountItemCard,
    ConfigurableTable,
    FieldSettingPopup,
    CardTableSwitch,
    DouyinAccroundFilterPopup,
    LoadingEmptyBox
  },
  mixins: [SearchMixin, selectCommonMixins, PersonalMenuPermissions],
  props: {
    currentDate: {
      default: '',
      type: [Number, String]
    }
  },
  data() {
    return {
      saleCountFilterList,
      saleFilterText: saleFilterDefaultText,
      accountCardColumnList: getColumnListWithName('account'),
      list: [],
      keyWord: '',
      formatHtml: [],
      storeInfoMap: {}
    }
  },
  computed: {
    filterAfterColumn() {
      return this.accountCardColumnList.filter((item) => {
        return item.show === true
      })
    },
    searchFilterFormatHtmlList() {
      if (!this.keyWord) return this.formatHtml
      return this.formatHtml.filter((item) => {
        return item.author_account.includes(this.keyWord)
      })
    },
    searchFilterList() {
      if (!this.keyWord) return this.list
      return this.list.filter((item) => {
        return item.author_account.includes(this.keyWord)
      })
    },
    isDateText() {
      const j = {
        0: '今天出单账号',
        1: '昨天出单账号',
        2: '近7天出单账号',
        3: '近30天出单账号',
        4: '近60天出单账号',
        5: '近90天出单账号',
        '-1': '自定义周期出单账号'
      }
      return j[this.currentDate]
    },
    isShowPopup() {
      return this.salePickerShow || this.staffStatusShow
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
        } = await getOrderTeamAuthorList(this.formData)
        if (code === 0) {
          const getList = data?.list ?? []
          this.list = concat(this.list, this.setViewBoolem(getList))
          this.formatHtml = concat(
            this.formatHtml,
            listConversion(getList, this.accountCardColumnList, 'accountHtml')
          )
          this.totalCount = data?.page_info?.total_count
        }
        this.getStoreCommissionList()
      } catch (error) {
        console.log(error)
      } finally {
        this.listLoading = false
      }
    },
    /**
     * 获取每个账号的升佣数据
     * @param access_id
     */
    async getStoreCommissionList() {
      try {
        const access_id = this.list.map(({ access_id }) => access_id)
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id,
          is_replaceable: 2,
          need_updated_data: false,
          is_need_access_id_info: 1,
          page: 1,
          size: 1
        })
        this.storeInfoMap = data?.extend?.access_id_info
      } catch (e) {
        console.log(e)
      }
    },
    chooseListType(listType) {
      this.tableType = listType
      this.setCardTypeTrack('账号', listType)
    },
    fieldSetting() {
      const editList = this.accountCardColumnList.filter((item) => {
        return !item.canNotEdit
      })
      this.$refs.fieldSettingPopupRef.open(editList)
    },
    fieldSettingSave(list) {
      const canEditList = this.accountCardColumnList.filter((item) => {
        return item.canNotEdit
      })
      this.accountCardColumnList = [...canEditList, ...list]
      slsColumnList('account', this.accountCardColumnList)
      this.setFieldShowTrack('账号', list)
    },
    toAccountDetail(item) {
      if (item.author_delete_type === 1) {
        uni.showToast({
          title: '该账号已删除,无法查看详情',
          icon: 'none',
          duration: 3000
        })
        return
      }
      trackEvent('IncomeAnalysis', 'Click', '', JSON.stringify({ tab_type: '账号', id: item.author_id }))
      reportWxEvent('incomeanalysis_click_goodsdetail')
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=account&id=${item.author_id}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    toSearch() {
      this.keyword = clone(this.keywordEdit)
      this.confirm()
      this.setFielterListField('nickname', this.keyword)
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
