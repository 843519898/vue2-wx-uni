<template>
  <div>
    <div class="flex">
      <cmm-image
        :src="productInfo.product_img"
        width="144rpx"
        height="144rpx"
        border-radius="20rpx"
        class="shrink-0"
      />
      <div class="flex flex-col justify-between flex-1 ml-16">
        <div class="text-#1D2129 ellipsis-2 text-28 leading-44">
          {{ productInfo.product_name }}
        </div>
        <div class="flex items-center">
          <div class="text-#000 text-24 font-600 num-font">¥</div>
          <div class="text-#000 text-28 font-600 ml-4">{{ amountNumSplit(productInfo.product_price) }}</div>
          <div class="text-#86909C text-22 leading-36 ellipsis-1 ml-32">店铺: {{ productInfo.shop_name }}</div>
        </div>

        <!-- <div class="flex justify-content-space-between align-items-center mt-20">
          <div class="flex align-items-center">
            <div class="text-#999 text-20">客单价</div>
            <div class="ml-8 text-20 num-font text-#FF6D6D">
              ¥ {{ amountNumSplit(productInfo.amount_per_customer) }}
            </div>
          </div>
          <div
            class="py-4 px-8 text-20 flex align-items-center border-#FFD9CC border-1 border-solid rounded-4 ml-16 comminssion-bg"
          >
            <div class="text-#111 text-20">公开佣金</div>
            <div class="text-#FF5628 text-20 ml-8 num-font">{{ productInfo.cos_ratio }}%</div>
          </div>
        </div> -->
      </div>
    </div>
    <div class="flex ml-160 mt-24">
      <div class="w-256 h-56 flex-center bg-#F7F8FA rounded-16" @click="toProdcutDetail">
        <img src="@cdn?10154634deac" class="w-28 h-28 mr-8" alt="" />
        <span class="text-24 text-#4E5969 font-500">商品详情</span>
      </div>
      <div class="w-256 h-56 flex-center bg-#F7F8FA rounded-16 ml-16">
        <img src="@cdn?6843df75ee84" class="w-28 h-28 mr-8" alt="" />
        <span class="text-24 text-#4E5969 font-500" @click="handleCopy()">{{
          `复制${isHighCommission ? '链接' : 'ID'}`
        }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { cmmRoutes } from '@/routes'
import { myCache, gls } from '@/utils/storage'
import { amountNumSplit, ratioFormat } from '../enum'
import { getCommonUc } from '@/services/module/product'
import { SOURCE_COPY_LINK } from '@/utils/const/add-source'
import { FROM_INDEX_INCOME } from '@/utils/const/from-index'

export default {
  props: {
    productInfo: {
      default: () => {},
      type: Object
    }
  },
  computed: {
    isHighCommission() {
      return !!this.productInfo.cx_activity_url
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    toProdcutDetail() {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: this.productInfo.product_id_str
          // from_index: item.is_recommend ? INDEX_LIBRARY_SERVICR_BIT : this.from_index,
          // request_id: item.request_id,
          // reportKeyword: encodeURIComponent(this.keyword),
          // source_position: this.sourcePosition,
          // index_in_list: item.indexInList
        }
        // {
        //   cover: item.cover ?? ''
        // }
      )
    },
    async handleCopy() {
      uni.showLoading()
      let text = ''
      if (this.isHighCommission) {
        const obj = {
          product_url: this.productInfo.cx_activity_url,
          add_source: SOURCE_COPY_LINK,
          user_id: myCache('user_id') ? myCache('user_id') - 0 : gls('info')?.id ?? '',
          from_index: FROM_INDEX_INCOME
        }
        const {
          data: { data, errCode, errMsg }
        } = await getCommonUc(obj)
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        if (errCode === 0) {
          text = data?.product_url
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
        }
      } else {
        text = this.productInfo.product_id
      }
      if (text) {
        this.onCopy(text)
      }
    },
    async onCopy(text) {
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(text),
          envVersion: require('@/../get-version-env')(),
          complete: () => {
            uni.hideLoading()
          },
          success: (res) => {
            // 打开小程序成功的回调函数
            console.log('打开小程序成功', res)
          },
          fail: (res) => {
            // 打开小程序失败的回调函数
            console.error('打开小程序失败', res)
          }
        })
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.comminssion-bg {
  background: linear-gradient(265deg, #fff7f1 -14.93%, #ffede3 89.95%);
}
</style>
