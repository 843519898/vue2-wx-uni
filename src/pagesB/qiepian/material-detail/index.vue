<template>
  <div class="h-screen flex flex-direction-column bg-#F5F5F5">
    <div class="flex-1" style="height: 0">
      <scroll-view class="h100p" scroll-y @scrolltolower="reachBottom">
        <detail-video-player ref="detailVideoPlayer" :cover-image="coverImage" />
        <detail-info id="detail-info" />
        <image-list class="w-full" @openFilterPopup="openFilterPopup" />
      </scroll-view>
    </div>
    <div>
      <detail-bottom-view ref="detailBottomViewRef" @success="pageInitGet" />
    </div>
    <dou-showcase-popup ref="douShowcasePopup" title="选择抖音号" add_source="" />
    <filter-popup ref="filterPopupRef" :date-list="validDataList" @confirm="onConfirm" />
  </div>
</template>

<script>
import DetailVideoPlayer from '@/pagesB/qiepian/material-detail/components/detail-video-player.vue'
import DetailInfo from '@/pagesB/qiepian/material-detail/components/detail-info.vue'
import DetailBottomView from '@/pagesB/qiepian/material-detail/components/detail-bottom-view.vue'
import ImageList from '@/pagesB/qiepian/material-detail/components/image-list.vue'
import FilterPopup from './components/filter-popup.vue'
import { map } from 'ramda'
import { it } from 'partial-application.macro'
import { mapGetters } from 'vuex'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import { findByProductIdAndKolId, findDate } from '@/pagesB/services/material'
import { getProductDetail } from '@/services/module/instool/goods'
import { ON_MATERIAL_REACH_BOTTOM } from '@/pagesB/qiepian/material-detail/const'
import { showToast, throttle } from '@/utils/tools'
import { cmmRoutes } from '@/routes'

export default {
  name: 'Index',
  components: {
    DetailInfo,
    DetailVideoPlayer,
    DetailBottomView,
    DouShowcasePopup,
    ImageList,
    FilterPopup
  },
  provide: function () {
    return {
      checkList: () => this.checkList,
      isLoading: () => this.isLoading,
      getImageDataList: () => this.imageDataList,
      getSelectedImageIdList: () => this.selectedImageIdList,
      getValidDataList: () => this.validDataList,
      product_info: () => this.productInfo,
      getProductId: () => this.product_id,
      getKolId: () => this.kol_id,
      getMaxSelectLimit: () => this.maxSelectLimit,
      getLoadStatus: () => this.loadStatus,
      getUserDownloadLimit: () => this.userDownloadLimit,
      addUser: this.addUser,
      fetchData: this.fetchData,
      getFetchDataList: () => this.fetchDataList
    }
  },
  onLoad(option) {
    console.log(option)
    this.product_id = option.product_id ?? 'U4L18Bt2MaxwYRQYqR0aUrjcL9Guc2Az'
    this.author_unique_id = option.author_unique_id
    this.kol_id = option.kol_id ?? '6'
    this.selectDay = option.day ?? ''
    if (this.selectDay) {
      this.fetchDataList = [this.selectDay]
      this.dateType = 1
    }
    this.pageInitGet(false)
  },
  // onShareAppMessage() {
  //   return {
  //     title: `点击下载视频| `,
  //     path: `pages/exploreMaterial/detail/index?material_tg_id= `,
  //     imageUrl: require('@cdn?dd7661d73ef1')
  //   }
  // },
  data() {
    return {
      ON_MATERIAL_REACH_BOTTOM,
      checkList: [],
      imageDataList: [],
      coverImage: '',
      productInfo: {},
      fetchDataResult: null,
      kol_id: '',
      product_id: '',
      validDataList: [],
      page: 1,
      size: 10,
      dateType: 3,
      fetchDataList: [],
      loadStatus: 'loading',
      userDownloadLimit: 0,
      selectDay: ''
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    selectedImageIdList() {
      return this.checkList |> map(it.id)
    },
    maxSelectLimit() {
      const limit = this.userDownloadLimit - this.selectedImageIdList.length
      if (limit < 0) {
        return 0
      }
      return limit
    }
  },
  watch: {
    token(n) {
      // 页面重载
      const pages = getCurrentPages()
      // 声明一个pages使用getCurrentPages方法
      const curPage = pages[pages.length - 2]
      // 声明一个当前页面
      curPage.onLoad(curPage.options) // 传入参数
      curPage.onShow()
      curPage.onReady()
      // 执行刷新
    }
  },
  methods: {
    pageInitGet(bol = true) {
      this.fetchData(bol)
      this.getProductInfo()
      this.getFindDate()
    },
    resetPageDate() {
      this.page = 1
      this.size = 10
      this.coverImage = null
      this.fetchDataResult = null
      this.imageDataList.splice(0, this.imageDataList.length)
      this.checkList.splice(0, this.checkList.length)
    },
    async fetchData(
      reset = false,
      { dateType = this.dateType, dateList = this.fetchDataList, nextPage = false } = {}
    ) {
      uni.showLoading()
      this.loadStatus = 'loading'
      if (reset) {
        this.resetPageDate()
      }
      if (nextPage) {
        this.page++
      }
      this.dateType = dateType
      this.fetchDataList = dateList
      try {
        const {
          data: { errCode, data, errMsg }
        } = await findByProductIdAndKolId({
          product_id: this.product_id,
          kol_id: this.kol_id,
          page: this.page,
          size: this.size,
          date_type: this.dateType,
          date: this.fetchDataList.join(',')
        })
        if (errCode === 0) {
          this.fetchDataResult = data
          if (!this.coverImage) {
            if (!this.coverImage && data.list.length > 0) {
              this.coverImage = data.list[0].product_pic_url
            } else {
              this.coverImage = this.productInfo?.cover
            }
          }
          this.imageDataList.push(...data.list)
          this.userDownloadLimit = data.user_download_count
          if (this.imageDataList.length >= this.fetchDataResult.count) {
            this.loadStatus = 'nomore'
          } else {
            this.loadStatus = 'loadmore'
          }
        } else {
          showToast(errMsg)
        }
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    async getFindDate() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await findDate({
          product_id: this.product_id,
          kol_id: this.kol_id
        })
        if (errCode === 0) {
          this.validDataList = data
        } else {
          showToast(errMsg)
        }
      } catch (e) {
        console.log(e)
      }
    },
    async getProductInfo() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getProductDetail({
          product_id: this.product_id,
          author_unique_id: this.author_unique_id
        })
        if (errCode === 0) {
          this.productInfo = data
          if (!this.coverImage) {
            this.coverImage = data?.cover
          }
        } else {
          showToast(errMsg)
        }
      } catch (e) {
        console.log(e)
      }
    },
    reachBottom: throttle(function () {
      uni.$emit(ON_MATERIAL_REACH_BOTTOM)
    }, 200),
    addUser() {
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return false
      }
      this.$refs.douShowcasePopup.onOpen([this.productInfo])
    },
    openFilterPopup() {
      this.$refs.filterPopupRef.onOpen()
    },
    onConfirm(v) {
      this.fetchData(true, v)
    }
  }
}
</script>
