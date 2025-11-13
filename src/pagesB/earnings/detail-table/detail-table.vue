<template>
  <div class="rounded-20 py-30 px-24 bg-f">
    <div class="flex align-items-center justify-content-space-between">
      <div class="flex align-items-center">
        <div class="text-#666 text-24">字段</div>
        <img src="@cdn?2f1f3e9337c5" class="w-24 h-24 ml-8" alt="" @click="fieldSetting" />
      </div>
      <table-select-filter
        :default-obj="{ id: 'key', label: '时间' }"
        :filter-list="filterList"
        @change="filterChange"
      />
    </div>
    <div class="mt-30 relative">
      <configurable-table :columns="filterAfterColumn" :table-data="formatHtml" />
      <slot></slot>
    </div>
    <field-setting-popup ref="fieldSettingPopupRef" @ok="fieldSettingSave" />
  </div>
</template>

<script>
import TableSelectFilter from '../components/table-select-filter.vue'
import { getColumnListWithName, slsColumnList, listConversion, tableOrderFilterList } from '../enum'
import FieldSettingPopup from '../components/field-setting-popup.vue'
import ConfigurableTable from '../components/configurable-table.vue'
export default {
  components: {
    TableSelectFilter,
    FieldSettingPopup,
    ConfigurableTable
  },
  props: {
    list: {
      default: () => [],
      type: Array
    },
    formData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      shopCardColumnList: getColumnListWithName('order') ?? [],
      filterList: tableOrderFilterList
    }
  },
  computed: {
    filterIn1Day() {
      return this.formData.start_date === this.formData.end_date
    },
    filterAfterColumn() {
      return this.shopCardColumnList.filter((item) => {
        return item.show === true
      })
    },
    formatHtml() {
      // 同一天内的过滤，时间展示为小时段
      const columnList = JSON.parse(JSON.stringify(this.shopCardColumnList))
      if (this.filterIn1Day) {
        columnList.find((item) => item.field === 'key').formatType = 'hourPeriodMet'
      }
      let rst = listConversion(this.list, columnList)
      return rst
    }
  },
  methods: {
    filterChange(obj) {
      this.$emit('filterChange', obj)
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
      slsColumnList('order', this.shopCardColumnList)
    }
  }
}
</script>

<style lang="scss" scoped></style>
