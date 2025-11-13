<template>
  <div class="page-bg-f5">
    <div class="top-info pl-32 pr-32 bg-f pt-20">
      <TopUserInfo :details-info="detailsInfo" @videoFootage="videoFootage" />
      <div class="mt-32 flex align-items-center">
        <div class="flex-1 relative">
          <u-input
            ref="searchRef"
            v-model="formData.product"
            placeholder="输入商品id、名称或链接"
            :custom-style="searchInputStyle"
          >
          </u-input>
          <img src="@cdn?a2d3cc8c4e1f" class="w-36 h-36 absolute top-36 left-36 select-none" />
        </div>
        <div class="shrink-0 ml-16 c333 text-28" @click="toSearch">搜索</div>
      </div>
      <div class="mt-20">
        <FilterTop
          :valid-data-list="validDataList"
          :form-data="formData"
          @open="openFilterPop"
          @timeChange="timeChange"
        />
      </div>
      <div class="mt-48 flex align-items-center">
        <div class="text-[#ff5628] font-500 text-32 relative tabs-bottom pb-16">图片素材</div>
        <div class="ml-52 text-[#999999] font-400 text-32 pb-16" @click="videoFootage">视频素材</div>
      </div>
    </div>
    <div class="mt-24 pl-24 pr-24">
      <div v-if="total == 0 && !loading" class="flex justify-content-center pt-164">
        <img src="@cdn?9637f11eff40" class="w-154 h-186" />
      </div>
      <div v-for="item in imgProductList" :key="item.product_id" class="img-item-class relative">
        <img-item :item="item" @materialGo="materialGo" @toProductDtails="toProductDtails" />
      </div>
      <div class="c999 fs24 text-center pt-20 pb-200">{{ endShowFont }}</div>
    </div>
    <FilterPopup
      ref="filterPopupRef"
      :valid-data-list="validDataList"
      @timeChange="timeChange"
      @videoFootage="videoFootage"
    />
  </div>
</template>

<script>
import FilterTop from './components/filter-top.vue'
import ImgItem from './components/img-item.vue'
import TopUserInfo from './components/top-user-info.vue'
import FilterPopup from './components/filter-popup.vue'
import { imageSliceFindByProduct, getOneById } from '@/services/module/qiepian.js'
import { findDate } from '@/pagesB/services/material'
export default {
  components: { ImgItem, TopUserInfo, FilterTop, FilterPopup },
  data() {
    return {
      searchInputStyle: {
        borderRadius: '80rpx',
        height: '80rpx',
        background: '#f9f9f9',
        paddingLeft: '90rpx',
        border: 'none',
        fontSize: '28rpx'
      },
      formData: {
        kol_id: '',
        product: '',
        date: '',
        date_type: '4',
        page: 1,
        size: 10
      },
      total: 0,
      imgProductList: [],
      id: '',
      author_unique_id: '',
      loading: false,
      detailsInfo: {},
      validDataList: []
    }
  },
  computed: {
    endShowFont() {
      if (!this.loading && this.total == 0) return ''
      if (this.total >= this.imgProductList.length && this.loading) return '正在加载..'
      if (this.total == this.imgProductList.length) return '没有更多了'
      return ''
    }
  },
  onLoad(options) {
    this.formData.kol_id = options?.kol_id
    this.id = options?.id
    this.author_unique_id = options?.author_unique_id
    this.getLiveFootage()
    this.getInfo()
    this.getfindDate()
  },
  onReachBottom() {
    this.checkLoadMore()
  },
  methods: {
    toSearch() {
      this.getLiveFootage(true)
    },
    timeChange(formData) {
      this.formData = formData
      this.toSearch()
    },
    searchFocus() {
      this.$refs.searchRef.focus()
    },
    openFilterPop() {
      this.$refs.filterPopupRef.open(this.detailsInfo, this.formData)
    },
    async getfindDate() {
      const {
        data: { data, errCode }
      } = await findDate({ kol_id: this.formData.kol_id })
      this.validDataList = data
    },
    async getInfo() {
      const {
        data: { data, errCode }
      } = await getOneById({ id: this.id })
      if (!errCode) {
        this.detailsInfo = data
      }
    },
    async getLiveFootage(isFirst = false) {
      try {
        this.loading = true
        if (isFirst) {
          this.formData.page = 1
          this.imgProductList = []
        }
        const {
          data: { data, errCode }
        } = await imageSliceFindByProduct({ ...this.formData })
        if (!errCode) {
          const { count, list } = data
          this.total = count
          const endList = [...this.imgProductList, ...list]
          this.imgProductList = endList
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = false
      }
    },
    checkLoadMore() {
      if (this.loading) return false
      if (this.total <= this.imgProductList.length) return false
      this.formData.page++
      this.getLiveFootage()
    },
    videoFootage() {
      const pwd = this.detailsInfo?.extract_code ?? ''
      const url = `${this.detailsInfo?.download_url ?? ''}`
      const urlInstance = url.split('/')
      const surl = urlInstance[urlInstance.length - 1]
      const params = `/pages/netdisk_share/share?scene=${surl}#${pwd}#8#0`
      wx.navigateToMiniProgram({
        appId: 'wxdcd3d073e47d1742',
        path: params
      })
    },
    materialGo(item) {
      uni.navigateTo({
        url: `/pagesB/qiepian/material-detail/index?product_id=${item.product_id}&author_unique_id=${this.author_unique_id}&kol_id=${this.formData.kol_id}&day=${item.image_slice_date}`
      })
    },
    toProductDtails(item) {
      uni.navigateTo({
        url: `/pagesB/qiepian/goods-details/index?product_id=${item.product_id}&author_unique_id=${this.author_unique_id}&kol_id=${this.formData.kol_id}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.top-info {
  border-radius: 0 0 16rpx 16rpx;
}

.tabs-bottom {
  &::before {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 40rpx;
    height: 8rpx;
    background: #ff5628;
    border-radius: 10rpx;
    content: '';
    transform: translateX(-50%);
  }
}

.img-item-class {
  &:not(:first-child) {
    margin-top: 24rpx;
  }
}
</style>
