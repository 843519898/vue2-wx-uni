<template>
  <div class="pt16 pb24 pl20 pr20">
    <scroll-view :scroll-x="true">
      <div class="flex">
        <div
          :style="{
            width: '156rpx',
            border: currentRoom === -1 ? '2rpx solid #FF5628' : '2rpx solid #FFFFFF'
          }"
          class="flex-shrink-0 br10 bg-f flex-center c000 fs28 font-weight-500"
          @click="onClickLive({}, -1)"
        >
          全部
        </div>
        <div
          v-for="(item, index) in live_list"
          :key="index"
          class="ml24 bg-f br10 pt20 pl20 pb20 flex-shrink-0"
          :style="{
            width: '254rpx',
            border: currentRoom === index ? '2rpx solid #FF5628' : '2rpx solid #FFFFFF'
          }"
          @click="onClickLive(item, index)"
        >
          <div class="c000 fs28 font-weight-500 ellipsis-1">{{ item.title }}</div>
          <div class="fs20 mt-4" style="color: #bababa">{{ formatTime(item.begin_time) }}开播</div>
          <!--          <img  src="@cdn?05fc4e6a3f94" style="width: 80rpx;height: 32rpx" class="mt16">-->
          <div v-if="item.status === 2" class="flex-shrink-0 flex">
            <div style="height: 32rpx" class="mt16 flex-center pt5 pb5 br8 pl10 pr10">
              <div class="cFF5628 fs24">直播中</div>
              <div class="relative" style="bottom: 4rpx">
                <div class="bar bar1 br4"></div>
                <div class="bar bar2 br4"></div>
                <div class="bar bar3 br4"></div>
              </div>
            </div>
          </div>
          <div v-else class="fs20 mt16" style="color: #bababa">{{ formatSeconds(item.duration) }}</div>
        </div>
      </div>
    </scroll-view>
    <img
      src="@cdn?09468ea979e5"
      class="mt-16 -mb-4 m-auto"
      style="width: 710rpx; height: 140rpx"
      @click="goKjWechat"
    />
    <sell-goods-item
      ref="sellGoodsItemRef"
      :product_list="product_list"
      :category_map="category_map"
      :loading-goods="loadingGoods"
      :show-check-box="showCheckBox"
      :from_index="fromIndex"
      :search-params="searchParams"
      :good-detail-from-index="FROM_INDEX_SELL_LIVE_HEAD"
      :add_source="SOURCE_SELL_LIVE_ADD"
      :current-tab="0"
      @onSearchList="onSearchList"
      @changeFav="changeFav"
      @updateCheckObj="$emit('updateCheckObj', $event)"
      @updateCheckRecord="checkRecordList = $event"
    ></sell-goods-item>
  </div>
</template>

<script>
import SellGoodsItem from './sell-goods-item'
import { getAuthorDynamicReportDetail } from '@/services/module/see-hot-goods'
import { formatSeconds, formatTime } from '@/utils/tools'
import { append, concat, findIndex, map, propEq } from 'ramda'
import { FROM_INDEX_JIANBAO_ADDSHOWCASE, FROM_INDEX_SELL_LIVE_HEAD } from '@/utils/const/from-index'
import { SOURCE_SELL_LIVE_ADD } from '@/utils/const/add-source'
import { cmmRoutes } from '@/routes'

export default {
  name: 'SellLive',
  components: { SellGoodsItem },
  inject: ['getFromIndex'],
  props: {
    author_id: {
      type: String,
      default: () => ''
    },
    live_id: {
      type: [String, Number],
      default: () => ''
    },
    defaultDate: {
      type: Array,
      default: () => []
    },
    showCheckBox: {
      type: Boolean,
      default: () => false
    },
    checked: {
      type: Array,
      default: () => []
    },
    searchParams: {
      type: Object,
      default: () => {}
    },
    lastRoom: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    const isCxProduct =
      typeof this.searchParams.is_cx_product === 'undefined' ? 0 : this.searchParams.is_cx_product
    return {
      product_list: [],
      live_list: [],
      category_map: [],
      loadingGoods: 'loading',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      currentRoom: -1,
      lastRoomId: '',
      queryParams: {},
      FROM_INDEX_SELL_LIVE_HEAD,
      SOURCE_SELL_LIVE_ADD,
      FROM_INDEX_JIANBAO_ADDSHOWCASE,
      isFirstTime: true,
      checkRecordList: [],
      sort_column: this.searchParams.sort_column || 'amount',
      is_cx_product: isCxProduct // 默认蝉选高佣
    }
  },
  computed: {
    fromIndex() {
      return this.getFromIndex() ?? FROM_INDEX_JIANBAO_ADDSHOWCASE
    },
    fetchListParams() {
      let liveId = ''
      if (this.isFirstTime && this.live_id) {
        liveId = this.live_id
      } else {
        liveId = this.live_list[this.currentRoom]?.room_id || this.lastRoomId || ''
      }
      return {
        author_id: this.author_id,
        start_date: this.defaultDate[0],
        end_date: this.defaultDate[this.defaultDate.length - 1],
        type: 1,
        sort_column: this.sort_column,
        is_cx_product: this.is_cx_product,
        order_by: 'desc',
        ...this.pageInfo,
        live_id: liveId
      }
    }
  },
  watch: {
    showCheckBox(value) {
      if (!value) {
        // 清空选中的记录
        this.resetCheckRecord()
      }
    },
    lastRoom: {
      handler(value) {
        this.currentRoom = typeof value.currentRoom === 'undefined' ? -1 : value.currentRoom

        this.lastRoomId = value.lastRoomId || ''
      },
      immediate: true
    }
  },
  mounted() {
    this.getLiveList()
  },
  methods: {
    formatTime,
    formatSeconds,
    getMoreList() {
      if (this.loadingGoods === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getLiveList()
    },
    async getLiveList() {
      if (!this.author_id) return
      try {
        this.loadingGoods = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getAuthorDynamicReportDetail({
          ...this.searchParams,
          ...this.fetchListParams,
          ...this.queryParams
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.product_list =
          data?.product_list
          |> concat(this.product_list)
          |> map((i) => {
            // 当前是全选状态或者选中记录列表中存在该项 则check选中
            i.checkboxValue =
              this.checked[0] === 'all' || this.checkRecordList.includes(i.product_id) ? [i.product_id] : []
            return i
          })
        this.live_list = data?.live_list
        if (this.isFirstTime && this.currentRoom === -1) {
          this.currentRoom = data?.live_list |> findIndex(propEq('room_id', this.live_id))
          this.isFirstTime = false
        }
        this.pageInfo = data?.page_info
        this.category_map = []
        if (data?.category_map) {
          for (const key in data.category_map) {
            const tempObj = { name: key, num: data.category_map[key] }
            this.category_map = this.category_map |> append(tempObj)
          }
        }
        this.$emit('onUpdatePage', this.pageInfo, this.currentRoom, this.product_list)
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadingGoods = 'nomore'
        } else {
          this.loadingGoods = 'loadmore'
        }
        this.pageInfo.page++
        this.$emit('ok', {
          listLength: this.product_list.length
        })
      }
    },
    async onResetPage() {
      this.product_list = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      // 清空选中的记录
      this.resetCheckRecord()
      await this.getLiveList()
      this.$emit('updateCheckObj', { select: 0, total: this.product_list.length })
    },
    onClickLive(item, index) {
      this.currentRoom = index
      this.lastRoomId = item.room_id || ''
      this.$emit('updateLiveRoom', { currentRoom: this.currentRoom, lastRoomId: index === -1 ? '' : item.room_id })
      this.onResetPage()
    },
    onSearchList(params) {
      this.$emit('updateSearchParams', params)
      this.sort_column = params.sort_column || 'amount'
      this.is_cx_product = typeof params.is_cx_product === 'undefined' ? 0 : params.is_cx_product
      this.queryParams = params
      this.onResetPage()
    },
    getAllCheckBox() {
      this.product_list.map((i) => {
        i.checkboxValue = [i.product_id]
        return i
      })
    },
    reverseAllCheckBox() {
      this.product_list.forEach((i) => {
        i.checkboxValue = []
      })
      this.$refs.sellGoodsItemRef?.reverseAllCheckBox()
    },
    getCheckBox() {
      return this.$refs.sellGoodsItemRef?.getCheckBox()
    },
    updateCollectStatus() {
      this.product_list.map((i) => {
        this.getCheckBox().forEach((t) => {
          if (i.product_id === t.product_id) {
            i.checkboxValue = [t.product_id]
            i.is_fav = true
          }
        })
        return i
      })
    },
    changeFav(val, index) {
      this.product_list[index].is_fav = val
    },
    resetCheckRecord() {
      this.checkRecordList = []
      this.reverseAllCheckBox()
      this.$refs.sellGoodsItemRef?.resetCheckRecord()
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    }
  }
}
</script>

<style lang="scss" scoped>
.bar {
  display: inline-block;
  width: 4rpx;
  height: 16rpx;
  background: #ff5628;
  border-top-right-radius: 20rpx;
  border-top-left-radius: 20rpx;
  animation: loader8913 2s linear infinite;
  transform-origin: bottom center;
}

.bar1 {
  margin-left: 4rpx;
  animation-delay: 0.3s;
}

.bar2 {
  margin-left: 4rpx;
  animation-delay: 0.6s;
}

.bar3 {
  margin-left: 4rpx;
  animation-delay: 0.9s;
}

@keyframes loader8913 {
  0% {
    transform: scaleY(0.07);
  }

  50% {
    transform: scaleY(1);
  }

  100% {
    transform: scaleY(0.07);
  }
}
</style>
