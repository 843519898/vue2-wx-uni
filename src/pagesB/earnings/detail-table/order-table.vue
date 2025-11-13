<template>
  <div class="rounded-20 py-30 px-24 bg-f">
    <div class="flex align-items-center justify-content-space-between">
      <div class="flex align-items-center">
        <div class="text-#666 text-24">字段</div>
        <img src="@cdn?2f1f3e9337c5" class="w-24 h-24 ml-8" alt="" @click="fieldSetting" />
      </div>
      <table-select-filter
        :default-obj="{ id: 'pay_success_time', label: '付款时间' }"
        :filter-list="filterList"
        @change="filterChange"
      />
    </div>
    <div class="mt-30 relative">
      <configurable-table :columns="filterAfterColumn" :table-data="formatHtml" />
      <loading-empty-box :list-length="list.length" :total="total" :loading="listLoading" @loadmore="loadmore" />
    </div>
    <field-setting-popup ref="fieldSettingPopupRef" @ok="fieldSettingSave" />
  </div>
</template>

<script>
import TableSelectFilter from '../components/table-select-filter.vue'
import {
  getColumnListWithName,
  slsColumnList,
  listConversion,
  orderOrderFilterList,
  orderCardColumnList
} from '../enum'
import FieldSettingPopup from '../components/field-setting-popup.vue'
import ConfigurableTable from '../components/configurable-table.vue'
import { getOrderList } from '@/services/module/team-view.js'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { concat, clone } from 'ramda'

export default {
  components: {
    TableSelectFilter,
    FieldSettingPopup,
    ConfigurableTable,
    LoadingEmptyBox
  },
  props: {
    formData: {
      type: Object,
      default: () => {}
    },
    detailType: {
      type: String,
      default: 'order'
    }
  },
  data() {
    return {
      shopCardColumnList: getColumnListWithName('orderDetailTable', false, orderCardColumnList) ?? [],
      filterList: orderOrderFilterList,
      list: [],
      total: 0,
      listLoading: false,
      form: {},
      flow_point_id: ''
    }
  },
  computed: {
    filterAfterColumn() {
      return this.shopCardColumnList.filter((item) => {
        if (item.field === 'orderHtml') {
          console.log('this.detailType', this.detailType)
          return this.detailType !== 'goods'
        }
        return item.show === true
      })
    },
    formatHtml() {
      console.log('this.shopCardColumnList', this.shopCardColumnList)
      return listConversion(this.list, this.shopCardColumnList)
    }
  },
  watch: {
    formData: {
      handler(newVal) {
        this.form = this.getFormData()
        this.getList(true)
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    loadmore() {
      console.log('loadmore')
      if (this.form.page * this.form.page_size >= this.total) return
      if (this.listLoading) return
      this.form.page++
      this.getList()
    },
    getFormData() {
      const cloneData = clone(this.formData)
      if (this.flow_point_id) {
        cloneData.filter_list.push({ field_name: 'flow_point', field_value: this.flow_point_id })
      }
      return {
        ...cloneData,
        page: 1,
        page_size: 10,
        field_name: 'pay_success_time'
      }
    },
    async getList(isFirst = false) {
      this.listLoading = true
      if (isFirst) {
        this.form.page = 1
        this.list = []
      }
      try {
        const {
          data: { data, errCode }
        } = await getOrderList(this.form)
        if (errCode !== 0) return
        this.list = concat(this.list, data?.list ?? [])
        this.total = data?.page_info?.total_count ?? 0
      } catch (error) {
        console.error(error)
      } finally {
        this.listLoading = false
      }
    },
    filterChange(obj) {
      this.flow_point_id = obj?.id
      const { id } = obj
      const findIdx = this.form.filter_list.findIndex((item) => {
        return item.field_name === 'flow_point'
      })
      if (id && findIdx > -1) {
        this.form.filter_list[findIdx].field_value = id
      } else if (id && findIdx === -1) {
        this.form.filter_list.push({ field_name: 'flow_point', field_value: id })
      } else {
        if (findIdx > -1) {
          this.form.filter_list.splice(findIdx, 1)
        }
      }
      this.getList(true)
      // this.$emit('filterChange', obj)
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
      slsColumnList('orderDetailTable', this.shopCardColumnList)
    }
  }
}
</script>

<style lang="scss" scoped></style>
