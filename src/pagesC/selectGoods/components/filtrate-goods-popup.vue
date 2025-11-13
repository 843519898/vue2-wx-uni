<template>
  <u-popup
    :show="show"
    mode="bottom"
    :safe-area-inset-bottom="true"
    round="16rpx"
    :overlay-style="{
      zIndex: 79999
    }"
    :z-index="79999"
    close-on-click-overlay
    @close="onClose"
  >
    <view>
      <view class="flex-center h-96 border-b-solid border-b-#EBEDF0 border-b-2">
        <text class="text-#333 text-32 font-500">筛选</text>
      </view>
      <div class="flex">
        <scroll-view :scroll-y="true" class="h-75vh box-sizing-border-box w-160 flex-shrink-0 bg-#F2F3F5">
          <div
            v-for="(item, index) in leftTypeList"
            :id="'leftTypeList' + index"
            :key="index"
            :class="[
              'text-24 h-74 flex items-center pl-20',
              indexMenu === index ? 'text-primary bg-#FFF' : 'text-#1D2129'
            ]"
            @click="onClickMenu(index)"
          >
            {{ item.label }}
            <div v-if="item.isShowRed" class="w-16 h-16 bg-red rounded-full ml-8"></div>
          </div>
        </scroll-view>
        <scroll-view
          :scroll-y="true"
          :scroll-top="scrollTop"
          class="h-75vh box-sizing-border-box flex-1"
          @scroll="onScrollViewScroll"
        >
          <div class="pl-30 pr-30 pt-20 pb-20">
            <div id="deliveryInfoId">
              <delivery-info
                ref="deliveryInfoRef"
                @isGetDomHeight="isGetDomHeight"
                @changeQueryParams="changeQueryParams"
              ></delivery-info>
            </div>
            <div id="goodsInfoId">
              <goods-info ref="goodsInfoRef" @changeQueryParams="changeQueryParams"></goods-info>
            </div>
            <div id="deliveryMethodId">
              <delivery-method ref="deliveryMethodRef" @changeQueryParams="changeQueryParams"></delivery-method>
            </div>
            <div id="creativeServicesId">
              <creative-services
                ref="creativeServicesRef"
                @changeQueryParams="changeQueryParams"
              ></creative-services>
            </div>
            <div id="hotTopicsId">
              <hot-topics ref="hotTopicsRef" @changeQueryParams="changeQueryParams"></hot-topics>
            </div>
            <div id="ortherInfoId">
              <orther-info ref="ortherInfoRef" @changeQueryParams="changeQueryParams"></orther-info>
            </div>
            <div class="h-150"></div>
          </div>
        </scroll-view>
      </div>
      <view class="bottom-button pt18 flex align-items-center pl24 pr24">
        <button class="bottom-button-1 mb18" @click="onReset">重置</button>
        <!--        <button class="bottom-button-1 mb18" @click="onDel">删除</button>-->
        <button class="bottom-button-2 mb18" @click="onConfirm">确定</button>
      </view>
    </view>
    <view class="image-close z-10090" @click="onClose"></view>
  </u-popup>
</template>
<script>
import { clone } from 'ramda'
import { showToast, getRect } from '@/utils/tools'
import { deletedPreference } from '@/services/module/person'
import { api2Code, code2Api } from '../../myDirection/transformFromData'
import DeliveryInfo from './delivery-info.vue'
import GoodsInfo from './goods-info.vue'
import DeliveryMethod from './delivery-method.vue'
import CreativeServices from './creative-services.vue'
import HotTopics from './hot-topics.vue'
import OrtherInfo from './orther-info.vue'

export default {
  name: 'FiltrateGoodsPopup',
  components: { OrtherInfo, HotTopics, CreativeServices, DeliveryMethod, GoodsInfo, DeliveryInfo },
  data() {
    return {
      fold: true,
      show: false,
      categoryList: [],
      leftTypeList: [
        {
          label: '带货信息',
          scrollHeight: 0,
          keyId: 'deliveryInfoId',
          isShowRed: false
        },
        {
          label: '商品信息',
          scrollHeight: 0,
          keyId: 'goodsInfoId',
          isShowRed: false
        },
        {
          label: '带货方式',
          scrollHeight: 0,
          keyId: 'deliveryMethodId',
          isShowRed: false
        },
        {
          label: '创作服务',
          scrollHeight: 0,
          keyId: 'creativeServicesId',
          isShowRed: false
        },
        {
          label: '热门专题',
          scrollHeight: 0,
          keyId: 'hotTopicsId',
          isShowRed: false
        },
        {
          label: '其他信息',
          scrollHeight: 0,
          keyId: 'ortherInfoId',
          isShowRed: false
        }
      ],
      indexMenu: 0,
      scrollTop: 0
    }
  },
  // computed: {
  //   bannerList() {
  //     return this.getBannerData?.() ?? []
  //   }
  // },
  methods: {
    changeQueryParams(isShow, index) {
      this.leftTypeList[index].isShowRed = isShow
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
    onReset() {
      this.$refs.deliveryInfoRef.onReset()
      this.$refs.goodsInfoRef.onReset()
      this.$refs.deliveryMethodRef.onReset()
      this.$refs.creativeServicesRef.onReset()
      this.$refs.hotTopicsRef.onReset()
      this.$refs.ortherInfoRef.onReset()
      this.leftTypeList.forEach((item, index) => {
        this.changeQueryParams(false, index)
      })
      showToast('已重置')
      this.$forceUpdate()
    },
    judgeValid() {
      const isBoolean = this.$refs.deliveryInfoRef.judgeValid()
      return isBoolean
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
      // const apiData = code2Api(this.formData)
      const apiData = this.getQueryParams()
      console.log(apiData, 'apiData')
      this.onClose()
      this.$emit('ok', apiData)
    },
    getQueryParams() {
      const query1 = this.$refs.deliveryInfoRef.getQueryParams()
      const query2 = this.$refs.goodsInfoRef.getQueryParams()
      const query3 = this.$refs.deliveryMethodRef.getQueryParams()
      const query4 = this.$refs.creativeServicesRef.getQueryParams()
      const query5 = this.$refs.hotTopicsRef.getQueryParams()
      const query6 = this.$refs.ortherInfoRef.getQueryParams()
      return {
        ...query1,
        ...query2,
        ...query3,
        ...query4,
        ...query5,
        ...query6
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
    onOpen(filterParams = {}) {
      // if (!editItem) {
      //   this.formData = clone(defaultFormData)
      // } else {
      //   this.formData = clone({ ...editItem, pallet_id: editItem.id.toString() })
      // }
      // if (this.formData.category_id === '') {
      //   this.formData.category_id = this.findCategoryIdByName(this.formData.category_name)
      // }
      this.getMenuHeight()
      // this.formData = api2Code(clone({ ...defaultFormData, id: 0, ...filterParams }))
      console.log(filterParams, 'filterParamsopen')
      this.fold = true
      this.show = true
      this.$nextTick(() => {
        this.$refs.deliveryInfoRef.setQueryParams(filterParams)
        this.$refs.goodsInfoRef.setQueryParams(filterParams)
        this.$refs.deliveryMethodRef.setQueryParams(filterParams)
        this.$refs.creativeServicesRef.setQueryParams(filterParams)
        this.$refs.hotTopicsRef.setQueryParams(filterParams)
        this.$refs.ortherInfoRef.setQueryParams(filterParams)
      })
    },
    onClose() {
      this.show = false
    },
    onClickMenu(index) {
      this.scrollTop = this.leftTypeList[index]?.scrollHeight
      setTimeout(() => {
        this.indexMenu = index
      }, 200)
    },
    async getMenuHeight() {
      setTimeout(async () => {
        let heightTotal = 0
        for (let i = 0; i < this.leftTypeList.length; i++) {
          this.leftTypeList[i].scrollHeight = heightTotal
          const res = await getRect('#' + this.leftTypeList[i].keyId, this)
          heightTotal += res?.height + 10 ?? 0
        }
      })
    },
    onScrollViewScroll({ detail: { scrollTop } }) {
      if (scrollTop < this.leftTypeList[1].scrollHeight - 20) {
        this.indexMenu = 0
      } else if (scrollTop < this.leftTypeList[2].scrollHeight - 20) {
        this.indexMenu = 1
      } else if (scrollTop < this.leftTypeList[3].scrollHeight) {
        this.indexMenu = 2
      } else if (scrollTop < this.leftTypeList[4].scrollHeight) {
        this.indexMenu = 3
      } else if (scrollTop < this.leftTypeList[5].scrollHeight) {
        this.indexMenu = 4
      }
    },
    isGetDomHeight() {
      this.getMenuHeight()
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.image-close {
  position: absolute;
  top: 36rpx;
  right: 24rpx;
  width: 24rpx;
  height: 24rpx;
  background: url('~@cdn?1bd09e8cabf4') no-repeat;
  background-size: cover;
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
