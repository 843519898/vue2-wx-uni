<template>
  <div v-if="similarList.length !== 0" id="xiangsi" class="details-card">
    <div class="flex-between">
      <div class="fs32 font-weight-600 c333">相似高佣</div>
    </div>
    <div class="flex mt40">
      <div v-for="(item, index) in similarList" :key="index" class="flex-1 flex" @click="onClickDetail(item)">
        <u--image
          :src="item.product_cover | cdnImgResize(80)"
          width="76rpx"
          height="76rpx"
          radius="14rpx"
        ></u--image>
        <div class="flex-column-between ml12">
          <div class="num-font fs26 c333 font-weight-600">
            ¥<span class="ml4 fs28 num-font">{{ item.price }}</span
            ><span class="fs24 cff5628 ml4">高佣{{ item.cos_ratio }}%</span>
          </div>
          <div class="c666 fs24">
            30天销量<span class="ml4 c333 font-weight-600">{{ getNumberShow(item.day30_volume) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getSimilarHighCommission } from '@/services/module/kuaishou'
import { getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROMINDEX_KUAISHOU_DETAIL_GOODS } from '@/pages_kuaishou/const/from-index'
import { SOURCE_POSITION_DETAIL_FAMILIAR_TO_DETAIL } from '@/utils/source-point/const'
import { platformEnum } from '@/store/modules/platform'

export default {
  name: 'SimilarGoods',
  props: {
    product_id: {
      type: [Number, String]
    }
  },
  data() {
    return {
      similarList: []
    }
  },
  watch: {
    product_id: {
      handler() {
        if (this.product_id) {
          this.getSimilarGoods()
        }
      },
      immediate: true
    }
  },
  methods: {
    getNumberShow,
    async getSimilarGoods() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarHighCommission({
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
    onClickDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_KUAISHOU_DETAIL_GOODS,
          source_position: SOURCE_POSITION_DETAIL_FAMILIAR_TO_DETAIL
        },
        {
          cover: item.product_cover ?? ''
        },
        platformEnum.KUAISHOU
      )
    },
    exposureCard() {
      const observer = uni.createIntersectionObserver(this)
      observer.relativeToViewport().observe(`#xiangsi`, (res) => {
        if (res.intersectionRatio > 0 && this.isExposure === false) {
          observer.disconnect()
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
