<template>
  <div class="pb24 pl20 pr20">
    <img
      src="@cdn?09468ea979e5"
      class="mt-16 -mb-4 m-auto"
      style="width: 710rpx; height: 140rpx"
      @click="goKjWechat"
    />
    <sell-goods-item
      ref="sellGoodsItemRef"
      :source_position="source_position"
      :product_list="product_list"
      :category_map="category_map"
      :loading-goods="loadingGoods"
      :show-check-box="showCheckBox"
      :from_index="fromIndex"
      :search-params="searchParams"
      :good-detail-from-index="FROM_INDEX_SELL_PRODUCT_HEAD"
      :add_source="SOURCE_SELL_GOODS_ADD"
      :current-tab="2"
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
import { formatTime } from '@/utils/tools'
import { append, concat, map } from 'ramda'
import { FROM_INDEX_SELL_PRODUCT_HEAD, FROM_INDEX_JIANBAO_ADDSHOWCASE } from '@/utils/const/from-index'
import { SOURCE_SELL_GOODS_ADD } from '@/utils/const/add-source'
import { cmmRoutes } from '@/routes'

export default {
  name: 'SellGoods',
  components: { SellGoodsItem },
  inject: ['getFromIndex'],
  props: {
    source_position: {
      type: String,
      default: ''
    },
    author_id: {
      type: String,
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
      queryParams: {},
      SOURCE_SELL_GOODS_ADD,
      FROM_INDEX_SELL_PRODUCT_HEAD,
      FROM_INDEX_JIANBAO_ADDSHOWCASE,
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
      return {
        author_id: this.author_id,
        start_date: this.defaultDate[0],
        end_date: this.defaultDate[this.defaultDate.length - 1],
        type: 3,
        sort_column: this.sort_column,
        is_cx_product: this.is_cx_product, // 默认蝉选高佣
        order_by: 'desc',
        ...this.pageInfo
      }
    }
  },
  watch: {
    showCheckBox(value) {
      if (!value) {
        // 清空选中的记录
        this.resetCheckRecord()
      }
    }
  },
  mounted() {
    this.getLiveList()
  },
  methods: {
    formatTime,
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
        this.pageInfo = data?.page_info
        this.category_map = []
        if (data?.category_map) {
          for (const key in data.category_map) {
            const tempObj = { name: key, num: data.category_map[key] }
            this.category_map = this.category_map |> append(tempObj)
          }
        }
        this.$emit('onUpdatePage', this.pageInfo, null, this.product_list)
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
      this.product_list.map((i) => {
        i.checkboxValue = []
      })
      this.$refs.sellGoodsItemRef?.reverseAllCheckBox()
    },
    getCheckBox() {
      return this.$refs.sellGoodsItemRef.getCheckBox()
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
      // 清空选中的记录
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

<style scoped></style>
