<template>
  <div>
    <div class="text-28 text-#333 font-600">带货信息</div>
    <div class="text-#86909C text-24 mt-40 mb-20">商品类目</div>
    <div
      class="px-20 py-14 flex items-center bg-#FFF rounded-30 text-#333 text-24 justify-between border-2 border-solid border-#EBEDF0"
      @click="changeCategory"
    >
      <div class="ellipsis-1">{{ queryParams.category_name }}</div>
      <img src="@cdn?b5f3a046e898" class="w-28 h-28" />
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">价格</div>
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
    <div class="text-#86909C text-24 mt-20 mb-20">佣金特点（多选）</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in is_commission_List"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyValue] === item.value
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickPrice(item, false, item.keyValue === 'cx_high_commission')"
      >
        {{ item.name }}
      </div>
    </div>
    <template v-if="queryParams.cx_high_commission === 1">
      <div class="text-#86909C text-24 mt-20 mb-20">活动到期剩余时间</div>
      <div class="grid grid-cols-3 gap-20 mt-20">
        <div
          v-for="(item, index) in promotion_end_time_list"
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
    </template>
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
    <div class="text-#86909C text-24 mt-40 mb-20">7日销量</div>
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
    <div class="text-#86909C text-24 mt-40 mb-20">7日关联达人</div>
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
    <div class="text-#86909C text-24 mt-40 mb-20">出单率</div>
    <div class="flex items-center">
      <input
        v-model="formData.day_order_rate_min"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最小值（%）"
        placeholder-style="color: #BABBBC"
        maxlength="2"
        @input="fpNumInput($event, 'day_order_rate', 'day_order_rate_min')"
      />
      <div class="w-24 h-2 bg-#202629 ml-20 mr-20 flex-shrink-0"></div>
      <input
        v-model="formData.day_order_rate_max"
        type="number"
        class="text-#333 text-24 border-2 border-solid border-#EBEDF0 h-64 rounded-40 flex-1 text-center"
        placeholder="最大值（%）"
        placeholder-style="color: #BABBBC"
        maxlength="2"
        @input="fpNumInput($event, 'day_order_rate', 'day_order_rate_max')"
      />
    </div>
    <div class="text-#86909C text-24 mt-40 mb-20">7日浏览量</div>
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
    <cx-five-category ref="cxFiveCategoryRef" @ok="onSelectSearch"></cx-five-category>
  </div>
</template>

<script>
import {
  priceQuickFilter,
  cosRatioQuickFilter,
  is_commission_List,
  volumeQuickFilter,
  promotion_end_time_list
} from '../selectList'
import { showToast } from '@/utils/tools'
import CxFiveCategory from '../../components/cx-fiveCategory'
import { clone, filter, indexOf, join, map, pluck, remove, split, tail } from 'ramda'

export default {
  name: 'DeliveryInfo',
  components: { CxFiveCategory },
  inject: ['getFiveCategoryList'],
  data() {
    return {
      formData: {},
      priceQuickFilter,
      cosRatioQuickFilter,
      is_commission_List,
      volumeQuickFilter,
      promotion_end_time_list,
      queryParams: {},
      filterParamsList: [
        'category_id',
        'category_name',
        'activity_price',
        'cos_ratio',
        'cx_high_commission',
        'is_highest_commission',
        'is_commission_stable',
        'is_high_ratio_group',
        'promotion_end_time',
        'cos_fee',
        'volume',
        'author_count',
        'day_order_rate',
        'pv_count'
      ] // 这个是需要过滤掉多余字段queryParams,仅保留数组里面的字段
    }
  },
  computed: {
    fiveCategoryList() {
      return this.getFiveCategoryList?.() ?? []
    }
  },
  methods: {
    changeCategory() {
      this.$refs.cxFiveCategoryRef.onOpen(this.fiveCategoryList, [], this.queryParams.category_id)
      // uni.navigateTo({
      //   url: `/pagesA/myDirection/addDirection?category_id=${encodeURIComponent(
      //     JSON.stringify(this.queryParams.category_id)
      //   )}`
      // })
    },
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
        if (
          queryParams[key]?.toString().includes('-') &&
          this.filterParamsList.some((obj) => obj === key && key !== 'category_id' && key !== 'category_name')
        ) {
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
      console.log(this.formData, 'formData')
      for (let key in this.formData) {
        if (this.formData[key]) {
          let keyName = key.replace(/_max|_min/g, '')
          this.queryParams[keyName] = `${this.formData[`${keyName}_min`] ?? ''}-${
            this.formData[`${keyName}_max`] ?? ''
          }`
        }
      }
      console.log(this.queryParams)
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
        showToast('7日销量最大值不能小于最小值')
        return
      }
      if (
        this.formData.author_count_min !== '' &&
        this.formData.author_count_max !== '' &&
        +this.formData.author_count_min > +this.formData.author_count_max
      ) {
        showToast('7日关联达人最大值不能小于最小值')
        return
      }
      if (
        this.formData.day_order_rate_min !== '' &&
        this.formData.day_order_rate_max !== '' &&
        +this.formData.day_order_rate_min > +this.formData.day_order_rate_max
      ) {
        showToast('出单率最大值不能小于最小值')
        return
      }
      if (
        this.formData.pv_count_min !== '' &&
        this.formData.pv_count_max !== '' &&
        +this.formData.pv_count_min > +this.formData.pv_count_max
      ) {
        showToast('7日浏览量最大值不能小于最小值')
        return
      }
      return true
    },
    onSelectSearch(category) {
      const categoryFatherId = `${category[0]?.categoryFatherId?.join('-') ?? ''}${
        category[0]?.categoryFatherId?.join('-') ? '-' : ''
      }${(category |> pluck('id') |> join('、')) ?? ''}`
      const categoryFatherName = `${category[0]?.categoryFather?.join('-') ?? ''}${
        category[0]?.categoryFather?.join('-') ? '-' : ''
      }${(category |> pluck('cat_name') |> join('、')) ?? ''}`
      this.queryParams['category_id'] = categoryFatherId
      this.queryParams['category_name'] = categoryFatherName
      this.$forceUpdate()
    }
  }
}
</script>
<style scoped lang="scss"></style>
