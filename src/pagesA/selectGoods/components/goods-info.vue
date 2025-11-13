<template>
  <div>
    <div class="text-28 text-#333 font-600 mt-40">商品信息</div>
    <div class="text-#86909C text-24 mt-40 mb-20">品质优选</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in quality_List"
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
    <div class="text-#86909C text-24 mt-40 mb-20">服务保障</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in service_guarantee_list"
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
    <div class="text-#86909C text-24 mt-40 mb-20">商家体验分</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in shop_score_list"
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
    <div class="text-#86909C text-24 mt-40 mb-20">商品模式</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in presell_type_list"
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
import {
  quality_List,
  service_guarantee_list,
  shop_score_list,
  presell_type_list
} from '../../myDirection/selectList'

export default {
  name: 'GoodsInfo',
  data() {
    return {
      formData: {},
      quality_List,
      service_guarantee_list,
      shop_score_list,
      presell_type_list,
      queryParams: {},
      filterParamsList: [
        'low_price',
        'has_shop_brand_tag',
        'has_douyin_goods_tag',
        'reputation_select',
        'has_subsidy_tag',
        'post_free',
        'insurance_freight',
        'is_assured',
        'has_sxt',
        'shop_score',
        'presell_type'
      ]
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
      this.$emit('changeQueryParams', this.isShowRed(), 1)
      if (isGetDomHeight) {
        this.$emit('isGetDomHeight')
      }
    },
    setQueryParams(queryParams) {
      for (let key in queryParams) {
        if (queryParams[key].toString().includes('-') && this.filterParamsList.some((obj) => obj === key)) {
          let arr = queryParams[key].split('-')
          this.formData[`${key}_min`] = arr[0] ?? undefined
          this.formData[`${key}_max`] = arr[1] ?? undefined
        }
        if (this.filterParamsList.some((obj) => obj === key)) {
          this.queryParams[key] = queryParams[key]
        }
      }
      this.$forceUpdate()
      this.$emit('changeQueryParams', this.isShowRed(), 1)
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
      this.formData = {}
      this.queryParams = {}
    }
  }
}
</script>
<style scoped lang="scss"></style>
