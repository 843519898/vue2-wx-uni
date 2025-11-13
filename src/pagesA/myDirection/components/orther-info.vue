<template>
  <div>
    <div class="text-28 text-#333 font-600 mt-40">其他信息</div>
    <div class="text-#86909C text-24 mt-40 mb-20">领样销量门槛</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in free_sample_condition_list"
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
    <div class="text-#86909C text-24 mt-40 mb-20">样品库存</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in stock_num_list"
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
    <div class="h-100"></div>
  </div>
</template>

<script>
import { free_sample_condition_list, stock_num_list } from '../selectList'

export default {
  name: 'OrtherInfo',
  data() {
    return {
      free_sample_condition_list,
      stock_num_list,
      queryParams: {},
      filterParamsList: ['free_sample_condition', 'stock_num']
    }
  },
  methods: {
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
      this.$emit('changeQueryParams', this.isShowRed(), 4)
    },
    setQueryParams(queryParams) {
      for (let key in queryParams) {
        if (this.filterParamsList.some((obj) => obj === key)) {
          this.queryParams[key] = queryParams[key]
        }
      }
      this.$forceUpdate()
      this.$emit('changeQueryParams', this.isShowRed(), 4)
    },
    getQueryParams() {
      return Object.keys(this.queryParams)
        .filter((key) => this.queryParams[key] !== undefined)
        .reduce((result, key) => {
          result[key] = this.queryParams[key]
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
      return show
    },
    onReset() {
      this.queryParams = {}
    }
  }
}
</script>
<style scoped lang="scss"></style>
