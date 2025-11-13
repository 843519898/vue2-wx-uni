<template>
  <div class="page-background-F5F5F5 pt24 pb24">
    <div class="ml24 mr24">
      <img src="@cdn?c14b33e3d137" style="width: 100%; height: 204rpx; border-radius: 16rpx" />
    </div>
    <item-list
      ref="itemListRef"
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
      @onSelectCategory="onSelectCategory"
      @onShare="onShare"
    ></item-list>
    <back-app></back-app>
  </div>
</template>

<script>
import { getAd } from '@/services/module/advertisement'
import { getBannerInfo, goodsPageByBanner } from '@/services/module/column'
import ItemList from './components/item-list'
import { getJudgeSample } from '@/services/module/product'
import { reportWxEvent } from '@/common/event'
import { SOURCE_POSITION_GOODS_SUBJECT_TO_DETAIL } from '@/utils/source-point/const'
import { FROM_INDEX_COLUMN } from '@/utils/const/from-index'
import { trackEvent } from '@/common/event'
import { getDetailInfo } from '@/services/module/column'
import { mapGetters } from 'vuex'
import {
  generatePoster,
  formatPenny,
  getNumberShow,
  getNumberFloorShow,
  solveCdnImgUrlResize
} from '@/utils/tools'
export default {
  components: { ItemList },
  data() {
    return {
      banner: {
        mini_img: ''
      },
      tabHeight: '0rpx',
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
      shareGoodsInfo: {},
      selectCategory: {},
      product_id: ''
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice'])
  },
  onLoad(option) {
    if (option.banner_id === '1') {
      this.isFirstBanner = 1
    }
    this.product_id = option?.product_id ?? ''
    this.judgeSample()
    this.getBannerInfo(option.banner_id)
    if (option?.from_index && JSON.parse(option?.from_index)) {
      this.from_index = option.from_index
    }
  },
  onShow() {
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.backSuccessInfo) {
      this.judgeSample()
      prePage.data.backSuccessInfo = false
    }
  },
  onShareAppMessage(res) {
    if (res.from === 'button') {
      const money = do {
        if ((this?.shareGoodsInfo?.jx_status ?? 2) === 2) {
          formatPenny(this.shareGoodsInfo.activity_cos_fee)
        } else {
          formatPenny(this.shareGoodsInfo.cos_fee)
        }
      }
      return {
        title: `免费领样｜${this.shareGoodsInfo.title}-蝉选`,
        path: `pagesA/column/sample?banner_id=149&from_index=1197&product_id=${this.shareGoodsInfo?.product_id}`,
        imageUrl: this.shareGoodsInfo?.cover,
        promise: new Promise(async (resolve, reject) => {
          uni.showLoading({ title: '加载中' })
          console.log(this.shareGoodsInfo, 'shareGoodsInfo')
          // const {
          //   data: { errCode }
          // } = await this.promise
          const imgUrl = await this.getShareImg()
          uni.hideLoading()
          resolve({
            title: `免费领样｜${this.shareGoodsInfo.title}-蝉选`,
            path: `pagesA/column/sample?banner_id=149&from_index=1197&product_id=${this.shareGoodsInfo?.product_id}`,
            imageUrl: imgUrl ? solveCdnImgUrlResize(500, imgUrl) : null
          })
          // if (errCode === 0) {
          //   resolve({
          //     title: `赚${money}元｜${this.shareGoodsInfo.title}-蝉选`,
          //     path: `pagesA/column/sample?banner_id=149&from_index=1197`,
          //     imageUrl: imgUrl ? solveCdnImgUrlResize(500, imgUrl) : null
          //   })
          // } else {
          //   reject()
          // }
        })
      }
    }
    return {
      ...this.shareData
    }
  },
  onReachBottom() {
    if (!this.pageInfo || this.loadStatus === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getProdList()
  },
  onPageScroll() {
    this.$refs.itemListRef.onItemScroll()
  },
  methods: {
    async judgeSample() {
      if (!this.product_id) return
      await this.getDetailInfo()
    },
    async getDetailInfo() {
      try {
        const { product_id } = this
        const {
          data: { data, errCode, errMsg }
        } = await getDetailInfo({ product_id })
        await this.$refs.itemListRef?.takeSample(data)
      } catch (e) {
        console.log(e)
      }
    },
    onShare(item) {
      this.shareGoodsInfo = item
    },
    async getShareImg() {
      try {
        const { activity_price, cover, price, day30_volume, day30_volume_value } = this.shareGoodsInfo
        const pri = (this?.shareGoodsInfo?.jx_status ?? 2) === 2 ? activity_price : price
        const {
          data: { data, errCode }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html?t=${new Date().getTime()}#/sampleShareCard?price=${
            isShowSensitivePrice ? formatPenny(pri) : '??.?'
          }&sale=${
            isWhiteUser ? getNumberShow(day30_volume) : day30_volume_value
          }&day30_author_count=${getNumberShow(this.shareGoodsInfo?.day30_author_count)}&imageUrl=${cover}`,
          viewport: {
            width: 500,
            height: 400,
            deviceScaleFactor: 2
          }
        })
        if (errCode === 0) {
          return data?.fullPath
        } else {
          return null
        }
      } catch (e) {
        console.log(e)
        return null
      }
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
    async getAdList() {
      const {
        data: { data, errCode, errMsg }
      } = await getAd()
    },
    async getBannerInfo(banner_id) {
      this.loadingBanner = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBannerInfo({ banner_id })
        uni.setNavigationBarTitle({
          title: data.name
        })
        this.banner = data
        this.shareData = {
          title: `${this.banner.name}-蝉选，达人选品服务平台！`,
          //imageUrl: require('@cdn?0503ff73fd92'),
          imageUrl: this.banner.mini_share_img ?? '',
          path: `pagesA/column/sample?banner_id=149&from_index=119`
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
    onSelectCategory(query) {
      this.selectCategory = query
      this.initPage()
      this.getProdList()
    },
    async getProdList() {
      this.loadStatus = 'loading'
      try {
        const page = {
          size: 6,
          banner_id: this.banner.id,
          sort_column: this.sort_column,
          order_by: this.order_by,
          page: this.pageInfo.page,
          ...this.selectCategory
        }
        const {
          data: { data, errCode, errMsg }
        } = await goodsPageByBanner(page)
        data?.list.forEach((item) => {
          this.flowList.push(item)
        })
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
