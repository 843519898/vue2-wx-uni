<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="32rpx" @close="onClose">
    <view class="picker-body">
      <view class="flex px-30">
        <image
          :src="dataInfo.cover | cdnImgResize(100)"
          class="flex-shrink-0"
          style="width: 160rpx; height: 160rpx; border-radius: 12rpx"
        ></image>
        <view class="flex-column-between">
          <view class="ml16 fs24 c999">
            总库存
            <span class="c666 ml8">{{ getNumberShow(totalStockNum) }}</span>
          </view>
          <view class="ml16 pl2 flex align-items-end">
            <view class="">
              <view class="c999 font-weight-400 fs24">到手价</view>
              <view class="flex align-items-end mt5" style="transform: translateY(3px)">
                <view class="c333 fs24 num-font font-600 pb2 mr2" style="transform: translateY(1px)">¥</view>
                <view class="c333 fs40 num-font font-weight-600" style="line-height: 1">{{ currentPrice }}</view>
              </view>
            </view>
            <view class="ml60" style="color: #ff5628">
              <view class="font-weight-400 fs24">预估每单赚</view>
              <view class="flex align-items-end mt5" style="transform: translateY(3px)">
                <view class="fs24 num-font font-600 pb2 mr2" style="transform: translateY(1px)">¥</view>
                <view class="fs40 num-font font-weight-600" style="line-height: 1">{{ currentFeePrice }}</view>
              </view>
            </view>
          </view>
        </view>
        <!-- <view class="flex flex-direction-column justify-content-center ml16 flex-1">
          <text class="fs24 cf03924 font-weight-bold">¥<text class="fs40">{{ currentPrice }}</text></text>
          <text class="fs28 ellipsis-2 c333">{{ dataInfo.title }}</text>
        </view> -->
      </view>
      <u-line margin="36rpx 30rpx 24rpx 30rpx"></u-line>
      <scroll-view v-if="isShowInventoryUpdate != 1" :scroll-y="true" class="px-30" style="height: 700rpx">
        <view v-for="(ProductItem, n) in skuSpecs" :key="n">
          <view class="mt16 c333 fs28 font-weight-600">{{ ProductItem.name }}</view>
          <view class="lu product-footerlist clearfix mt24">
            <view v-for="(oItem, index) in ProductItem.spec_items" :key="index" class="list-item flex">
              <view
                class="li cursor-pointer"
                :class="[oItem.isShow ? '' : 'noneActive', subIndex[n] == index ? 'productActive' : '']"
                @click="specificationBtn(oItem.id, n, $event, index)"
                >{{ oItem.name }}</view
              >
            </view>
          </view>
          <u-line v-if="n !== skuSpecs.length - 1" margin="40rpx 0 24rpx 0"></u-line>
        </view>
      </scroll-view>
      <view v-else class="h-700 flex flex-direction-column justify-content-center align-items-center">
        <img src="@cdn?6076f56cf21b" class="h-198 w-198" alt="" />
        <div class="mt-32 text-24 font-400 leading-44 text-#999">未获取商品规格信息</div>
        <view class="mt-32 bg-#ff5628 py-16 px-40 rounded-72 text-#fff font-500" @click="toUpdateProductInfo"
          >更新数据</view
        >
      </view>
      <view class="picker-footer flex-center flex-direction-column safe-area-inset-bottom">
        <view class="fs24 c999 mb16">
          库存
          <span class="c666 ml8">{{ getNumberShow(currentStockNum) }}</span>
        </view>
        <view class="cancel-btn" @click="onSubmit">确定</view>
      </view>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import { getProductSku } from '@/services/module/xhs'
import { getNumberShow } from '@/utils/tools'

export default {
  name: 'Sku',
  props: {
    isInJx: {
      type: Boolean,
      default: () => true
    },
    productId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dataInfo: {},
      show: false,
      skuSpecs: [],
      selectArr: [], // 存放被选中的值
      shopItemInfo: {},
      subIndex: [],
      currentPrice: 0,
      currentFeePrice: 0,
      num: 1,
      numberBoxRender: false,
      totalStockNum: 0,
      currentStockNum: 0,
      isShowInventoryUpdate: 0,
      lastValidSkuId: '', // 存储上一次完整选择的有效 SKU ID
      lastValidSelectArr: [], // 存储上一次完整选择的规格数组
      lastValidSubIndex: [], // 存储上一次完整选择的索引数组
      generateSkuId: '',
      sku_id_str: ''
    }
  },
  methods: {
    getNumberShow,

    // 1. 首先定义基础工具方法
    isCompleteSelection() {
      return (
        this.selectArr.length === this.skuSpecs.length &&
        !this.selectArr.includes('') &&
        this.shopItemInfo[this.selectArr.join(';')]?.stock_num > 0
      )
    },

    saveValidSelection() {
      if (this.isCompleteSelection()) {
        this.lastValidSkuId = this.selectArr.join(';')
        this.lastValidSelectArr = [...this.selectArr]
        this.lastValidSubIndex = [...this.subIndex]
      }
    },

    restoreLastValidSelection() {
      if (this.lastValidSkuId && this.shopItemInfo[this.lastValidSkuId]?.stock_num > 0) {
        this.selectArr = [...this.lastValidSelectArr]
        this.subIndex = [...this.lastValidSubIndex]
        return true
      }
      return false
    },

    // 2. 定义 SKU 查找相关方法
    getFirstAvailableSku() {
      if (this.generateSkuId) return this.generateSkuId.split(';')
      const availableSkus = Object.entries(this.shopItemInfo).filter(([_, sku]) => sku.stock_num > 0)
      if (!availableSkus.length) return null
      return availableSkus[0][0].split(';')
    },

    initFirstAvailableSku() {
      const firstAvailableSkuIds = this.getFirstAvailableSku()
      if (!firstAvailableSkuIds) return

      this.selectArr = []
      this.subIndex = []

      this.skuSpecs.forEach((spec, specIndex) => {
        const targetSpecId = firstAvailableSkuIds[specIndex]
        const itemIndex = spec.spec_items.findIndex((item) => item.id === targetSpecId)

        if (itemIndex !== -1) {
          this.selectArr[specIndex] = targetSpecId
          this.subIndex[specIndex] = itemIndex
        }
      })

      this.saveValidSelection()
      this.checkItem()

      const skuId = this.selectArr.join(';')
      const selectedSku = this.shopItemInfo[skuId]
      if (selectedSku) {
        this.$emit('on-sku-selected', {
          skuId: selectedSku.sku_id_str
        })
      } else {
        this.$emit('on-sku-selected', {
          skuId: this.sku_id_str
        })
      }
    },

    // 3. 定义业务逻辑方法
    sortSpecsByGenerateSkuId(specs, generateSkuId) {
      if (!generateSkuId || !specs.length) return specs

      const skuIdOrder = generateSkuId.split(';')
      const specMap = new Map(specs.map((spec) => [spec.spec_items[0].id, spec]))

      return skuIdOrder
        .map((id) => {
          // 查找包含该id的spec
          for (const [firstItemId, spec] of specMap) {
            if (spec.spec_items.some((item) => item.id === id)) {
              return spec
            }
          }
        })
        .filter(Boolean)
    },

    async getSku() {
      try {
        const {
          data: { data }
        } = await getProductSku({
          product_id: this.productId
        })
        console.log('sku_id', data?.sku_first.sku_id_str)
        this.sku_id_str = data?.sku_first.sku_id_str || ''
        this.generateSkuId = data?.sku_first?.generate_sku_id || ''
        // 根据generateSkuId对specs进行排序
        this.skuSpecs = this.sortSpecsByGenerateSkuId(data.specs ?? [], this.generateSkuId)
        this.shopItemInfo = data.skus ?? {}
        this.totalStockNum = this.dataInfo.stock_num || 0
        this.isShowInventoryUpdate = data?.show_hand_update
        this.$emit('showHandUpdate', data)

        if (!this.restoreLastValidSelection()) {
          this.initFirstAvailableSku()
        }
      } catch (e) {
        console.log(e)
      }
    },

    async onOpen(dataInfo) {
      this.show = true
      this.dataInfo = dataInfo
      this.totalStockNum = this.dataInfo.stock_num || 0

      if (this.productId !== dataInfo.product_id) {
        this.lastValidSkuId = ''
        this.lastValidSelectArr = []
        this.lastValidSubIndex = []
        await this.getSku()
      } else if (!this.restoreLastValidSelection()) {
        this.initFirstAvailableSku()
      }

      this.checkItem()
    },

    onClose() {
      if (!this.isCompleteSelection()) {
        this.restoreLastValidSelection()
      }
      this.show = false
    },

    onSubmit() {
      if (this.isCompleteSelection()) {
        const skuId = this.selectArr.join(';')
        const selectedSku = this.shopItemInfo[skuId]
        this.$emit('on-sku-selected', {
          skuId: selectedSku.sku_id_str
        })
      } else {
        this.restoreLastValidSelection()
      }
      this.onClose()
    },

    specificationBtn(item, n, event, index) {
      if (this.selectArr[n] !== item) {
        this.selectArr[n] = item
        this.subIndex[n] = index
      } else {
        this.selectArr[n] = ''
        this.subIndex[n] = -1
      }
      this.selectArr = [...this.selectArr]
      this.checkItem()
      this.saveValidSelection()

      if (this.isCompleteSelection()) {
        const skuId = this.selectArr.join(';')
        const selectedSku = this.shopItemInfo[skuId]
        this.$emit('on-sku-selected', {
          skuId: selectedSku.sku_id_str
        })
      }
    },

    // 4. 保留原有的其他方法
    checkItem() {
      var self = this
      var option = self.skuSpecs
      var result = []

      for (const i in option) {
        result[i] = self.selectArr[i] ? self.selectArr[i] : ''
      }

      for (const i in option) {
        var last = result[i]
        for (const k in option[i].spec_items) {
          result[i] = option[i].spec_items[k].id
          option[i].spec_items[k].isShow = self.isMay(result)
        }
        result[i] = last
      }

      self.isMoney(result)
      self.$forceUpdate()
    },

    isMay(result) {
      for (var i in result) {
        if (result[i] === '') {
          return true
        }
      }
      return !!this.shopItemInfo[result.join(';')]
    },

    isMoney(result) {
      let productRate = this.dataInfo.jx_status == 2 ? this.dataInfo.activity_cos_ratio : this.dataInfo.cos_ratio

      const hasEmptySelection = result.some((item) => item === '')

      if (hasEmptySelection) {
        const defaultPrice = this.isInJx ? this.dataInfo?.effective_price : this.dataInfo?.price
        this.currentPrice = defaultPrice ? Number(defaultPrice) : 0
        this.currentFeePrice = defaultPrice
          ? Math.floor(Math.round(defaultPrice * 100 * productRate) / 100) / 100
          : 0
        this.currentStockNum = this.totalStockNum
        return
      }

      const skuId = result.join(';')
      const selectedSku = this.shopItemInfo[skuId]

      if (selectedSku) {
        const skuPrice = this.isInJx ? selectedSku.effective_price : selectedSku.price
        this.currentPrice = skuPrice ? Number(skuPrice) : 0
        this.currentFeePrice = skuPrice ? Math.floor(Math.round(skuPrice * 100 * productRate) / 100) / 100 : 0
        this.currentStockNum = selectedSku.stock_num || 0
      } else {
        const defaultPrice = this.isInJx ? this.dataInfo?.effective_price : this.dataInfo?.price
        this.currentPrice = defaultPrice ? Number(defaultPrice) : 0
        this.currentFeePrice = defaultPrice
          ? Math.floor(Math.round(defaultPrice * 100 * productRate) / 100) / 100
          : 0
        this.currentStockNum = this.totalStockNum
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  z-index: 9999;
  padding-top: 30rpx;

  .product-footerlist {
    border-radius: 8rpx;

    .list-item {
      &:not(:last-child) {
        margin-bottom: 20rpx;
      }
    }
  }

  .product-footerlist .li {
    padding: 12rpx 30rpx;
    font-size: 24rpx;
    color: #333;
    text-align: left;
    background: #fff;
    background: #f8f8f8;
    border-radius: 8rpx;
  }

  .product-footerlist .li.productActive {
    color: #ff5628;
    background: #ffebe3;
  }

  .product-footerlist .li.noneActive {
    // border: 1rpx solid #d1d1d1;
    color: #ccc;
    pointer-events: none;
    border-radius: 4rpx;
  }

  .picker-footer {
    // position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding-top: 18rpx;
    background: #fff;
    // box-shadow: 0px -6px 22rpx -10rpx rgba(147, 147, 147, 0.15);
    border-top: 2rpx solid #e8e8e8;

    .cancel-btn {
      width: 702rpx;
      height: 85rpx;
      margin-bottom: 20rpx;
      font-size: 32rpx;
      line-height: 85rpx;
      color: #fff;
      text-align: center;
      // background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      background: #ff5628;
      border-radius: 43rpx;
    }
  }
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  z-index: 100000;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}
</style>
