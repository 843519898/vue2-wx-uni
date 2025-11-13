<template>
  <view class="pb24">
    <view class="pt26 pl24 pr24">
      <instool-goods-item
        v-for="(item, index) in dataList"
        :key="index"
        :shop-item="item"
        class="mb24"
        :from_index="from_index"
        :issuing_position="issuing_position"
        :author_id="author_id"
        :amount_7_stat="amount_7_stat"
        @onShare="onShare"
      />
    </view>
    <u-loadmore :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
    <instool-goods-share-popup ref="instoolGoodsSharePopup" />
  </view>
</template>

<script>
import { getTalentRecommend } from '@/services/module/instool/talent'
import { concat } from 'ramda'
import InstoolGoodsItem from '../goods/instool-goods-item'
import { SOURCE_MINIPROGRAM_INSTOOL_TALENT } from '@/utils/const/add-source'
import InstoolGoodsSharePopup from '@/pages_instool/components/goods/instool-goods-share-popup'
import { FROMINDEX_MINIPROGRAM_INSTOOL_TALLENT_DETAIL } from '@/utils/const/from-index'

export default {
  name: 'GoodsRecommend',
  components: { InstoolGoodsItem, InstoolGoodsSharePopup },
  props: {
    author_id: {
      type: String,
      default: () => {
        return ''
      }
    },
    amount_7_stat: {
      type: String,
      default: () => {
        return ''
      }
    }
  },
  data() {
    return {
      from_index: FROMINDEX_MINIPROGRAM_INSTOOL_TALLENT_DETAIL,
      issuing_position: SOURCE_MINIPROGRAM_INSTOOL_TALENT,
      loadStatus: 'loading',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 0
      },
      dataList: []
    }
  },
  methods: {
    async getGoods() {
      try {
        this.loadStatus = 'loading'
        const {
          data: {
            data: { list, page_info }
          }
        } = await getTalentRecommend({
          author_id: this.author_id,
          issuing_position: SOURCE_MINIPROGRAM_INSTOOL_TALENT,
          ...this.pageInfo
        })
        this.dataList = list |> concat(this.dataList)
        this.pageInfo = page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    loadMore() {
      if (this.pageInfo.page < this.pageInfo.total_page) {
        this.pageInfo.page++
        this.getGoods()
      }
    },
    onShare(item, link, chain) {
      this.$refs.instoolGoodsSharePopup.open(item, link, chain)
    },
    onReset() {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 0
      }
      this.dataList = []
      this.getGoods()
    }
  }
}
</script>

<style scoped></style>
