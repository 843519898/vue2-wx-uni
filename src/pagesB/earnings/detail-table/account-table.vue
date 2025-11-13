<template>
  <div class="rounded-20 py-30 px-24 bg-f">
    <div class="flex align-items-center justify-content-space-between">
      <div class="flex align-items-center">
        <div class="text-#666 text-24">字段</div>
        <img src="@cdn?2f1f3e9337c5" class="w-24 h-24 ml-8" alt="" @click="fieldSetting" />
      </div>
      <table-select-filter :default-obj="{ id: 'total_pay_amount', label: '总销售额' }" @change="filterChange" />
    </div>
    <div class="mt-30 relative">
      <configurable-table :columns="filterAfterColumn" :table-data="formatHtml" @click-item="clickItem" />
      <slot></slot>
    </div>
    <field-setting-popup ref="fieldSettingPopupRef" @ok="fieldSettingSave" />
  </div>
</template>

<script>
import TableSelectFilter from '../components/table-select-filter.vue'
import { getColumnListWithName, slsColumnList, listConversion } from '../enum'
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
    }
  },
  data() {
    return {
      accountCardColumnList: getColumnListWithName('account') ?? []
    }
  },
  computed: {
    filterAfterColumn() {
      return this.accountCardColumnList.filter((item) => {
        return item.show === true
      })
    },
    formatHtml() {
      return listConversion(this.list, this.accountCardColumnList, 'accountHtml', true)
    }
  },
  methods: {
    filterChange(obj) {
      this.$emit('filterChange', obj)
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
    },
    clickItem(item) {
      this.$emit('click-item', item)
    }
  }
}
</script>

<style lang="scss" scoped></style>
