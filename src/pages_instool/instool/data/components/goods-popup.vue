<template>
  <u-popup
    :show="show"
    mode="bottom"
    :round="8"
    safe-area-inset-bottom
    closeable
    height="1216rpx"
    @open="onOpen"
    @close="onClose"
  >
    <scroll-view
      scroll-y
      class="picker-main safe-area-inset-bottom"
      style="height: 1116rpx"
      @scrolltolower="loadMore"
    >
      <view class="pt32 pb32 pl32 pr32">
        <view class="c333 fs36">查看商品明细</view>
        <view v-for="(item, index) in productList" :key="index" class="c333 pt32 pb32 border-bottom-1">
          <view class="font-weight-600">{{ item.product_name }}</view>
          <view class="c666 mt8">商品ID:{{ item.product_id }}</view>
        </view>
      </view>
      <no-data-com v-if="productList.length === 0 && loadStatus !== 'loading'" title="暂无数据"></no-data-com>
      <u-loadmore v-else :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
    </scroll-view>
  </u-popup>
</template>

<script>
import { palletRecommendProducts } from '@/services/module/data'

export default {
  props: {
    authorItem: {
      type: Object,
      default: () => {}
    },
    type: {
      type: [String, Number],
      default: 1
    },
    item: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      show: false,
      params: {
        page: 1,
        size: 10,
        total_page: 1
      },
      productList: [],
      loadStatus: 'loading'
    }
  },
  watch: {
    show(newVal) {
      if (newVal) {
        this.params.page = 1
        this.params.total_page = 1
        this.productList = []
        if (this.type == 2) {
          this.getVisitedProductRecords()
        } else if (this.type == 1) {
          this.productList = [this.item]
          this.loadStatus = 'nomore'
        }
      }
    }
  },
  methods: {
    onOpen(id) {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    // 获取商品列表
    async getVisitedProductRecords() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await palletRecommendProducts({
          author_id: this.authorItem.author_id,
          pallet_id: this.item?.pallet_id,
          ...this.params
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.productList = [...this.productList, ...data.list] ?? []
        this.params.total_page = data.page_info.total_page
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    //加载更多
    loadMore() {
      if (this.params.page < this.params.total_page) {
        this.params.page++
        this.getVisitedProductRecords()
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
