<template>
  <view>
    <u-popup :show="show" :round="16" mode="bottom" safe-area-inset-bottom @close="onClose">
      <view class="filtrate-box">
        <view class="text-align-center pt26 fs32 c333 font-weight-500">筛选</view>
        <view class="mt30 pl30 pr10 overflow-y-scroll" style="height: 1000rpx">
          <template v-if="show_category_map && show_category_map.length > 0">
            <view class="item-title">类目</view>
            <view
              class="flex flex-flow-row-wrap"
              :class="{ 'collapse-box': category_map.length > 6, isOpen: category_map.length > 6 && isShowAll }"
            >
              <view
                v-for="(item, index) in show_category_map"
                :key="index"
                class="item-label-box"
                :class="{ 'actived-box': category_map_index === index }"
                @click="changeItem(item, index, 'category_map')"
              >
                {{ item.name }}({{ item.num }})
              </view>
              <view v-if="category_map.length > 6" class="item-label-box" @click="switchShowAll">
                <view class="mr4">{{ isShowAll ? '收起' : '展开更多' }}</view>
                <view class="collapse-icon" :class="{ 'collapse-icon-open': !isShowAll }">
                  <u-icon name="arrow-up" color="#333" size="12"></u-icon>
                </view>
              </view>
            </view>
          </template>
          <template>
            <view class="item-title mt40">价格</view>
            <view class="flex align-items-center justify-content-space-between mb20">
              <view class="item-input-box">
                <input
                  v-model.trim="customPrice.min"
                  type="number"
                  placeholder="最低价（元）"
                  placeholder-class="input-placeholder"
                />
              </view>
              <view class="mb6" style="width: 40rpx; height: 2rpx; background: #202629"></view>
              <view class="item-input-box mr20">
                <input
                  v-model.trim="customPrice.max"
                  type="number"
                  placeholder="最高价（元）"
                  placeholder-class="input-placeholder"
                />
              </view>
            </view>
            <view class="flex flex-flow-row-wrap">
              <view
                v-for="(item, index) in price_list"
                :key="index"
                class="item-label-box"
                :class="{ 'actived-box': price_list_index === index }"
                @click="changeItem(item, index, 'price_list')"
              >
                {{ item.name }}
              </view>
            </view>
          </template>
          <template>
            <view class="item-title mt40">佣金率</view>
            <view class="flex align-items-center justify-content-space-between mb20">
              <view class="item-input-box">
                <input
                  v-model.trim="customCommission.min"
                  type="number"
                  placeholder="最低值（%）"
                  placeholder-class="input-placeholder"
                  @focus="inputFocus"
                  @blur="inputKeyBoardHeight = 0"
                />
              </view>
              <view class="mb6" style="width: 40rpx; height: 2rpx; background: #202629"></view>
              <view class="item-input-box mr20">
                <input
                  v-model.trim="customCommission.max"
                  type="number"
                  placeholder="最高值（%）"
                  placeholder-class="input-placeholder"
                  @focus="inputFocus"
                  @blur="inputKeyBoardHeight = 0"
                />
              </view>
            </view>
            <view class="flex flex-flow-row-wrap">
              <view
                v-for="(item, index) in commission_list"
                :key="index"
                class="item-label-box"
                :class="{ 'actived-box': commission_list_index === index }"
                @click="changeItem(item, index, 'commission_list')"
              >
                {{ item.name }}
              </view>
            </view>
          </template>
          <view class="item-title mt40">排序方式</view>
          <view class="flex flex-flow-row-wrap">
            <view
              v-for="(item, index) in sorts_list"
              :key="index"
              class="item-label-box"
              :class="{ 'actived-box': sorts_list_index === index }"
              @click="changeItem(item, index, 'sorts_list')"
            >
              {{ item.name }}
            </view>
          </view>
          <view class="item-title mt40">商品类型</view>
          <view class="flex flex-flow-row-wrap">
            <view
              v-for="(item, index) in product_type_list"
              :key="index"
              class="item-label-box"
              :class="{ 'actived-box': product_type_index === index }"
              @click="changeItem(item, index, 'product_type_list')"
            >
              {{ item.name }}
            </view>
          </view>
          <template v-if="[0, 2].includes(currentTab)">
            <view class="item-title mt40">新品</view>
            <view class="flex flex-flow-row-wrap">
              <view
                v-for="(item, index) in newgoods_list"
                :key="index"
                class="item-label-box"
                :class="{ 'actived-box': newgoods_list_index === index }"
                @click="changeItem(item, index, 'newgoods_list')"
              >
                {{ item.name }}
              </view>
            </view>
          </template>
        </view>
        <view class="bottom-button pt18 flex align-items-center pl24 pr24">
          <button class="bottom-button-1 mb18" @click="onReset">重置</button>
          <button class="bottom-button-2 mb18" @click="onConfirm">确定</button>
        </view>
      </view>
      <view class="image-close" style="z-index: 9999" @click="onClose"></view>
      <div :style="{ height: inputKeyBoardHeight + 'rpx', width: '10px' }"></div>
    </u-popup>
  </view>
</template>

<script>
import Vue from 'vue'

export default {
  name: 'SearchParamPopup',
  props: {},
  data() {
    return {
      show: false,
      isShowAll: false,
      currentTab: 0,
      category_map_index: '',
      price_list_index: '',
      commission_list_index: '',
      newgoods_list_index: '',
      sorts_list_index: '',
      product_type_index: '',
      category_map: [],
      show_category_map: [],
      price_list: [
        { name: '0~10元', value: '1-10' },
        { name: '11~50元', value: '11-50' },
        { name: '51~100元', value: '51-100' }
      ],
      commission_list: [
        { name: '10%~20%', value: '10-20' },
        { name: '20%~30%', value: '20-30' },
        { name: '30%以上', value: '30-' }
      ],
      newgoods_list: [
        { name: '7日新上架商品', value: '7' },
        { name: '30日新上架商品', value: '30' }
      ],
      sorts_list: [
        { name: '按销售额降序', value: 'amount' },
        { name: '按销量降序', value: 'volume' }
      ],
      product_type_list: [
        { name: '全部联盟商品', value: 0 },
        { name: '蝉选高佣商品', value: 1 }
      ],
      customCommission: { min: '', max: '' },
      customPrice: { min: '', max: '' },
      isMobile: false,
      inputKeyBoardHeight: 0,
      currentParams: {
        category: '',
        cos_ratio: '',
        is_cx_product: 0,
        new_product: '',
        price: '',
        sort_column: 'amount'
      }
    }
  },
  computed: {
    computed_category_map() {
      let list = this.category_map
      if (this.category_map.length > 6 && !this.isShowAll) {
        list = this.category_map.slice(0, 5)
      }
      return list
    }
  },
  watch: {
    customCommission: {
      handler: function (newVal) {
        const str = `${newVal.min}-${newVal.max}`
        this.commission_list_index = ''
        this.commission_list.forEach((item, index) => {
          if (item.value === str) {
            this.commission_list_index = index
          }
        })
      },
      deep: true,
      immediate: true
    },
    customPrice: {
      handler: function (newVal) {
        const str = `${newVal.min}-${newVal.max}`
        this.price_list_index = ''
        this.price_list.forEach((item, index) => {
          if (item.value === str) {
            this.price_list_index = index
          }
        })
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    console.log(Vue.prototype.platform)
    if (Vue.prototype.platform === 'ios' || Vue.prototype.platform === 'android') {
      this.isMobile = true
    } else {
      this.isMobile = false
    }
  },
  methods: {
    inputFocus() {
      this.inputKeyBoardHeight = this.isMobile ? 150 : 0
    },
    switchShowAll() {
      if (this.isShowAll) {
        this.show_category_map = this.category_map.slice(0, 5)
      } else {
        this.show_category_map = this.category_map
      }
      setTimeout(() => {
        this.isShowAll = !this.isShowAll
      }, 0)
    },
    changeItem(item, index, arrName) {
      switch (arrName) {
        case 'category_map':
          this.category_map_index = this.category_map_index === index ? '' : index
          break
        case 'commission_list':
          this.commission_list_index = this.commission_list_index === index ? '' : index
          this.customCommission.min = this.commission_list_index === index ? item.value.split('-')[0] : ''
          this.customCommission.max = this.commission_list_index === index ? item.value.split('-')[1] : ''
          break
        case 'price_list':
          this.price_list_index = this.price_list_index === index ? '' : index
          this.customPrice.min = this.price_list_index === index ? item.value.split('-')[0] : ''
          this.customPrice.max = this.price_list_index === index ? item.value.split('-')[1] : ''
          break
        case 'newgoods_list':
          this.newgoods_list_index = this.newgoods_list_index === index ? '' : index
          break
        case 'sorts_list':
          this.sorts_list_index = this.sorts_list_index === index ? '' : index
          break
        case 'product_type_list':
          this.product_type_index = this.product_type_index === index ? '' : index
          break
      }
    },
    onReset() {
      this.category_map_index = ''
      this.price_list_index = ''
      this.commission_list_index = ''
      this.newgoods_list_index = ''
      this.sorts_list_index = 0
      this.product_type_index = 1
      this.customCommission = { min: '', max: '' }
      this.customPrice = { min: '', max: '' }
    },
    onConfirm() {
      const reg = /[^\d]/g
      const priceMin = this.customPrice.min
      const priceMax = this.customPrice.max
      if (isNaN(priceMin) || isNaN(priceMax)) {
        uni.showToast({ title: '价格填写错误', icon: 'error' })
        return
      }
      if (priceMin && priceMax) {
        if (+priceMin > +priceMax) {
          uni.showToast({ title: '价格最大值应大等于最小值', icon: 'none' })
          return
        }
      }
      const commissionMin = this.customCommission.min
      const commissionMax = this.customCommission.max
      if (isNaN(commissionMin) || isNaN(commissionMax)) {
        uni.showToast({ title: '佣金率填写错误', icon: 'error' })
        return
      }
      if (commissionMin && commissionMax) {
        if (+commissionMin > +commissionMax) {
          uni.showToast({ title: '佣金率最大值应大等于最小值', icon: 'none' })
          return
        }
      }

      const priceStr = `${this.customPrice.min}-${this.customPrice.max}`
      const cos_ratio_str = `${this.customCommission.min}-${this.customCommission.max}`
      let obj = {}
      obj.category =
        this.category_map_index || this.category_map_index === 0
          ? this.category_map[this.category_map_index].name
          : ''
      obj.price = priceStr === '-' ? '' : priceStr
      obj.cos_ratio = cos_ratio_str === '-' ? '' : cos_ratio_str
      obj.new_product =
        this.newgoods_list_index || this.newgoods_list_index === 0
          ? this.newgoods_list[this.newgoods_list_index].value
          : ''
      // 排序方式
      obj.sort_column =
        this.sorts_list_index || this.sorts_list_index === 0 ? this.sorts_list[this.sorts_list_index].value : ''

      // 商品类型
      obj.is_cx_product =
        this.product_type_index || this.product_type_index === 0
          ? this.product_type_list[this.product_type_index].value
          : ''

      this.$emit('confirmParams', obj)

      const isChange = !this.deepEqual(obj, this.currentParams)
      this.$emit('change', isChange)
      this.onClose()
    },
    // 深度比较两个对象是否相等
    deepEqual(obj1, obj2) {
      if (obj1 === obj2) {
        return true
      }
      if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
        return false
      }
      const keys1 = Object.keys(obj1)
      const keys2 = Object.keys(obj2)
      if (keys1.length !== keys2.length) {
        return false
      }
      for (let key of keys1) {
        if (!keys2.includes(key) || !this.deepEqual(obj1[key], obj2[key])) {
          return false
        }
      }
      return true
    },
    onOpen(list = [], currentTab = 0, sortParams = {}) {
      this.currentTab = currentTab
      this.category_map = list || []
      this.show_category_map = list.length > 6 ? list.slice(0, 5) : list
      this.isShowAll = false
      // 价格
      if (sortParams.price) {
        const [min, max] = sortParams.price.split('-')
        this.customPrice = {
          min: min || '',
          max: max || ''
        }
      } else {
        this.customPrice = {
          min: '',
          max: ''
        }
      }
      // 佣金率
      if (sortParams.cos_ratio) {
        const [min, max] = sortParams.cos_ratio.split('-')
        this.customCommission = {
          min: min || '',
          max: max || ''
        }
      } else {
        this.customCommission = {
          min: '',
          max: ''
        }
      }
      // 排序
      if (sortParams.sort_column) {
        this.sorts_list_index = sortParams.sort_column === 'volume' ? 1 : 0
      } else {
        this.sorts_list_index = 1 // 默认按销售额降序
      }
      this.product_type_index = typeof sortParams.is_cx_product === 'undefined' ? 0 : sortParams.is_cx_product // 默认蝉选高佣排序
      // 新品上架时间
      if (sortParams.new_product) {
        this.newgoods_list_index = this.newgoods_list.findIndex((item) => item.value === sortParams.new_product)
      } else {
        this.newgoods_list_index = ''
      }
      // 类目
      if (sortParams.category) {
        this.category_map_index = this.category_map.findIndex((item) => item.name === sortParams.category)
      } else {
        this.category_map_index = ''
      }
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

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?27cf972f2172') no-repeat;
  background-size: cover;
}

.filtrate-box {
  padding-bottom: 120rpx;

  .item-title {
    margin-bottom: 20rpx;
    font-size: 26rpx;
    font-weight: 500;
  }

  .item-label-box {
    display: flex;
    width: 216rpx;
    height: 64rpx;
    margin: 0 20rpx 20rpx 0;
    font-size: 24rpx;
    color: #000;
    background: #f6f6f6;
    border-radius: 50rpx;
    justify-content: center;
    align-items: center;
  }

  .actived-box {
    width: 212rpx;
    height: 60rpx;
    color: #ff5628;
    background: #fff6f3;
    border: 2rpx solid #ff5628;
  }

  .item-input-box {
    display: flex;
    width: 216rpx;
    height: 64rpx;
    padding: 0 20rpx;
    font-size: 24rpx;
    color: #000;
    background: #f6f6f6;
    border-radius: 50rpx;
    justify-content: center;
    align-items: center;

    input {
      // width: 160rpx;
      font-size: 24rpx;
      text-align: center;
    }

    .input-placeholder {
      font-size: 24rpx;
    }
  }
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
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

::v-deep .u-btn {
  padding: 0;
  border-radius: 50rpx 0 0 50rpx !important;
}

.collapse-box {
  max-height: 166rpx;
  overflow: hidden;
  transition: max-height 0.3s;
}

.isOpen {
  max-height: 580rpx;
}

.collapse-icon {
  transition: all 0.3s;
}

.collapse-icon-open {
  transform: rotate(180deg);
}
</style>
