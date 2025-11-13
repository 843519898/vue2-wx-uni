<template>
  <u-popup
    :show="show"
    mode="bottom"
    :safe-area-inset-bottom="false"
    round="16rpx"
    :overlay-style="{
      zIndex: 10090
    }"
    :z-index="10090"
    @close="onClose"
  >
    <div class="flex justify-content-space-between p32">
      <span class="c333 fs36 font-weight-500">{{ popupTitle }}</span>
      <img src="@cdn?0d6e33b999d5" style="width: 48rpx; height: 48rpx" @click="onClose" />
    </div>
    <scroll-view scroll-y class="h-900 item-linear-bg pb24" @scrolltolower="onReachBottomList">
      <div class="pl24 pt24 pr24">
        <order-detail-item
          v-for="(item, index) in goodsList"
          :key="index"
          :item="item"
          :index="index"
        ></order-detail-item>
      </div>
      <u-loadmore
        v-if="!(goodsList.length === 0 && loadStatus === 'nomore')"
        :status="loadStatus"
        icon-color="#FF7752"
        @loadmore="getDataList"
      ></u-loadmore>
      <no-data-com v-else></no-data-com>
    </scroll-view>
  </u-popup>
</template>

<script>
import { getOrderDetail } from '../../../services/module/order'
import { concat } from 'ramda'
import OrderDetailItem from '../../components/order/order-detail-item'

export default {
  name: 'OrderDetailList',
  components: { OrderDetailItem },
  data() {
    return {
      show: false,
      loadStatus: 'loadmore',
      popupTitle: '',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      goodsList: [],
      queryParams: {}
    }
  },
  methods: {
    onOpen(options, popupTitle = '') {
      this.popupTitle = popupTitle
      this.show = true
      this.getDataList(options)
    },
    onClose() {
      this.show = false
      this.goodsList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      this.queryParams = {}
    },
    async getDataList(options = {}) {
      console.log(this.queryParams, 'this.queryParams')
      this.queryParams = options ? options : this.queryParams
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, errMsg }
        } = await getOrderDetail({
          ...this.pageInfo,
          ...this.queryParams
        })
        this.goodsList = data?.list |> concat(this.goodsList)
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    onReachBottomList() {
      if (this.loadStatus === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getDataList(this.queryParams)
    }
  }
}
</script>

<style lang="scss" scoped>
.item-linear-bg {
  background: linear-gradient(180deg, #fff 0%, #f5f5f5 120rpx, #f5f5f5 100%);
}
</style>
