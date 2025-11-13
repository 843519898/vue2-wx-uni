<template>
  <div class="page-background-F5F5F5 pt24 pb24">
    <view class="ml24 mr24 mb24">
      <cmm-image
        :src="require('@cdn?e607c2720174')"
        border-radius="16rpx"
        height="210rpx"
        width="100%"
      ></cmm-image>
      <item-list
        :flow-list="flowList"
        :load-status="loadStatus"
        :custom-bar="tabHeight"
        :from_index="FROMINDEX_MINIPROGRAM_SHARE_EARN"
        :is-first-banner="2"
        @loadMore="loadMore"
        @onClickType="onClickType"
      ></item-list>
    </view>
    <back-app></back-app>
  </div>
</template>

<script>
import { concat } from 'ramda'
import { getGoodsPage } from '@/services/module/column'
import ItemList from '@/pagesA/selectGoods/components/item-list'
import { FROMINDEX_MINIPROGRAM_SHARE_EARN } from '@/utils/const/from-index'
import { trackEvent } from '../../common/event'

export default {
  components: { ItemList },
  data() {
    return {
      FROMINDEX_MINIPROGRAM_SHARE_EARN,
      tabHeight: '-1px',
      flowList: [],
      loadStatus: 'loading',
      sort_column: 'base_score',
      order_by: 'desc',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      }
    }
  },
  onLoad() {
    this.getGoods()
  },
  onShow() {
    trackEvent('底部导航', '点击', '分享赚')
  },
  onReachBottom() {
    if (!this.pageInfo || this.loadStatus === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getGoods()
  },
  onPullDownRefresh() {
    this.initPage()
    this.getGoods()
    uni.stopPullDownRefresh()
  },
  methods: {
    async getGoods() {
      this.loadStatus = 'loading'
      try {
        const page = {
          size: 10,
          sort_column: this.sort_column,
          order_by: this.order_by,
          shareable: 2, // 高级选项 分享赚 1未开启 2开启
          page: this.pageInfo.page
        }
        const {
          data: { data, errCode, errMsg }
        } = await getGoodsPage(page)
        this.flowList = data?.list ?? [] |> concat(this.flowList)
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    //点击条件搜索
    onClickType(item, sortIndex) {
      this.initPage()
      this.order_by = do {
        if (!item.need_sort) {
          ;('desc')
        } else {
          sortIndex ? 'desc' : 'asc'
        }
      }
      this.sort_column = item.sort_column
      this.getGoods()
    },
    loadMore() {
      this.getGoods()
    },
    initPage() {
      this.flowList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.type-image {
  margin: 24rpx;
  overflow: hidden;
  background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  border-radius: 16rpx;
  box-shadow: 0 10px 100rpx -10rpx rgb(255 119 82 / 50%);
}
</style>
