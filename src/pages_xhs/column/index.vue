<template>
  <div class="page-background-F5F5F5 pt24 pb24">
    <u-navbar
      v-if="!isInMiniProgram"
      placeholder
      :title="banner.name"
      title-color="#333333"
      title-size="36"
      :background="{ background: '#F5F5F5' }"
      :border-bottom="true"
      @click-left="goBack"
    >
      <template #left>
        <view class="custom-back" @click="goBack">
          <img src="@cdn?15d6b26c473a" class="w-32 h-32" />
        </view>
      </template>
    </u-navbar>
    <div class="ml24 mr24">
      <div
        v-if="loadingBanner"
        class="bg-f flex align-items-center justify-content-center"
        style="height: 210rpx; border-radius: 16rpx"
      >
        <u-loading-icon color="#FF7752"></u-loading-icon>
      </div>
      <image v-else :src="banner.mini_img" style="width: 100%; height: 210rpx; border-radius: 16rpx"></image>
    </div>
    <item-list
      ref="itemListRef"
      :show-edit="true"
      :is-edit-status="isEditStatus"
      :flow-list="flowList"
      :load-status="loadStatus"
      :custom-bar="tabHeight"
      :is-sort-by-one-day="true"
      :from_index="from_index"
      :is-first-banner="isFirstBanner"
      :source-position="SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL()"
      @loadMore="loadMore"
      @onClickType="onClickType"
      @goodsExposure="goodsExposure"
      @itemClickDetail="itemClickDetail"
    ></item-list>
    <div v-if="isEditStatus" class="h-300 w-full"></div>
    <bottom-batch-addition
      v-if="isEditStatus"
      ref="bottomBatchAdditionRef"
      :total="listTotal"
      :select-num="selectNum"
      :max-num="maxLimitEditNum"
      @selectAll="selectAll"
      @copyLink="copyLink"
      @addShowcase="bottomAddShowcase"
    />
    <dou-showcase-popup ref="douShowcasePopup" :add_source="SOURCE_COLUMN_BATCH_ADD" title="选择下红书号" />
    <back-app></back-app>
  </div>
</template>

<script>
import Vue from 'vue'
import { getBannerInfo, goodsPageByBanner } from '@/services/module/xhs-column'
import ItemList from '@/pages_xhs/selectGoods/components/item-list'
import share from '@/mixins/share.js'
import { reportWxEvent, trackEvent } from '@/common/event'
import { SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL } from '@/utils/source-point/const'
import { FROM_INDEX_COLUMN } from '@/utils/const/from-index'
import { showToast } from '@/utils/tools'
import { pluck } from 'ramda'
import { myCache } from '@/utils/storage'
import { getBatchCommonUc } from '@/services/module/product'
import DouShowcasePopup from '@/pages_xhs/components/dou-showcase-popup.vue'
import BottomBatchAddition from '@/pages_xhs/components/batch-addition/bottom-batch-addition.vue'
import { SOURCE_COLUMN_BATCH_ADD, SOURCE_COLUMN_BATCH_COPY } from '@/utils/const/add-source'

export default {
  components: { BottomBatchAddition, DouShowcasePopup, ItemList },
  provide: function () {
    return {
      isEditStatus: () => this.isEditStatus,
      showEdit: true,
      goEdit: () => {
        this.goEdit()
      },
      quitEdit: () => {
        this.quitEdit()
      },
      getSelectGoodsData: () => {},
      getBannerData: () => [],
      selectChange: this.selectChange
    }
  },
  data() {
    return {
      SOURCE_COLUMN_BATCH_ADD,
      banner: {
        name: '',
        mini_img: ''
      },
      tabHeight: Vue.prototype.statusBar + 40 + 'px',
      flowList: [],
      loadStatus: 'loading',
      sort_column: 'base_score',
      order_by: 'desc',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      },
      loadingBanner: false,
      from_index: FROM_INDEX_COLUMN,
      isFirstBanner: 0,
      isEditStatus: false,
      maxLimitEditNum: 100,
      // #ifdef MP-WEIXIN
      isInMiniProgram: true
      // #endif
    }
  },
  computed: {
    listTotal() {
      if (this.flowList.length === 0) {
        return 0
      } else {
        const total = this.flowList?.length ?? 0
        if (total >= this.maxLimitEditNum) {
          return this.maxLimitEditNum
        } else {
          return total
        }
      }
    },
    selectNum() {
      let count = 0
      if (this.flowList.length === 0) {
        return 0
      } else {
        this.flowList.forEach((item) => {
          if (item.is_select) count++
        })
      }
      return count
    }
  },
  mixin: [share],
  onLoad(option) {
    if (option.banner_id === '1') {
      this.isFirstBanner = 1
    }
    this.getBannerInfo(option.banner_id)
    if (option?.from_index && JSON.parse(option?.from_index)) {
      this.from_index = option.from_index
    }
  },
  onReachBottom() {
    if (!this.pageInfo || this.loadStatus === 'loading') return
    if (this.pageInfo?.page > this.pageInfo?.total_page) {
      return
    }
    this.getProdList()
  },
  onPageScroll() {
    this.$refs.itemListRef.onItemScroll()
  },
  methods: {
    bottomAddShowcase() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const flowlist_urls_product_id = this.flowList
        .filter((item) => {
          return item.is_select
        })
        .map((item) => {
          return {
            product_id: item.product_id
          }
        })
      this.$refs.douShowcasePopup.onOpen(flowlist_urls_product_id)
    },
    async copyLink() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const urls =
        this.flowList.filter((item) => {
          return item.is_select && item.detail_url
        }) |> pluck('detail_url')
      const obj = {
        product_urls: urls,
        add_source: SOURCE_COLUMN_BATCH_COPY,
        // from_index: SELECTION_FORM_INDEX + '',
        user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
      }
      const {
        data: { data, errCode, errMsg }
      } = await getBatchCommonUc(obj)
      if (errCode == 0) {
        const fail_list = data?.fail_list ?? []
        const succ_list = data?.succ_list ?? []
        if (fail_list.length > 0 && succ_list.length == 0) {
          showToast(`${fail_list.length}款商品复制链接失败`)
          return
        }
        const copyList = succ_list |> pluck('new_url')
        let copyStr = ''
        for (let i = 0; i < copyList.length; i++) {
          const item = copyList[i]
          copyStr += item + (i != copyList.length - 1 ? ',' : '')
        }
        // if (fail_list.length > 0) {
        //   showToast(`部分商品仅供蝉选切片达人添加,其余${succ_list.length}款商品复制链接成功`)
        // } else {
        //   showToast('商品链接复制成功')
        // }
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(copyStr),
          envVersion: require('@/../get-version-env')()
        })
      } else {
        showToast(errMsg)
      }
    },
    async selectAll(v) {
      let maxItem = null
      let maxIndex = 0
      this.flowList.forEach((item, index) => {
        if (this.selectNum === this.maxLimitEditNum - 1) {
          maxItem = item
          maxIndex = index
        }
        if (this.selectNum < this.maxLimitEditNum || !v) item.is_select = v
      })
      if (maxItem && v) {
        const scrollDomTop = await this.getDomTop(this.$refs['itemListRef'], '.item-list')
        const maxDomTop = await this.getDomTop(
          this.$refs.itemListRef.$refs[`homeGoodsListRef${maxIndex}`][0],
          `#list-item-id-${maxIndex}`
        )
        uni.pageScrollTo({
          scrollTop: maxDomTop - scrollDomTop,
          duration: 300
        })
        showToast(`每次限选${this.maxLimitEditNum}个商品，已补充排名前列的商品`)
      }
    },
    selectChange(item) {
      const product_id = item.product_id
      const v = item.is_select
      if (this.selectNum >= this.maxLimitEditNum && !v) {
        uni.showToast({
          title: `每次最多可选${this.maxLimitEditNum}个商品！已超出限制`,
          icon: 'none'
        })
        return
      }
      if (this.flowList?.length ?? 0 > 0) {
        const flowItem = this.flowList.find((item) => {
          return item.product_id == product_id
        })
        if (flowItem) flowItem.is_select = !flowItem.is_select
      }
    },
    goEdit() {
      console.log(1)
      this.isEditStatus = true
    },
    quitEdit() {
      this.isEditStatus = false
      this.flowList.forEach((item) => {
        item.is_select = false
      })
    },
    async getDomTop(whichIn, select) {
      return new Promise((resolve) => {
        uni
          .createSelectorQuery()
          .in(whichIn)
          .select(select)
          .boundingClientRect(function (rect) {
            if (rect) {
              resolve(rect.top)
            } else {
              resolve(null)
            }
          })
          .exec()
      })
    },
    SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL() {
      return SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL
    },
    itemClickDetail({ product_id, activity_id, biz_tag_arr = [] }) {
      trackEvent(
        'SpecialSubjectPage',
        'Click',
        'GoodsDetail',
        JSON.stringify({
          product_id,
          activity_id,
          dimension_id: (biz_tag_arr ?? []).map((it) => it.dimension_id).join(',')
        })
      )
    },
    goodsExposure({ item, index }) {
      trackEvent(
        'SpecialSubjectPage',
        'View',
        'GoodsExposure',
        JSON.stringify({
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
          topictitle: this.banner.name,
          index
        })
      )
    },
    async getBannerInfo(banner_id) {
      this.loadingBanner = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBannerInfo({ id: banner_id })
        uni.setNavigationBarTitle({
          title: data.name
        })
        this.banner = data
        this.shareData = {
          title: `${this.banner.name}-蝉选，达人选品服务平台！`,
          //imageUrl: require('@cdn?0503ff73fd92'),
          imageUrl: this.banner.mini_share_img ?? '',
          path: `pages_xhs/column/index?banner_id=${this.banner.id}`
        }
        this.getProdList()
        reportWxEvent('column_view', {
          column_name: this.banner.name,
          column_id: banner_id - 0
        })
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.loadingBanner = false
      }
    },
    async getProdList() {
      this.loadStatus = 'loading'
      try {
        const page = {
          size: 6,
          banner_id: this.banner.id,
          sort_column: this.sort_column,
          order_by: this.order_by,
          page: this.pageInfo?.page
        }
        const {
          data: { data, errCode, errMsg }
        } = await goodsPageByBanner(page)
        if (data) {
          data?.list.forEach((item) => {
            item.is_select = false
            this.flowList.push(item)
          })
          if (data?.page_info) this.pageInfo = data?.page_info
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        if (this.pageInfo) {
          if (this.pageInfo?.page >= this.pageInfo?.total_page) {
            this.loadStatus = 'nomore'
          } else {
            this.loadStatus = 'loadmore'
          }
          this.pageInfo.page++
        }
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
      this.getProdList()
    },
    loadMore() {
      this.getProdList()
    },
    initPage() {
      this.flowList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
    },
    goBack() {
      uni.navigateBack()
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
