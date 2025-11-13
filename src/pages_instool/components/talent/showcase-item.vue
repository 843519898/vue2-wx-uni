<template>
  <div class="box mb24" @click="onClickDetail(shopItem)">
    <div class="flex">
      <img :src="shopItem.cover | cdnImgResize(100)" class="br8" style="width: 220rpx; height: 220rpx" />
      <div class="ml16 flex-1 flex flex-direction-column justify-content-space-between">
        <div class="c333 font-weight-500 fs28 ellipsis-1">{{ shopItem.title }}</div>
        <div>
          <div class="mt8 flex fs20 cff5110">
            <div class="sales-box br4">
              <span>30日销量 {{ getNumberShow(shopItem.day30_volume) }}</span>
            </div>
          </div>
          <div class="flex align-items-center mt8">
            <div class="cf03924 num-font font-weight-600 fs28 relative" style="top: 2rpx">
              ¥{{ shopItem.price }}
            </div>
          </div>
          <div class="mt4 flex align-items-center">
            <div class="cff5110 fs24">蝉选高佣{{ shopItem.jx_cos_ratio }}%</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatPenny, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROMINDEX_INSTOOL } from '@/utils/const/from-index'

export default {
  name: 'ShowcaseItem',
  props: {
    shopItem: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      moreFlag: false,
      from_index: FROMINDEX_INSTOOL
    }
  },
  methods: {
    formatPenny,
    getNumberShow,
    onClickDetail({ product_id, cover }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: this.from_index
        },
        {
          cover: cover ?? ''
        }
      )
    },
    onShare() {
      this.$emit('onShare', this.shopItem)
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  padding: 24rpx;
  padding-bottom: 36rpx !important;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .sales-box {
    padding: 2rpx 6rpx;
    background: #fff6f3;
  }

  .brand-box {
    padding: 2rpx 6rpx;
    background: #fff;
    border: 1rpx solid #ff5110;
    border-radius: 4rpx;
  }
}
</style>
