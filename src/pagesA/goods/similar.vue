<template>
  <div class="page-background-F5F5F5">
    <div class="pl24 pr24 bg-f">
      <similar-goods-detail :item="dataInfo" :product_id="product_id"></similar-goods-detail>
    </div>
    <similar-sort custom-bar="0" :type-list="typeList" @onClickType="onClickType"></similar-sort>
    <div class="m24">
      <div class="bg-f p24 br24" style="min-height: 800rpx">
        <div v-for="(item, index) in similarList" :key="index">
          <similar-goods-item :item="item" :from_index="from_index" @addUser="addUser"></similar-goods-item>
          <u-line v-if="similarList.length !== index + 1" margin="40rpx 0 18rpx 0"></u-line>
        </div>
        <u-loadmore
          margin-top="24rpx"
          :status="loadStatus"
          icon-color="#FF7752"
          @loadmore="getSimilarGoods"
        ></u-loadmore>
      </div>
    </div>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :add_source="SOURCE_GOODS_DETAIL_SIMILAR"
      :from_index="from_index"
    ></dou-showcase-popup>
  </div>
</template>

<script>
import SimilarGoodsDetail from './components/similar-goods-detail'
import { getDetailInfo } from '@/services/module/column'
import { concat } from 'ramda'
import SimilarSort from './components/similar-sort'
import { getSimilarProducts } from '../../services/module/product'
import SimilarGoodsItem from './components/similar-goods-item'
import DouShowcasePopup from '../../components/common/dou-showcase-popup'
import { SOURCE_GOODS_DETAIL_SIMILAR } from '../../utils/const/add-source'
import { FROM_INDEX_MASTERIAL_DETAIL_GOODS } from '../../utils/const/from-index'
import { SourcePositionAction } from '@/utils/source-point/action'
import { SOURCE_POSITION_DETAIL_FAMILIAR_TO_FAMILIAR } from '@/utils/source-point/const'

export default {
  name: 'Similar',
  components: { DouShowcasePopup, SimilarGoodsItem, SimilarSort, SimilarGoodsDetail },
  data() {
    return {
      product_id: '',
      from_index: '',
      dataInfo: {},
      page_info: {
        page: 1,
        size: 10,
        total_page: 0
      },
      similarList: [],
      loadStatus: 'loading',
      SOURCE_GOODS_DETAIL_SIMILAR,
      FROM_INDEX_MASTERIAL_DETAIL_GOODS
    }
  },
  computed: {
    typeList() {
      const typeList = [
        {
          title: '综合',
          sort_column: 'similarity_score',
          need_sort: false
        },
        {
          title: '30日销量',
          sort_column: 'day30_volume',
          need_sort: true
        },
        {
          title: '佣金率',
          sort_column: 'cos_ratio',
          need_sort: true
        },
        {
          title: '佣金',
          sort_column: 'cos_fee',
          need_sort: true
        },
        {
          title: '到手价',
          sort_column: 'price',
          need_sort: true
        }
      ]
      return typeList
    }
  },
  onLoad(option) {
    this.product_id = option?.product_id
    this.from_index = option?.from_index || FROM_INDEX_MASTERIAL_DETAIL_GOODS
    this.getDetailInfo()
    this.getSimilarGoods()
  },
  onReachBottom() {
    if (this.loadStatus === 'loading') {
      return
    }
    if (this.page_info.page > this.page_info.total_page) {
      return
    }
    this.getSimilarGoods()
  },
  methods: {
    async getDetailInfo() {
      try {
        const { product_id } = this
        const {
          data: { data, errCode, errMsg }
        } = await getDetailInfo({ product_id })
        this.dataInfo = { ...data, ...this.dataInfo }
      } catch (e) {
        console.log(e)
      }
    },
    onClickType(item, index, indexType) {
      this.onResetList()
      this.getSimilarGoods(item.sort_column, indexType)
    },
    async getSimilarGoods(sort_column = 'similarity_score', order_by = 'desc') {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarProducts({
          product_id: this.product_id,
          ...this.page_info,
          sort_column,
          order_by
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.similarList = data.list |> concat(this.similarList)
        this.page_info = data.page_info
      } catch (e) {
        console.log(e)
      } finally {
        this.loadStatus = this.page_info.page >= this.page_info.total_page ? 'nomore' : 'loadmore'
        this.page_info.page++
      }
    },
    onResetList() {
      this.page_info = {
        page: 1,
        size: 10,
        total_page: 0
      }
      this.similarList = []
    },
    addUser(item) {
      SourcePositionAction('AddShowcase', SOURCE_POSITION_DETAIL_FAMILIAR_TO_FAMILIAR)
      this.$refs.douShowcasePopup.onOpen([item])
    }
  }
}
</script>

<style lang="scss" scoped>
.page-background-F5F5F5 {
  min-height: 100vh;
}
</style>
