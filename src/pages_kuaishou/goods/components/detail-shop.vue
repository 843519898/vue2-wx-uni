<template>
  <div class="details-card" @click="goShopDetail">
    <div class="flex align-items-center">
      <cmm-image
        v-if="shopInfo.shop_avatar"
        :src="shopInfo.shop_avatar"
        width="72rpx"
        height="72rpx"
        border-radius="50%"
      ></cmm-image>
      <img v-else src="@cdn?ef131fa2ded5" class="w-72 h-72 rounded-50%" />
      <div class="ml18 fs32 font-weight-600 c333">
        {{ hasPath(['shop_name'], shopInfo) ? shopInfo.shop_name : '--' }}
      </div>
    </div>
    <div style="border-bottom: 2rpx solid #f1f1f1" class="mt20 pb40 flex justify-content-space-between">
      <div class="flex flex-direction-column">
        <div class="num-font fs32 font-weight-600 c333">
          {{ hasPath(['expr_score'], shopInfo) ? shopInfo.expr_score.toFixed(2) : '--' }}
        </div>
        <div class="fs22 c999">商家体验分</div>
      </div>
      <div style="width: 2rpx; height: 70rpx; background: #f2f2f2"></div>
      <div class="flex flex-direction-column">
        <div class="flex">
          <span class="num-font fs32 font-weight-600 c333 flex">{{
            hasPath(['product_desc'], shopInfo) ? shopInfo.product_desc.toFixed(2) : '--'
          }}</span>
          <div
            :class="[
              isLevel(hasPath(['product_desc_level'], shopInfo) ? shopInfo.product_desc_level : ''),
              'flex',
              'br8',
              'fs20',
              'align-items-center',
              'justify-content-center',
              'ml10',
              'relative'
            ]"
            style="top: -2rpx; width: 32rpx; height: 32rpx"
          >
            {{ hasPath(['product_desc_level'], shopInfo) ? shopInfo.product_desc_level : '' }}
          </div>
        </div>
        <div class="fs22 c999">商品体验</div>
      </div>
      <div class="flex flex-direction-column">
        <div class="flex">
          <span class="num-font fs32 font-weight-600 c333 flex">{{
            hasPath(['product_serv'], shopInfo) ? shopInfo.product_serv.toFixed(2) : '--'
          }}</span>
          <div
            :class="[
              isLevel(hasPath(['product_serv_level'], shopInfo) ? shopInfo.product_serv_level : ''),
              'flex',
              'br8',
              'fs20',
              'align-items-center',
              'justify-content-center',
              'ml10',
              'relative'
            ]"
            style="top: -2rpx; width: 32rpx; height: 32rpx"
          >
            {{ hasPath(['product_serv_level'], shopInfo) ? shopInfo.product_serv_level : '' }}
          </div>
        </div>
        <div class="fs22 c999">商家服务</div>
      </div>
      <div class="flex flex-direction-column">
        <div class="flex">
          <span class="num-font fs32 font-weight-600 c333 flex">{{
            hasPath(['product_post'], shopInfo) ? shopInfo.product_post.toFixed(2) : '--'
          }}</span>
          <div
            :class="[
              isLevel(hasPath(['product_desc_level'], shopInfo) ? shopInfo.product_post_level : ''),
              'flex',
              'br8',
              'fs20',
              'align-items-center',
              'justify-content-center',
              'ml10',
              'relative'
            ]"
            style="top: -2rpx; width: 32rpx; height: 32rpx"
          >
            {{ hasPath(['product_desc_level'], shopInfo) ? shopInfo.product_post_level : '' }}
          </div>
        </div>
        <div class="fs22 c999">物流体验</div>
      </div>
    </div>
    <template v-if="goodsList.length > 0">
      <div class="details-title mt24 mb24">热卖商品</div>
      <div class="pb24 grid grid-gap-24 grid-template-columns-3">
        <div v-for="(item, index) in goodsList" :key="index" @click.stop="goodsGo(item)">
          <cmm-image
            :src="item.product_cover | cdnImgResize(200)"
            width="200rpx"
            height="200rpx"
            border-radius="12rpx"
            style="height: 200rpx; max-width: 200rpx; min-width: 200rpx"
          ></cmm-image>
          <div class="ellipsis-1 c333 fs24 mt18">{{ item.product_name }}</div>
          <div class="fs20 c000 font-weight-bold mt4 num-font">
            ¥<span class="num-font font-weight-600 c333 fs28 ml2">{{ item.activity_price || item.price }}</span>
          </div>
          <div class="label-radio flex align-items-center justify-content-space-between mt12 pl12 pr12">
            <span class="fs24 cff5628">{{ item.activity_cos_ratio ? '蝉选高佣' : '公开佣金' }}</span>
            <span class="fs24 cff5628">{{ item.activity_cos_ratio || item.cos_ratio }}%</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { hasPath, take } from 'ramda'
import { cmmRoutes } from '@/routes'
import { platformEnum } from '@/store/modules/platform'
import { getShopBestSellers } from '@/services/module/kuaishou'
import { FROMINDEX_KUAISHOU_DETAIL_GOODS } from '@/pages_kuaishou/const/from-index'

export default {
  name: 'DetailShop',
  props: {
    shopInfo: {
      type: Object,
      default: () => {}
    },
    product_id: {
      type: [Number, String]
    },
    fromIndex: {
      default: [String, Number]
    }
  },
  data() {
    return {
      goodsList: []
    }
  },
  watch: {
    shopInfo: {
      handler() {
        if (!this.isLoadShopGoods && this.shopInfo?.shop_id) {
          this.isLoadShopGoods = true
          this.getShopGoodsList()
        }
      },
      deep: true
    }
  },
  methods: {
    async getShopGoodsList() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getShopBestSellers({
          shop_id: this.shopInfo?.shop_id,
          size: 4,
          page: 1
        })
        let list = data.list ?? []
        list = list.filter((item) => item.product_id !== this.product_id)
        list = take(3)(list)
        this.goodsList = list
      } catch (e) {
        console.log(e)
      }
    },
    goodsGo(goodInfo) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: goodInfo.product_id,
          from_index: FROMINDEX_KUAISHOU_DETAIL_GOODS
        },
        {
          cover: goodInfo.cover ?? ''
        },
        platformEnum.KUAISHOU
      )
    },
    isLevel(level) {
      if (!level) return
      let le
      switch (level) {
        case '高':
          le = 'cff1948 bg-ffdfe5'
          break
        case '中':
          le = 'cff7752'
          break
        case '低':
          le = 'c08bc86'
          break
        default:
          break
      }
      return le
    },
    goShopDetail() {
      const { shop_id } = this.shopInfo
      uni.navigateTo({
        url: '/pages_kuaishou/shop/detail?shop_id=' + shop_id
      })
    },
    hasPath
  }
}
</script>

<style lang="scss" scoped>
.bg-ffdfe5 {
  background: #ffdfe5;
}

.cff1948 {
  color: #ff194b;
}

.label-radio {
  height: 48rpx;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}
</style>
