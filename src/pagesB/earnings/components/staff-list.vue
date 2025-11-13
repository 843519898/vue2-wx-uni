<template>
  <div>
    <div>
      <!-- 其他筛选 -->
      <div ref="othorFilterRef" class="bg-f py-24 px-24 othor-filter-box">
        <div class="relative flex justify-content-space-between align-items-center">
          <div class="flex flex-wrap" style="gap: 16rpx 0">
            <select-button default-text="排序" :text="saleText" @click="saleDescAscChoose"></select-button>
            <select-button
              v-if="isTeam"
              default-text="员工"
              :text="staffText"
              @click="staffChoose"
            ></select-button>
            <select-button v-if="isTeam" default-text="小组" :text="teamText" @click="teamShowMet"></select-button>
          </div>
          <img src="@cdn?0e709db30430" class="w-60 h-60 shrink-0" alt="" @click="openSearch('keyWord')" />
          <!-- 搜索框 -->
          <div
            class="absolute right-0 top-0 h-full bg-f transition-[width] duration-500 overflow-hidden flex flex-direction-column justify-content-center"
            :class="[isSearch ? 'w-full' : 'w-0']"
          >
            <div class="flex align-items-center">
              <div class="flex-1 relative">
                <img
                  src="@cdn?a2d3cc8c4e1f"
                  class="w-30 h-30 absolute top-1/2 left-24"
                  style="transform: translateY(-50%)"
                  @click="confirm"
                />
                <u--input
                  ref="uInputRef"
                  v-model="keywordEdit"
                  border="none"
                  placeholder-style="fontSize: '24rpx'"
                  font-size="24rpx"
                  placeholder="请输入员工名称"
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
                  {{ tableType === 'table-list' ? '员工列表' : '员工卡片' }}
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
              <staff-item-card
                v-for="(item, index) in searchFilterList"
                :key="index"
                :item="item"
                @click="toStaffDetail(item)"
              />
            </div>
            <div v-else-if="tableType == 'table-list'" class="pb-18">
              <configurable-table
                :columns="filterAfterColumn"
                :table-data="searchFilterFormatHtmlList"
                @click-item="toStaffDetail"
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
    <!-- 员工选择 -->
    <u-picker
      ref="uStaffPicker"
      :show="staffStatusShow"
      :columns="staffDropList"
      key-name="nick_name"
      confirm-color="#FF5628"
      :loading="staffDropLoading"
      @confirm="staffChooseConfig"
      @cancel="closePicker('staffStatusShow')"
    ></u-picker>
    <!-- 小组选择 -->
    <u-picker
      ref="uTeamPicker"
      :show="teamDropShow"
      :columns="teamDropList"
      key-name="name"
      confirm-color="#FF5628"
      :loading="teamDropLoading"
      @confirm="teamChooseSuccess"
      @cancel="closePicker('teamDropShow')"
    ></u-picker>
  </div>
</template>

<script>
import SelectButton from './select-button.vue'
import { saleCountFilterList, getColumnListWithName, slsColumnList, listConversion } from '../enum'
import StaffItemCard from './staff-item-card.vue'
import ConfigurableTable from './configurable-table.vue'
import FieldSettingPopup from './field-setting-popup.vue'
import SearchMixin from '../search-mixins'
import selectCommonMixins from '../select-common-mixins'
import { getTeamUserList } from '@/services/module/team-view.js'
import CardTableSwitch from './card-table-switch.vue'
import { concat } from 'ramda'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { trackEvent, reportWxEvent } from '@/common/event'
import PersonalMenuPermissions from '../personal-menu-permissions.js'

export default {
  components: {
    SelectButton,
    StaffItemCard,
    ConfigurableTable,
    FieldSettingPopup,
    CardTableSwitch,
    LoadingEmptyBox
  },
  mixins: [SearchMixin, selectCommonMixins, PersonalMenuPermissions],
  data() {
    return {
      saleCountFilterList,
      staffCardColumnList: getColumnListWithName('staff'),
      list: [],
      keyWord: '',
      formatHtml: []
    }
  },
  computed: {
    filterAfterColumn() {
      return this.staffCardColumnList.filter((item) => {
        return item.show === true
      })
    },
    searchFilterFormatHtmlList() {
      if (!this.keyWord) return this.formatHtml
      return this.formatHtml.filter((item) => {
        return item.name.includes(this.keyWord)
      })
    },
    searchFilterList() {
      if (!this.keyWord) return this.list
      return this.list.filter((item) => {
        return item.name.includes(this.keyWord)
      })
    },
    isShowPopup() {
      return this.salePickerShow || this.staffStatusShow || this.teamDropShow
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
        } = await getTeamUserList(this.formData)
        if (code === 0) {
          const getList = data?.list ?? []
          this.list = concat(this.list, getList)
          this.formatHtml = concat(this.formatHtml, listConversion(getList, this.staffCardColumnList, 'staffHtml'))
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
      this.setCardTypeTrack('员工', listType)
    },
    fieldSetting() {
      const editList = this.staffCardColumnList.filter((item) => {
        return !item.canNotEdit
      })
      this.$refs.fieldSettingPopupRef.open(editList)
    },
    fieldSettingSave(list) {
      const canEditList = this.staffCardColumnList.filter((item) => {
        return item.canNotEdit
      })
      this.staffCardColumnList = [...canEditList, ...list]
      slsColumnList('staff', this.staffCardColumnList)
      this.setFieldShowTrack('员工', list)
    },
    toStaffDetail(item) {
      if (item.member_delete_type === 1) {
        uni.showToast({
          title: '该员工已离组,无法查看详情',
          icon: 'none',
          duration: 5000
        })
        return
      }
      trackEvent('IncomeAnalysis', 'Click', '', JSON.stringify({ tab_type: '员工', id: item.user_id }))
      reportWxEvent('incomeanalysis_click_goodsdetail')
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=staff&id=${item.user_id}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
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
