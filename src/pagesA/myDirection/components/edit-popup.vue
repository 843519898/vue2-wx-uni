<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx">
    <view class="picker-body">
      <view class="picker-title flex-center">
        <text class="text-#333 text-32 font-500">{{ formData.pallet_id ? '编辑货盘' : '添加货盘' }}</text>
      </view>
      <scroll-view :scroll-y="true" class="picker-main">
        <div class="px-30 price-area">
          <div class="py-20 text-#333 text-28 font-600">货盘名称</div>
          <div class="px-20 py-14 flex items-center bg-#f5f5f5 rounded-30 text-#333 text-24">
            <input
              v-model="formData.pallet_name"
              maxlength="10"
              placeholder="请输入货盘名称"
              type="text"
              class="w-full"
            />
          </div>
          <div class="py-20 text-#333 text-28 font-600 mt-20">商品类目</div>
          <div
            class="px-20 py-14 flex items-center bg-#f5f5f5 rounded-30 text-#333 text-24 justify-between"
            @click="changeCategory"
          >
            <div class="ellipsis-1">{{ formData.category_name }}</div>
            <img src="@cdn?b5f3a046e898" class="w-28 h-28" />
          </div>
          <div class="py-20 text-#333 text-28 font-600 mt-20">价格</div>
          <div class="flex align-items-center price-area">
            <div class="mr30">
              <input
                v-model="formData.price_min"
                type="number"
                class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                placeholder="最低价（元）"
                placeholder-style="font-weight: 400"
                maxlength="4"
                @input="fpNumInput($event, 'price_min')"
              />
            </div>
            <div class="price-divide"></div>
            <div class="ml30">
              <input
                v-model="formData.price_max"
                type="number"
                class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                placeholder="最高价（元）"
                placeholder-style="font-weight: 400"
                maxlength="4"
                @input="fpNumInput($event, 'price_max')"
              />
            </div>
          </div>
          <div class="py-20 text-#333 text-28 font-600 mt-20">佣金率</div>
          <div class="flex align-items-center price-area">
            <div class="mr30">
              <input
                v-model="formData.cos_ratio_min"
                type="number"
                class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                placeholder="最低值（%）"
                placeholder-style="font-weight: 400"
                maxlength="2"
                @input="fpNumInput($event, 'cos_ratio_min')"
              />
            </div>
            <div class="price-divide"></div>
            <div class="ml30">
              <input
                v-model="formData.cos_ratio_max"
                type="number"
                class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                placeholder="最高值（%）"
                placeholder-style="font-weight: 400"
                maxlength="2"
                @input="fpNumInput($event, 'cos_ratio_max')"
              />
            </div>
          </div>
          <div class="price-area mt-20">
            <div class="flex align-items-center">
              <div
                v-for="(item, index) in is_commission_List"
                :key="item.key"
                class="price-item w-216! price-preset flex justify-content-center align-items-center c333 fs24"
                :class="{
                  active: formData.is_commission.includes(item.key),
                  mr20: index !== is_commission_List.length - 1
                }"
                @click="changeMultipleKey('is_commission', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
          </div>
          <div v-if="formData.is_commission.includes(3)" class="py-20 text-#333 text-24 mt-20">
            活动到期剩余时间
          </div>
          <div v-if="formData.is_commission.includes(3)" class="price-area">
            <div class="flex align-items-center">
              <div
                v-for="(item, index) in promotion_end_time_list"
                :key="item.key"
                class="price-item w-334! price-preset flex justify-content-center align-items-center c333 fs24"
                :class="{
                  active: formData.promotion_end_time === item.key,
                  mr20: index !== promotion_end_time_list.length - 1
                }"
                @click="changeKey('promotion_end_time', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
          </div>
          <div class="py-20 text-#333 text-28 font-600 mt-20">7日销量</div>
          <div class="flex align-items-center price-area">
            <div class="mr30">
              <input
                v-model="formData.volume_min"
                type="number"
                class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                placeholder="最低值"
                placeholder-style="font-weight: 400"
                @input="fpNumInput($event, 'volume_min')"
              />
            </div>
            <div class="price-divide"></div>
            <div class="ml30">
              <input
                v-model="formData.volume_max"
                type="number"
                class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                placeholder="最高值"
                placeholder-style="font-weight: 400"
                @input="fpNumInput($event, 'volume_max')"
              />
            </div>
          </div>
          <!--          <div class="price-area">-->
          <!--            <div class="flex align-items-center">-->
          <!--              <div-->
          <!--                v-for="(item, index) in volumn_day7_list"-->
          <!--                :key="item.key"-->
          <!--                class="price-item price-preset flex justify-content-center align-items-center c333 fs24"-->
          <!--                :class="{-->
          <!--                  active: formData.volume_day7 === item.key,-->
          <!--                  mr20: index !== volumn_day7_list.length - 1-->
          <!--                }"-->
          <!--                @click="changeKey('volume_day7', item.key)"-->
          <!--              >-->
          <!--                {{ item.name }}-->
          <!--              </div>-->
          <!--            </div>-->
          <!--          </div>-->
          <div class="py-20 text-#333 text-28 font-600 mt-20">创作服务</div>
          <div class="grid grid-gap-20 grid-template-columns-3">
            <div
              v-for="item in creative_services7_list"
              :key="item.key"
              class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
              :class="[formData.creative_services.includes(item.key) ? 'active-item' : '']"
              @click="changeMultipleKey('creative_services', item.key)"
            >
              {{ item.name }}
            </div>
          </div>
          <template v-if="!fold">
            <div class="py-20 text-#333 text-28 font-600 mt-20">7日关联达人</div>
            <div class="flex align-items-center price-area">
              <div class="mr30">
                <input
                  v-model="formData.author_count_min"
                  type="number"
                  class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                  placeholder="最低值"
                  placeholder-style="font-weight: 400"
                  @input="fpNumInput($event, 'author_count_min')"
                />
              </div>
              <div class="price-divide"></div>
              <div class="ml30">
                <input
                  v-model="formData.author_count_max"
                  type="number"
                  class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                  placeholder="最高值"
                  placeholder-style="font-weight: 400"
                  @input="fpNumInput($event, 'author_count_max')"
                />
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600">商品关键词</div>
            <div class="px-20 py-14 flex items-center bg-#f5f5f5 rounded-30 text-#333 text-24">
              <input
                v-model="formData.search_str"
                maxlength="10"
                placeholder="填写后商品推荐更精确"
                type="text"
                class="w-full"
              />
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">带货方式</div>
            <div class="grid grid-gap-20 grid-template-columns-3">
              <div
                v-for="item in commerce_type_list"
                :key="item.key"
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.commerce_type === item.key ? 'active-item' : '']"
                @click="changeKey('commerce_type', item.key)"
              >
                {{ item.name }}
              </div>
              <div
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.shareable === 2 ? 'active-item' : '']"
                @click="changeKey('shareable', 2)"
              >
                分享赚
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">商品模式</div>
            <div class="price-area">
              <div class="flex align-items-center">
                <div
                  v-for="(item, index) in presell_type_list"
                  :key="item.key"
                  class="price-item w-334! price-preset flex justify-content-center align-items-center c333 fs24"
                  :class="{
                    active: formData.presell_type === item.key,
                    mr20: index !== presell_type_list.length - 1
                  }"
                  @click="changeKey('presell_type', item.key)"
                >
                  {{ item.name }}
                </div>
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">品质优选</div>
            <div class="grid grid-gap-20 grid-template-columns-3">
              <div
                v-for="item in quality_List"
                :key="item.key"
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.quality.includes(item.key) ? 'active-item' : '']"
                @click="changeMultipleKey('quality', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">服务保障</div>
            <div class="grid grid-gap-20 grid-template-columns-3">
              <div
                v-for="item in service_guarantee_list"
                :key="item.key"
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.service_guarantee.includes(item.key) ? 'active-item' : '']"
                @click="changeMultipleKey('service_guarantee', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">商家体验分</div>
            <div class="grid grid-gap-20 grid-template-columns-3">
              <div
                v-for="item in shop_score_list"
                :key="item.key"
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.shop_score === item.key ? 'active-item' : '']"
                @click="changeKey('shop_score', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">出单率</div>
            <div class="flex align-items-center price-area">
              <div class="mr30">
                <input
                  v-model="formData.day_order_rate_min"
                  type="number"
                  class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                  placeholder="最低值"
                  placeholder-style="font-weight: 400"
                  maxlength="2"
                  @input="fpNumInput($event, 'day_order_rate_min')"
                />
              </div>
              <div class="price-divide"></div>
              <div class="ml30">
                <input
                  v-model="formData.day_order_rate_max"
                  type="number"
                  class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                  placeholder="最高值"
                  placeholder-style="font-weight: 400"
                  maxlength="2"
                  @input="fpNumInput($event, 'day_order_rate_max')"
                />
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">7日浏览量</div>
            <div class="flex align-items-center price-area">
              <div class="mr30">
                <input
                  v-model="formData.pv_count_min"
                  type="number"
                  class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                  placeholder="最低值"
                  placeholder-style="font-weight: 400"
                  @input="fpNumInput($event, 'pv_count_min')"
                />
              </div>
              <div class="price-divide"></div>
              <div class="ml30">
                <input
                  v-model="formData.pv_count_max"
                  type="number"
                  class="text-align-center price-item price-custom c333 fs24 font-weight-600"
                  placeholder="最高值"
                  placeholder-style="font-weight: 400"
                  @input="fpNumInput($event, 'pv_count_max')"
                />
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">领样销量门槛</div>
            <div class="grid grid-gap-20 grid-template-columns-3">
              <div
                v-for="item in free_sample_condition_list"
                :key="item.key"
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.free_sample_condition === item.key ? 'active-item' : '']"
                @click="changeKey('free_sample_condition', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
            <div class="py-20 text-#333 text-28 font-600 mt-20">样品库存</div>
            <div class="grid grid-gap-20 grid-template-columns-3">
              <div
                v-for="item in stock_num_list"
                :key="item.key"
                class="flex justify-content-center align-items-center c333 fs24 h-64 bg-#F6F6F6 rounded-70"
                :class="[formData.stock_num === item.key ? 'active-item' : '']"
                @click="changeKey('stock_num', item.key)"
              >
                {{ item.name }}
              </div>
            </div>
          </template>
          <template v-else>
            <div class="mt-48 w-full flex-center" @click="fold = false">
              <div class="mr-8 text-24 text-#999">更多选项</div>
              <img src="@cdn?4e7c6655f3fb" class="w-28 h-28" />
            </div>
          </template>
          <div class="h-150"></div>
        </div>
      </scroll-view>
      <view class="bottom-button pt18 flex align-items-center pl24 pr24">
        <button v-if="!formData.id" class="bottom-button-1 mb18" @click="onReset">重置</button>
        <button v-else class="bottom-button-1 mb18" @click="onDel">删除</button>
        <button class="bottom-button-2 mb18" @click="onConfirm">确定</button>
      </view>
    </view>
    <view class="image-close z-10090" @click="onClose"></view>
  </u-popup>
</template>
<script>
import {
  commerce_type_list,
  creative_services7_list,
  free_sample_condition_list,
  is_commission_List,
  presell_type_list,
  promotion_end_time_list,
  quality_List,
  service_guarantee_list,
  shop_score_list,
  stock_num_list
} from '../selectList'
import { getFiveCategoryList } from '@/services/module/column'
import { clone } from 'ramda'
import { showToast } from '@/utils/tools'
import { deletedPreference, savePreference } from '@/services/module/person'
import { code2Api } from '../transformFromData'

const defaultFormData = {
  pallet_name: '',
  category_name: '',
  category_id: '',
  price_min: '',
  price_max: '',
  cos_ratio_min: '',
  cos_ratio_max: '',
  volume_min: '',
  volume_max: '',
  author_num_day7: 0,
  creative_services: [],
  author_count_min: '',
  author_count_max: '',
  commerce_type: 0,
  presell_type: 0,
  service_guarantee: [],
  shop_score: 0,
  day_order_rate_min: '',
  day_order_rate_max: '',
  pv_count_min: '',
  pv_count_max: '',
  free_sample_condition: 0,
  stock_num: 0,
  search_str: '',
  is_commission: [],
  quality: [],
  shareable: 0,
  promotion_end_time: 0
}
export default {
  name: 'EditPopup',
  props: {
    saveSuccessText: {
      type: String,
      default: () => '保存成功'
    }
  },
  data() {
    return {
      creative_services7_list,
      commerce_type_list,
      presell_type_list,
      service_guarantee_list,
      shop_score_list,
      free_sample_condition_list,
      stock_num_list,
      is_commission_List,
      quality_List,
      promotion_end_time_list,
      fold: true,
      show: false,
      categoryList: [],
      formData: clone(defaultFormData)
    }
  },
  created() {
    this.getType()
    uni.$on('changeCategory', (v) => {
      this.formData.category_name = v.category_name
      this.formData.category_id = v.category_id
    })
  },
  methods: {
    async getType() {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
          deep: 2
        })
        this.categoryList = data
      } catch (e) {
        console.log(e)
      }
    },
    findCategoryIdByName(targetString) {
      const data = this.categoryList

      const stringArray = targetString.split('、')
      const idArray = []

      function findIdRecursive(categories, searchString) {
        for (const category of categories) {
          if (category.cat_name === searchString) {
            idArray.push(category.id)
          }
          if (category.sub_categories && category.sub_categories.length > 0) {
            findIdRecursive(category.sub_categories, searchString)
          }
        }
      }

      for (const str of stringArray) {
        findIdRecursive(data, str)
      }

      const finalString = idArray.join('|')
      return finalString
    },
    changeCategory() {
      console.log(this.formData.category_id)
      uni.navigateTo({
        url: `/pagesA/myDirection/addDirection?category_id=${encodeURIComponent(
          JSON.stringify(this.formData.category_id)
        )}`
      })
    },
    changeMultipleKey(type, key) {
      if (this.formData[type].includes(key)) {
        this.formData[type] = this.formData[type].filter((item) => item !== key)
        return
      }
      this.formData[type].push(key)
      this.$forceUpdate()
    },
    changeKey(type, key) {
      if (this.formData[type] === key) {
        this.formData[type] = 0
        this.$forceUpdate()
        return
      }
      this.formData[type] = key
      this.$forceUpdate()
    },
    onReset() {
      this.formData = clone(defaultFormData)
      showToast('已重置')
      this.$forceUpdate()
    },
    judgeValid() {
      if (
        this.formData.price_min !== '' &&
        this.formData.price_max !== '' &&
        +this.formData.price_min > +this.formData.price_max
      ) {
        showToast('价格最低值不能大于最高值')
        return
      }
      if (
        this.formData.cos_ratio_min !== '' &&
        this.formData.cos_ratio_max !== '' &&
        +this.formData.cos_ratio_min > +this.formData.cos_ratio_max
      ) {
        showToast('佣金率最低值不能大于最高值')
        return
      }
      if (
        this.formData.volume_min !== '' &&
        this.formData.volume_max !== '' &&
        +this.formData.volume_min > +this.formData.volume_max
      ) {
        showToast('7日销量最低值不能大于最高值')
        return
      }
      if (
        this.formData.author_count_min !== '' &&
        this.formData.author_count_max !== '' &&
        +this.formData.author_count_min > +this.formData.author_count_max
      ) {
        showToast('7日关联达人最低值不能大于最高值')
        return
      }
      if (
        this.formData.day_order_rate_min !== '' &&
        this.formData.day_order_rate_max !== '' &&
        +this.formData.day_order_rate_min > +this.formData.day_order_rate_max
      ) {
        showToast('出单率最低值不能大于最高值')
        return
      }
      if (
        this.formData.pv_count_min !== '' &&
        this.formData.pv_count_max !== '' &&
        +this.formData.pv_count_min > +this.formData.pv_count_max
      ) {
        showToast('7日浏览量最低值不能大于最高值')
        return
      }
      return true
    },
    async onDel() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await deletedPreference({ pallet_id: this.formData.pallet_id })
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        showToast('删除成功')
        this.onClose()
        this.$emit('ok')
        let pages = getCurrentPages()
        const prevPage = pages[pages.length - 2]
        // #ifdef MP-WEIXIN
        prevPage?.setData({
          needRefresh: true
        })
        // #endif
      } catch (e) {
        showToast('网络错误')
      }
    },
    async onConfirm() {
      if (!this.judgeValid()) return
      console.log('this.formData', this.formData)
      const apiData = code2Api(this.formData)
      try {
        const {
          data: { data, errCode, errMsg }
        } = await savePreference(apiData)
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        uni.showToast({
          title: this.saveSuccessText,
          icon: 'none',
          duration: 2000
        })
        this.onClose()
        this.$emit('ok')
        let pages = getCurrentPages()
        const prevPage = pages[pages.length - 2]
        // #ifdef MP-WEIXIN
        prevPage?.setData({
          needRefresh: true
        })
        // #endif
      } catch (e) {
        showToast('网络错误')
      }
    },
    fpNumInput(e, tagName) {
      console.log('e', e)
      const o = e.target
      const inputRule = /(^(0+)|[^\d]+)/g //修改inputRule 的值
      this.$nextTick(function () {
        if (this.formData[tagName] === '0') {
          return
        }
        this.formData[tagName] = o.value.replace(inputRule, '')
      })
    },
    onOpen(editItem = null) {
      if (!editItem) {
        this.formData = clone(defaultFormData)
      } else {
        this.formData = clone({ ...editItem, pallet_id: editItem.id?.toString() })
      }
      if (this.formData.category_id === '') {
        this.formData.category_id = this.findCategoryIdByName(this.formData.category_name)
      }
      console.log('editItem', editItem)
      this.fold = true
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  z-index: 9999;
  padding-top: 26rpx;

  .picker-title {
    margin-bottom: 26rpx;
  }

  .picker-main {
    height: 75vh;
    box-sizing: border-box;
  }
}

.image-close {
  position: absolute;
  top: 36rpx;
  right: 24rpx;
  width: 24rpx;
  height: 24rpx;
  background: url('~@cdn?1bd09e8cabf4') no-repeat;
  background-size: cover;
}

.active-item {
  color: #ff5110;
  background: #fff6f3;
  border: 1rpx solid #ff5110;
}

.price-area {
  .price-item {
    height: 60rpx;
    background: #f6f6f6;
    border: 1rpx solid #f6f6f6;
    border-radius: 30rpx;

    &.active {
      color: #ff5110;
      background: #fff6f3;
      border: 1rpx solid #ff5110;
    }
  }

  .price-preset {
    width: 202rpx;
  }

  .price-custom {
    width: 290rpx;
  }

  .price-divide {
    width: 48rpx;
    height: 1rpx;
    background: #202629;
    border-radius: 1rpx;

    &.active {
      background: #ff5110;
    }
  }
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 99;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    margin-right: 22rpx;
    font-size: 28rpx;
    color: #333;
    background: #fff;
    border: 2rpx solid #e3e4e5;
    border-radius: 50rpx;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }

  .bottom-button-2 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    font-size: 28rpx;
    color: #fff;
    background: #ff5628;
    border: none;
    border-radius: 50rpx;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
