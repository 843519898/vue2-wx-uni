<template>
  <div class="details-card" @click="goShopDetail">
    <div class="flex align-items-center">
      <cmm-image
        :src="hasPath(['shop', 'shop_icon'], shopInfo) ? shopInfo.shop.shop_icon || '' : ''"
        width="72rpx"
        height="72rpx"
        border-radius="50%"
      ></cmm-image>
      <div class="ml18 fs32 font-weight-600 c333">
        {{ hasPath(['shop', 'shop_name'], shopInfo) ? shopInfo.shop.shop_name : '--' }}
      </div>
    </div>
    <div style="border-bottom: 2rpx solid #f1f1f1" class="mt20 pb40 flex justify-content-space-between">
      <div class="flex flex-direction-column">
        <div class="num-font fs32 font-weight-600 c333">
          {{ hasPath(['shop', 'expr_score'], shopInfo) ? shopInfo.shop.expr_score.toFixed(2) : '--' }}
        </div>
        <div class="fs22 c999">商家体验分</div>
      </div>
      <div style="width: 2rpx; height: 70rpx; background: #f2f2f2"></div>
      <div class="flex flex-direction-column">
        <div class="flex">
          <span class="num-font fs32 font-weight-600 c333 flex">{{
            hasPath(['shop', 'product_desc'], shopInfo) ? shopInfo.shop.product_desc.toFixed(2) : '--'
          }}</span>
          <div
            :class="[
              isLevel(hasPath(['shop', 'product_desc_level'], shopInfo) ? shopInfo.shop.product_desc_level : ''),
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
            {{ hasPath(['shop', 'product_desc_level'], shopInfo) ? shopInfo.shop.product_desc_level : '' }}
          </div>
        </div>
        <div class="fs22 c999">商品体验</div>
      </div>
      <div class="flex flex-direction-column">
        <div class="flex">
          <span class="num-font fs32 font-weight-600 c333 flex">{{
            hasPath(['shop', 'product_serv'], shopInfo) ? shopInfo.shop.product_serv.toFixed(2) : '--'
          }}</span>
          <div
            :class="[
              isLevel(hasPath(['shop', 'product_serv_level'], shopInfo) ? shopInfo.shop.product_serv_level : ''),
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
            {{ hasPath(['shop', 'product_serv_level'], shopInfo) ? shopInfo.shop.product_serv_level : '' }}
          </div>
        </div>
        <div class="fs22 c999">商家服务</div>
      </div>
      <div class="flex flex-direction-column">
        <div class="flex">
          <span class="num-font fs32 font-weight-600 c333 flex">{{
            hasPath(['shop', 'product_desc'], shopInfo) ? shopInfo.shop.product_post.toFixed(2) : '--'
          }}</span>
          <div
            :class="[
              isLevel(hasPath(['shop', 'product_desc_level'], shopInfo) ? shopInfo.shop.product_post_level : ''),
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
            {{ hasPath(['shop', 'product_desc_level'], shopInfo) ? shopInfo.shop.product_post_level : '' }}
          </div>
        </div>
        <div class="fs22 c999">物流体验</div>
      </div>
    </div>
    <template v-if="goodsList.length > 0 && !isFromClipVideoGoods">
      <div class="details-title mt24 mb24">热卖商品</div>
      <div class="pb24 grid grid-gap-24 grid-template-columns-3">
        <div v-for="(item, index) in goodsList" :key="index" @click.stop="goodsGo(item)">
          <cmm-image
            :src="item.cover | cdnImgResize(200)"
            width="200rpx"
            height="200rpx"
            border-radius="12rpx"
            style="height: 200rpx; max-width: 200rpx; min-width: 200rpx"
          ></cmm-image>
          <div class="ellipsis-1 c333 fs24 mt18">{{ item.title }}</div>
          <div class="fs20 c000 font-weight-bold mt4 num-font">
            ¥
            <span class="num-font font-weight-600 c333 fs28 ml2">{{
              isShowSensitivePrice ? item.activity_price / 100 : '??.?'
            }}</span>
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
import { getAShopGoodsList } from '../../../services/module/shop'
import { trackEvent } from '../../../common/event'
import { mapGetters } from 'vuex'

export default {
  name: 'DetailShop',
  props: {
    shopInfo: {
      type: Object,
      default: () => {}
    },
    product_id: {
      type: String
    },
    isFromClipVideoGoods: {
      default: false,
      type: Boolean
    }
  },
  data() {
    return {
      goodsList: []
    }
  },
  computed: {
    ...mapGetters('user', ['isShowSensitivePrice'])
  },
  methods: {
    async getShopGoodsList({ shop }) {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getAShopGoodsList({
          shop_id: shop?.shop_id,
          sort_column: 'day30_volume',
          order_by: false,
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
          from_index: 0
        },
        {
          cover: goodInfo.cover ?? ''
        }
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
      trackEvent('GoodsDetail', 'Click', 'LookGoodsDetail')
      const {
        shop: { shop_id }
      } = this.shopInfo
      uni.navigateTo({
        url: '/pagesA/shop/detail?shop_id=' + shop_id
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
