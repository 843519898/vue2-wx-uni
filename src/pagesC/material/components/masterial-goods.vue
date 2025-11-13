<template>
  <div>
    <div v-if="fromPage !== 'details'" class="details-card">
      <div class="details-title">关联商品</div>
      <goods-item
        v-for="(item, index) in goodsList"
        :key="index"
        :item="item"
        :from_index="FROM_INDEX_1114"
        @addUser="(item) => addUser(item, FROM_INDEX_1114)"
      />
    </div>
    <div v-if="goodsSimpleList.length !== 0" class="details-card">
      <div class="details-title">相似商品</div>
      <div v-for="(item, index) in goodsSimpleList" :key="index">
        <goods-item :item="item" @addUser="addUser" />
        <div
          v-if="goodsSimpleList.length !== index + 1"
          style="height: 2rpx; background: #f1f1f1"
          class="mt24 mb12"
        />
      </div>
    </div>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :add_source="add_source"
      :from_index="FROM_INDEX_1114"
    />
  </div>
</template>

<script>
import GoodsItem from './goods-item'
import { getAwemeProductInfo, getAwemeSimilarProductsInfo } from '@/services/module/video'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import { FROM_INDEX_1114 } from '@/utils/const/from-index'
import { trackEvent } from '@/common/event'
import { pluck } from 'ramda'

export default {
  name: 'MasterialGoods',
  components: { DouShowcasePopup, GoodsItem },
  props: {
    videoInfo: {
      type: Object,
      default: () => {}
    },
    fromPage: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      FROM_INDEX_1114,
      goodsList: [],
      goodsSimpleList: [],
      add_source: 28
    }
  },
  watch: {
    videoInfo(newVal, oldVal) {
      if (this.fromPage !== 'details') {
        this.getGoodsList()
      }
      this.getSimpleGoods()
    }
  },
  methods: {
    async getGoodsList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getAwemeProductInfo({
          aweme_product_id: this.videoInfo.aweme_product_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.goodsList = data
      } catch (e) {
        console.log(e)
      }
    },
    async getSimpleGoods() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getAwemeSimilarProductsInfo({
          aweme_product_id: this.videoInfo.aweme_product_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.goodsSimpleList = data
      } catch (e) {
        console.log(e)
      }
    },
    addUser(item, fromIndex) {
      if (fromIndex) {
        trackEvent(
          'MaterialDetails',
          'Click',
          'AddShowcase',
          JSON.stringify({
            product_id: item.product_id,
            dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
            ab_test: item.layerid_expid,
            resource: fromIndex,
            match_id: item.match_id,
            product_label: item?.tag_list ?? [] |> pluck('name')
          })
        )
      }

      this.$refs.douShowcasePopup.onOpen([item])
    }
  }
}
</script>

<style scoped></style>
