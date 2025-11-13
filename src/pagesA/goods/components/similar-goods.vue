<template>
  <div v-if="similarList.length !== 0" id="xiangsi" class="details-card">
    <div class="flex-between">
      <div class="fs28 font-weight-600 c333">相似高佣</div>
      <div class="flex-center" @click="onClickMore">
        <span class="fs24 c333 mr12">更多高佣</span>
        <img src="@cdn?4073d6643bf6" style="width: 12rpx; height: 20rpx" />
      </div>
    </div>
    <div class="flex mt40">
      <div v-for="(item, index) in similarList" :key="index" class="flex-1 flex" @click="onClickDetail(item)">
        <u--image :src="item.cover | cdnImgResize(80)" width="76rpx" height="76rpx" radius="14rpx"></u--image>
        <div class="flex-column-between ml12">
          <div class="num-font fs26 c333 font-weight-600">
            ¥<span class="ml4 fs28 num-font">{{ isShowSensitivePrice ? item.price / 100 : '??.?' }}</span
            ><span class="fs24 cff5628 ml4">高佣{{ item.cos_ratio }}%</span>
          </div>
          <div class="c666 fs24">
            30天销量<span class="ml4 c333 font-weight-600">{{
              isWhiteUser ? getNumberShow(item.day30_volume) : item.day30_volume_value
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getSimilarProducts } from '@/services/module/product'
import { getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROM_INDEX_MASTERIAL_DETAIL_GOODS, INDEX_MORE_HEIGHT_MONEY } from '@/utils/const/from-index'
import { SOURCE_POSITION_DETAIL_FAMILIAR_TO_DETAIL } from '@/utils/source-point/const'
import { trackEvent } from '@/common/event'
import { mapGetters } from 'vuex'
export default {
  name: 'SimilarGoods',
  props: {
    product_id: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      similarList: [],
      INDEX_MORE_HEIGHT_MONEY
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice'])
  },
  mounted() {
    this.getSimilarGoods()
    this.exposureCard()
  },
  methods: {
    getNumberShow,
    async getSimilarGoods() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarProducts({
          product_id: this.product_id,
          size: 2,
          page: 1
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.similarList = data.list
      } catch (e) {
        console.log(e)
      }
    },
    onClickMore() {
      uni.navigateTo({
        url: `/pagesA/goods/similar?product_id=${this.product_id}&from_index=${INDEX_MORE_HEIGHT_MONEY}`
      })
    },
    onClickDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROM_INDEX_MASTERIAL_DETAIL_GOODS,
          source_position: SOURCE_POSITION_DETAIL_FAMILIAR_TO_DETAIL
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    exposureCard() {
      const observer = uni.createIntersectionObserver(this)
      observer.relativeToViewport().observe(`#xiangsi`, (res) => {
        if (res.intersectionRatio > 0 && this.isExposure === false) {
          observer.disconnect()
          trackEvent('GoodsDetail', 'View', 'SimilarHigh')
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
