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
            <span class="c666 ml8">{{ formatNumber(totalStockNum) }}</span>
          </view>
          <view class="ml16 pl2 flex align-items-end">
            <view>
              <view class="c999 font-weight-400 fs24">到手价</view>
              <view class="flex align-items-end mt5 items-baseline" style="transform: translateY(3px)">
                <view class="c333 fs24 num-font font-600 pb2 mr2" style="transform: translateY(1px)">¥</view>
                <view class="c333 fs40 num-font font-weight-600" style="line-height: 1"
                  >{{ isShowSensitivePrice ? currentPrice : '??.?' }}
                </view>
              </view>
            </view>
            <view class="ml60" style="color: #ff5628">
              <view class="font-weight-400 fs24">预估佣金</view>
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
          <span class="c666 ml8">{{ formatNumber(currentStockNum) }}</span>
        </view>
        <view class="cancel-btn" @click="onSubmit">关闭</view>
      </view>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import { mapGetters } from 'vuex'
import { productSku } from '@/services/module/product'
import { getShopDetail } from '@/services/module/column'
import { isRelease } from '@/utils/env'
import { formatNumber } from '@/utils/tools'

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
      isRelease,
      dataInfo: {},
      shopInfo: {},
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
      isShowInventoryUpdate: 0
    }
  },
  computed: {
    ...mapGetters('user', ['isShowSensitivePrice'])
  },
  watch: {},
  methods: {
    toUpdateProductInfo() {
      this.onClose()
      this.$emit('toUpdateProductInfo')
    },
    async getSku() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await productSku({
          product_id: this.productId
        })
        this.skuSpecs = data.specs ?? []
        this.shopItemInfo = data.skus ?? {}
        this.totalStockNum = data.total_stock_num
        this.isShowInventoryUpdate = data?.show_hand_update
        this.$emit('showHandUpdate', data)
        this.checkItem()
      } catch (e) {
        console.log(e)
      }
    },
    async onOpen(dataInfo) {
      Object.assign(this.$data, this.$options.data())
      this.show = true
      this.dataInfo = dataInfo
      await Promise.all([this.getSku(dataInfo.product_id), this.getShopDetail(dataInfo.product_id)])
      this.reset() //初始化默认值
      this.selectArr = [...this.selectArr]
      this.checkItem()
    },
    onClose() {
      this.show = false
    },
    reset() {
      if (this.subIndex.length > 0) return
      this.skuSpecs.forEach((i, index) => {
        i.spec_items.some((t, index1) => {
          for (const key in this.shopItemInfo) {
            if (t.id === key.split(';')[index]) {
              this.subIndex[index] = index1
              this.selectArr[index] = t.id
              return true
            }
          }
        })
      })
    },
    specificationBtn(item, n, event, index) {
      var self = this
      if (self.selectArr[n] !== item) {
        self.selectArr[n] = item
        self.subIndex[n] = index
      } else {
        self.selectArr[n] = ''
        self.subIndex[n] = -1 // 去掉选中的颜色
      }
      self.selectArr = [...self.selectArr]
      self.checkItem()
    },
    checkItem() {
      var self = this
      var option = self.skuSpecs

      var result = [] // 定义数组存储被选中的值
      for (const i in option) {
        result[i] = self.selectArr[i] ? self.selectArr[i] : ''
      }
      for (const i in option) {
        var last = result[i] // 把选中的值存放到字符串last去
        for (const k in option[i].spec_items) {
          result[i] = option[i].spec_items[k].id // 赋值，存在直接覆盖，不存在往里面添加id
          option[i].spec_items[k].isShow = self.isMay(result) // 在数据里面添加字段isShow来判断是否可以选择
        }
        result[i] = last // 还原，目的是记录点下去那个值，避免下一次执行循环时避免被覆盖
      }
      self.isMoney(result)
      self.$forceUpdate() // 重绘
    },
    isMay(result) {
      for (var i in result) {
        if (result[i] === '') {
          return true // 如果数组里有为空的值，那直接返回true
        }
      }
      return !!this.shopItemInfo[result.join(';')]
    },
    isMoney(result) {
      console.log(this.dataInfo)
      let productRate = this.dataInfo.jx_status == 2 ? this.dataInfo.activity_cos_ratio : this.dataInfo.cos_ratio
      for (var i in result) {
        if (result[i] === '') {
          this.currentPrice = ((this.isInJx ? this.dataInfo?.activity_price : this.dataInfo?.price) ?? 0) / 100
          this.currentFeePrice = Math.floor(Math.round(this.currentPrice * 100 * productRate) / 100) / 100
          return // 如果数组里有为空的值直接返回
        }
      }
      if (result.length > 0) {
        this.currentPrice = (this.shopItemInfo[result.join(';')]?.price ?? 0) / 100
      } else {
        this.currentPrice = ((this.isInJx ? this.dataInfo?.activity_price : this.dataInfo?.price) ?? 0) / 100
      }

      this.currentFeePrice = Math.floor(Math.round(this.currentPrice * 100 * productRate) / 100) / 100
      this.currentStockNum = this.shopItemInfo[result.join(';')]?.stock_num ?? 0
    },
    valChange(val) {
      this.num = val.value
    },
    onSubmit() {
      this.onClose()
    },
    async getShopDetail(product_id) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getShopDetail({
          product_id
        })
        this.shopInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    formatNumber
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
    text-align: center;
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
