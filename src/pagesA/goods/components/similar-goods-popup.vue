<template>
  <div>
    <u-popup :show="show" mode="bottom" round="32rpx" @close="onClose">
      <div class="p24">
        <div class="flex-between mb32">
          <span class="font-weight-600 fs36 c333 ml16">获得更多权益</span>
          <img src="@cdn?b8a37f12f214" style="width: 48rpx; height: 48rpx" @click="onClose" />
        </div>
        <scroll-view scroll-y style="width: 100%; height: 70vh" @scrolltolower="onLinesMore">
          <div class="flex align-items-center">
            <u--image
              :src="require('@cdn?64f3c3abd85f')"
              width="240rpx"
              height="240rpx"
              radius="16rpx"
              class="flex-shrink-0"
            ></u--image>
            <div class="ml16">
              <div class="c333 fs28 font-weight-500">扫码联系小蝉同学：</div>
              <div class="fs26 c666 mt20">
                · 支持免费领样<br />
                · 获得更高佣金
              </div>
            </div>
          </div>
          <u-line margin="32rpx 0"></u-line>
          <div>
            <div class="c333 fs32 font-weight-600">相似高佣商品</div>
            <div v-for="(item, index) in similarList" :key="index">
              <similar-goods-item
                :item="item"
                :from_index="FROM_INDEX_POPUP_SIMILAR"
                @addUser="addUser"
              ></similar-goods-item>
              <u-line v-if="similarList.length !== index + 1" margin="40rpx 0 18rpx 0"></u-line>
            </div>
          </div>
          <no-data-com v-if="loadStatus === 'nomore' && similarList.length === 0"></no-data-com>
          <u-loadmore
            v-else
            margin-top="24rpx"
            :status="loadStatus"
            icon-color="#FF7752"
            @loadmore="onLinesMore"
          ></u-loadmore>
        </scroll-view>
      </div>
      <dou-showcase-popup
        ref="douShowcasePopup"
        title="选择抖音号"
        :add_source="SOURCE_MORE_POPUP_SIMILAR"
        :from_index="FROM_INDEX_POPUP_SIMILAR"
      />
    </u-popup>
  </div>
</template>

<script>
import { concat } from 'ramda'
import DouShowcasePopup from '../../../components/common/dou-showcase-popup'
import { getSimilarProducts } from '../../../services/module/product'
import SimilarGoodsItem from './similar-goods-item'
import { SOURCE_MORE_POPUP_SIMILAR } from '../../../utils/const/add-source'
import { FROM_INDEX_POPUP_SIMILAR } from '../../../utils/const/from-index'

export default {
  name: 'SimilarGoodsPopup',
  components: { SimilarGoodsItem, DouShowcasePopup },
  data() {
    return {
      show: false,
      product_id: '',
      page_info: {
        page: 1,
        size: 10,
        total_page: 0
      },
      similarList: [],
      loadStatus: 'loading',
      SOURCE_MORE_POPUP_SIMILAR,
      FROM_INDEX_POPUP_SIMILAR
    }
  },
  methods: {
    onOpen(product_id = '') {
      this.product_id = product_id
      this.show = true
      this.getSimilarGoods()
    },
    onClose() {
      this.onResetList()
      this.show = false
    },
    addUser(item) {
      this.$refs.douShowcasePopup.onOpen([item])
    },
    async getSimilarGoods() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarProducts({
          product_id: this.product_id,
          ...this.page_info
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
    onLinesMore() {
      if (this.loadStatus === 'loading') {
        return
      }
      if (this.page_info.page < this.page_info.total_page) {
        this.page_info.page++
        this.getSimilarGoods()
      }
    },
    onResetList() {
      this.similarList = []
      this.page_info = {
        page: 1,
        size: 10,
        total_page: 0
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.ccc {
  display: flex;
  flex-shrink: 0;
}
</style>
