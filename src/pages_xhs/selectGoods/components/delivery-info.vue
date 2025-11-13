<template>
  <div>
    <div class="text-28 text-#333 font-600">带货信息</div>
    <div class="text-#86909C text-24 mt-40 mb-20">到手价</div>
    <div class="flex items-center">
      <input
        v-model="formData.activity_price_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值（元）"
        placeholder-style="color: #BABBBC"
        maxlength="4"
        minlength="0"
        @input="fpNumInput($event, 'activity_price', 'activity_price_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.activity_price_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值（元）"
        placeholder-style="color: #BABBBC"
        maxlength="4"
        @input="fpNumInput($event, 'activity_price', 'activity_price_max')"
      />
    </div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in priceQuickFilter"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyValue] === item.value
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickPrice(item, true)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">佣金率</div>
    <div class="flex items-center">
      <input
        v-model="formData.cos_ratio_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值（%）"
        placeholder-style="color: #BABBBC"
        maxlength="2"
        @input="fpNumInput($event, 'cos_ratio', 'cos_ratio_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.cos_ratio_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值（%）"
        placeholder-style="color: #BABBBC"
        maxlength="2"
        @input="fpNumInput($event, 'cos_ratio', 'cos_ratio_max')"
      />
    </div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in cosRatioQuickFilter"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyValue] === item.value
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickPrice(item, true)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">佣金</div>
    <div class="flex items-center">
      <input
        v-model="formData.cos_fee_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值（元）"
        placeholder-style="color: #BABBBC"
        maxlength="4"
        @input="fpNumInput($event, 'cos_fee', 'cos_fee_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.cos_fee_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值（元）"
        placeholder-style="color: #BABBBC"
        maxlength="4"
        @input="fpNumInput($event, 'cos_fee', 'cos_fee_max')"
      />
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">30日销量</div>
    <div class="flex items-center">
      <input
        v-model="formData.volume_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值（元）"
        placeholder-style="color: #BABBBC"
        maxlength="8"
        @input="fpNumInput($event, 'volume', 'volume_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.volume_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值（元）"
        placeholder-style="color: #BABBBC"
        maxlength="8"
        @input="fpNumInput($event, 'volume', 'volume_max')"
      />
    </div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in volumeQuickFilter"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyValue] === item.value
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickPrice(item, true)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">30日合作买手</div>
    <div class="flex items-center">
      <input
        v-model="formData.author_count_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值"
        placeholder-style="color: #BABBBC"
        maxlength="8"
        @input="fpNumInput($event, 'author_count', 'author_count_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.author_count_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值"
        placeholder-style="color: #BABBBC"
        maxlength="8"
        @input="fpNumInput($event, 'author_count', 'author_count_max')"
      />
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">30日浏览量</div>
    <div class="flex items-center">
      <input
        v-model="formData.pv_count_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值"
        placeholder-style="color: #BABBBC"
        maxlength="8"
        @input="fpNumInput($event, 'pv_count', 'pv_count_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.pv_count_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值"
        placeholder-style="color: #BABBBC"
        maxlength="8"
        @input="fpNumInput($event, 'pv_count', 'pv_count_max')"
      />
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">店铺分</div>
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
  </div>
</template>

<script>
import {
  priceQuickFilter,
  cosRatioQuickFilter,
  volumeQuickFilter,
  shop_score_list
} from '@/pages_xhs/myDirection/selectList'
import { showToast } from '@/utils/tools'

export default {
  name: 'DeliveryInfo',
  data() {
    return {
      formData: {},
      priceQuickFilter,
      cosRatioQuickFilter,
      volumeQuickFilter,
      shop_score_list,
      queryParams: {
        activity_price: '',
        cos_ratio: ''
      },
      filterParamsList: [
        'activity_price',
        'cos_ratio',
        'cos_fee',
        'volume',
        'author_count',
        'pv_count',
        'shop_score'
      ] // 这个是需要过滤掉多余字段queryParams,仅保留数组里面的字段
    }
  },
  methods: {
    fpNumInput(event, key, min, max) {
      const value = event.target.value
      const minValue = 0 // 设置最小值为 10，可以根据需求修改
      // 检查输入值是否小于最小值
      if (parseInt(value) < minValue) {
        // 如果小于最小值，你可以进行相应的处理，比如给出提示或者将输入值设为最小值
        this.formData[min] = minValue // 将输入值设为最小值
      } else if (parseInt(value) < 0) {
        // 如果输入值为负数，将其设为0或者执行其他操作
        this.formData[min] = 0 // 将输入值设为0
      } else {
        this.formData[min] = value
      }
      this.queryParams[key] = undefined
      this.$emit('changeQueryParams', this.isShowRed(), 0)
      this.$forceUpdate()
    },
    onClickPrice(item, onResetData = false, isGetDomHeight = false) {
      if (this.queryParams[item.keyValue] === item.value) {
        this.queryParams[item.keyValue] = undefined
      } else {
        this.queryParams[item.keyValue] = item.value
      }
      if (onResetData) {
        this.formData[`${item.keyValue}_min`] = undefined
        this.formData[`${item.keyValue}_max`] = undefined
      }
      this.$forceUpdate()
      this.$emit('changeQueryParams', this.isShowRed(), 0)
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
      this.$emit('changeQueryParams', this.isShowRed(), 0)
    },
    getQueryParams() {
      for (let key in this.formData) {
        if (this.formData[key]) {
          let keyName = key.replace(/_max|_min/g, '')
          this.queryParams[keyName] = `${this.formData[`${keyName}_min`] ?? ''}-${
            this.formData[`${keyName}_max`] ?? ''
          }`
        }
      }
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
      for (let key in this.formData) {
        if (this.formData[key]) {
          show = true
        }
      }
      return show
    },
    onReset() {
      this.formData = {}
      this.queryParams = {}
    },
    judgeValid() {
      if (
        this.formData.activity_price_min !== '' &&
        this.formData.activity_price_max !== '' &&
        +this.formData.activity_price_min > +this.formData.activity_price_max
      ) {
        showToast('价格最大值不能小于最小值')
        return
      }
      if (
        this.formData.cos_ratio_min !== '' &&
        this.formData.cos_ratio_max !== '' &&
        +this.formData.cos_ratio_min > +this.formData.cos_ratio_max
      ) {
        showToast('佣金率最大值不能小于最小值')
        return
      }
      if (
        this.formData.cos_fee_min !== '' &&
        this.formData.cos_fee_max !== '' &&
        +this.formData.cos_fee_min > +this.formData.cos_fee_max
      ) {
        showToast('佣金最大值不能小于最小值')
        return
      }
      if (
        this.formData.volume_min !== '' &&
        this.formData.volume_max !== '' &&
        +this.formData.volume_min > +this.formData.volume_max
      ) {
        showToast('30日销量最大值不能小于最小值')
        return
      }
      if (
        this.formData.author_count_min !== '' &&
        this.formData.author_count_max !== '' &&
        +this.formData.author_count_min > +this.formData.author_count_max
      ) {
        showToast('30日合作买手最大值不能小于最小值')
        return
      }
      if (
        this.formData.pv_count_min !== '' &&
        this.formData.pv_count_max !== '' &&
        +this.formData.pv_count_min > +this.formData.pv_count_max
      ) {
        showToast('30日浏览量最大值不能小于最小值')
        return
      }
      return true
    }
  }
}
</script>
<style scoped lang="scss"></style>
