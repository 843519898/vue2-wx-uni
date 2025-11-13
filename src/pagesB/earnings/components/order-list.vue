<template>
  <div>
    <div>
      <!-- 其他筛选 -->
      <div class="bg-f py-16 px-24 flex flex-wrap" style="gap: 16rpx 0">
        <select-button default-text="账号" :text="accountText" @click="accountChoose"></select-button>
        <select-button default-text="状态" :text="orderStatusText" @click="orderStatusChoose"></select-button>
        <select-button v-if="isTeam" default-text="员工" :text="staffText" @click="staffChoose"></select-button>
        <select-button default-text="商品类型" :text="productTypeText" @click="productTypeChoose"></select-button>
      </div>
      <!-- 列表 -->
      <div class="mt-24 px-24 relative">
        <scroll-view scroll-y class="safe-area-inset-bottom">
          <order-item-card
            v-for="(item, index) in list"
            :key="index"
            :item="item"
            :form-data="formData"
            @click="orderCardClick"
            @setViewBoolemWidthField="setViewBoolemWidthField"
            @onClickCommission="onClickCommission"
            @onResetData="onResetData"
          />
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
    <!-- 订单状态选择器 -->
    <u-picker
      ref="uOrderPicker"
      :show="orderStatusShow"
      :columns="orderFilterList"
      confirm-color="#FF5628"
      key-name="name"
      @confirm="orderStatusConfig"
      @cancel="closePicker('orderStatusShow')"
    ></u-picker>
    <!-- 账号选择弹框 -->
    <douyin-accround-filter-popup
      ref="douyinAccoundFilterRef"
      :loading="accroundDropLoading"
      @success="accountChoose"
      @ok="accountFilterChoose"
    />
    <error-commission-popup ref="errorCommissionPopupRef"></error-commission-popup>
    <!-- 新增商品类型选择器 -->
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
import OrderItemCard from './order-item-card.vue'
import { getOrderList } from '@/services/module/team-view.js'
import { concat } from 'ramda'
import { orderFilterList } from '../enum'
import DouyinAccroundFilterPopup from './douyin-accround-filter-popup.vue'
import selectCommonMixins from '../select-common-mixins'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { trackEvent, reportWxEvent } from '@/common/event'
import ErrorCommissionPopup from '@/pagesB/components/order/error-commission-popup.vue'
import PersonalMenuPermissions from '../personal-menu-permissions.js'
export default {
  components: {
    ErrorCommissionPopup,
    SelectButton,
    OrderItemCard,
    DouyinAccroundFilterPopup,
    LoadingEmptyBox
  },
  mixins: [selectCommonMixins, PersonalMenuPermissions],
  computed: {
    isShowPopup() {
      return this.orderStatusShow || this.productTypeShow || this.staffStatusShow
    }
  },
  watch: {
    isShowPopup(val) {
      this.$emit('toggleScrollLock', val)
    }
  },
  created() {
    this.formData.field_name = 'pay_success_time'
  },
  methods: {
    async getList(isFirst = false) {
      if (isFirst) {
        this.formData.page = 1
        this.list = []
      }
      this.listLoading = true

      try {
        const {
          data: { data, code }
        } = await getOrderList(this.formData)
        if (code === 0) {
          this.list = concat(this.list, this.setViewBoolem(data?.list ?? []))
          this.totalCount = data?.page_info?.total_count
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.listLoading = false
      }
    },
    orderCardClick(item) {
      trackEvent('IncomeAnalysis', 'Click', '', JSON.stringify({ tab_type: '订单', id: item.product_id }))
      reportWxEvent('incomeanalysis_click_goodsdetail')
      trackEvent('TeamIncomeOrderTab', 'Click', 'OrderDetail')
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=order&id=${item.product_id}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    onClickCommission(item) {
      this.$refs.errorCommissionPopupRef.onOpen(item)
    }
  }
}
</script>
