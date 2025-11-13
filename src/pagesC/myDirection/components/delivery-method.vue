<template>
  <div>
    <div class="text-28 text-#333 font-600 mt-40">带货方式</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in commerce_type_list"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          commerce_type === item.keyValue ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary' : ''
        ]"
        @click="onClickCommerce(item)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in shareableQuickFilter"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyValue] === item.value
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickPrice(item)"
      >
        {{ item.name }}
      </div>
    </div>
  </div>
</template>

<script>
import { commerce_type_list, shareableQuickFilter } from '../selectList'

export default {
  name: 'DeliveryMethod',
  data() {
    return {
      commerce_type_list,
      shareableQuickFilter,
      queryParams: {},
      commerce_type: '',
      filterParamsList: ['shareable']
    }
  },
  methods: {
    onClickCommerce(item) {
      this.commerce_type = this.commerce_type === item.keyValue ? '' : item.keyValue
      this.$emit('changeQueryParams', this.isShowRed(), 2)
    },
    onClickPrice(item, onResetData = false, isGetDomHeight = false) {
      if (this.queryParams[item.keyValue] === item.value) {
        this.queryParams[item.keyValue] = undefined
      } else {
        this.queryParams[item.keyValue] = item.value
      }
      this.$forceUpdate()
      if (isGetDomHeight) {
        this.$emit('isGetDomHeight')
      }
      this.$emit('changeQueryParams', this.isShowRed(), 2)
    },
    setQueryParams(queryParams) {
      let arr = ['has_live', 'has_video', 'has_other']
      for (let key in queryParams) {
        if (arr.some((obj) => obj === key) && queryParams[key] === 2) {
          this.commerce_type = key
        }
        if (this.filterParamsList.some((obj) => obj === key)) {
          this.queryParams[key] = queryParams[key]
        }
        console.log(this.commerce_type, 'commerce_type')
      }
      this.$forceUpdate()
      console.log(this.queryParams, 'queryParams,queryParamsqueryParams')
      this.$emit('changeQueryParams', this.isShowRed(), 2)
    },
    getQueryParams() {
      let obj = {}
      if (this.commerce_type) {
        let params = {}
        params[this.commerce_type] = 2
        obj = {
          ...params,
          ...this.queryParams
        }
      } else {
        obj = {
          ...this.queryParams
        }
      }
      return Object.keys(obj)
        .filter((key) => obj[key] !== undefined)
        .reduce((result, key) => {
          result[key] = obj[key]
          return result
        }, {})
    },
    isShowRed() {
      let show = false
      for (let key in this.queryParams) {
        if (this.queryParams[key]) {
          show = true
        }
      }
      if (this.commerce_type) {
        show = true
      }
      return show
    },
    onReset() {
      this.commerce_type = ''
      this.queryParams = {}
    }
  }
}
</script>
<style scoped lang="scss"></style>
