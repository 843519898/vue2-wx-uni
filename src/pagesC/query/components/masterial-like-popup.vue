<template>
  <u-popup
    :show="show"
    :duration="250"
    mode="bottom"
    :safe-area-inset-bottom="true"
    round="16rpx"
    @close="onClose"
  >
    <div>
      <div class="pl32 pr32 pt32 mb50">
        <span class="c333 fs36 font-weight-600">相似素材</span>
      </div>
      <scroll-view style="height: 1000rpx" scroll-y @scrolltolower="onLinesMore">
        <no-data-com v-if="loadStatus !== 'loading' && list.length === 0" title="暂无素材"></no-data-com>
        <template v-else>
          <div v-for="(item, index) in list" :key="index">
            <masterial-item :item="item"></masterial-item>
          </div>
          <!--          <ui-loading :loadStatus="loadStatus"></ui-loading>-->
          <u-loadmore :status="loadStatus" icon-color="#FF7752" @loadmore="onLinesMore"></u-loadmore>
          <div style="height: 24rpx"></div>
        </template>
      </scroll-view>
    </div>
  </u-popup>
</template>

<script>
import { getSimilarList } from '@/services/module/material'
import { concat } from 'ramda'
import { getNumberShow } from '@/utils/tools'
import MasterialItem from './masterial-item'

export default {
  name: 'MasterialLikePopup',
  components: { MasterialItem },
  data() {
    return {
      show: false,
      list: [],
      loadStatus: 'loading',
      pageInfo: {
        page: 1,
        size: 5,
        total_count: 0
      },
      search_str: ''
    }
  },
  methods: {
    getNumberShow,
    onOpen(search_str) {
      this.search_str = search_str
      this.getApiList()
      this.show = true
    },
    onClose() {},
    onLinesMore() {
      if (this.loadStatus === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getApiList()
    },
    async getApiList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarList({
          ...this.pageInfo,
          search_str: this.search_str
        })
        if (errCode === 0) {
          this.list = data?.list |> concat(this.list)
          this.pageInfo = data?.page_info
        }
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
    }
  }
}
</script>

<style lang="scss" scoped></style>
