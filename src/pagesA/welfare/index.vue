<template>
  <div class="page-background-F5F5F5 pb24">
    <div class="pr24 pl24 pt24 bg-f">
      <cmm-image
        :src="require('@cdn?9f08dd46b6fd')"
        border-radius="16rpx"
        height="210rpx"
        width="100%"
      ></cmm-image>
    </div>
    <view class="mb24">
      <item-list
        :flow-list="flowList"
        :load-status="loadStatus"
        :custom-bar="tabHeight"
        :from_index="FROMINDEX_WELFARE"
        :is-first-banner="2"
        @loadMore="loadMore"
        @onClickType="onClickType"
      ></item-list>
    </view>
    <task-finish-popup ref="taskFinishPopup" />
    <back-app></back-app>
  </div>
</template>

<script>
import { gls } from '@/utils/storage'
import { concat } from 'ramda'
import { getWelfareGoodsForMinip } from '@/services/module/column'
import ItemList from '@/pagesA/selectGoods/components/item-list'
import { trackEvent } from '@/common/event'
import { FROMINDEX_WELFARE } from '@/utils/const/from-index'
import lottery from '@/mixins/lottery'
import TaskFinishPopup from '@/components/lottery/task-finish-popup.vue'

export default {
  components: { TaskFinishPopup, ItemList },
  mixins: [lottery],
  data() {
    return {
      tabHeight: '-1px',
      flowList: [],
      loadStatus: 'loading',
      sort_column: 'base_score',
      order_by: 'desc',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      },
      FROMINDEX_WELFARE,
      timer: null
    }
  },
  onLoad() {
    this.getGoods()
    trackEvent('CicadaChooseWelfareDetails', 'View', 'CicadaChooseWelfareDetails')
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
  onShareAppMessage() {
    const r = {
      title: '选品上蝉选，选爆品快人一步！',
      path: `pagesA/welfare/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
    return r
  },
  methods: {
    async getGoods() {
      this.loadStatus = 'loading'
      try {
        const page = {
          size: 10,
          sort_column: this.sort_column,
          order_by: this.order_by,
          page: this.pageInfo.page
        }
        const {
          data: { data, errCode, errMsg }
        } = await getWelfareGoodsForMinip(page)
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
