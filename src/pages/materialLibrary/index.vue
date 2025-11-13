<template>
  <div class="page">
    <div id="navbar" class="relative material-tabs-ui" style="z-index: 11000">
      <u-navbar title=" " placeholder style="position: relative; z-index: 11000">
        <div slot="left" class="flex-center">
          <img src="@cdn?60385402ff3e" class="w-102 h-36" alt="" />
        </div>
        <div slot="center">
          <u-tabs
            ref="uTabs"
            :list="tabList"
            :current="current"
            line-color="#FF5628"
            :height="45"
            :active-style="{ color: '#333333', fontWeight: 600, fontSize: '40rpx' }"
            :inactive-style="{ color: '#666666', fontsize: '32rpx' }"
            :line-width="16"
            :line-height="4"
            @change="change"
          ></u-tabs>
        </div>
      </u-navbar>
    </div>
    <original-material
      v-if="current === 0"
      ref="originalMaterialRef"
      :type-info="typeInfo"
      :navbar-height="navbarHeight"
    ></original-material>
    <template v-else>
      <!-- 搜索 -->
      <div :style="{ position: 'sticky', zIndex: 10076, top: customBar + 'px' }" class="bg-f">
        <div style="height: 30rpx" class="bg-f"></div>
        <div class="pl24 pr24">
          <u-search
            :show-action="false"
            :animation="false"
            :height="40"
            placeholder="输入商品链接/标题、达人昵称"
            :search-icon-size="14"
            bg-color="#F9F9F9"
            search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
            style="width: 100%"
            disabled
            @search="onQuery"
            @custom="onQuery"
            @click.native="onQuery"
          />
        </div>
        <div class="screen w100p bg-f pt32">
          <div class="tab">
            <div class="flex justify-content-space-between align-items-center c333 fs28">
              <div
                v-for="item in sortList"
                :key="item.id"
                class="flex-1 flex justify-content-center align-items-center"
                :class="{ 'tab-active': item.id === formData.sort }"
                @click="changeSort(item.id)"
              >
                {{ item.name }}
              </div>
            </div>
            <div class="tab-line bg-FF7 br4 mt18 relative" :style="{ left: calTabLineLeft + 'rpx' }"></div>
          </div>
          <div class="other-screen mt30 flex align-items-center">
            <div class="flex align-items-center w50p justify-content-center pl32">
              <div class="category-screen fs24 c333 ellipsis mr8" @click="onSelectCategory">
                {{ big_category || '带货类目' }}{{ first_category ? '/' + first_category : '' }}
              </div>
              <img v-show="!fold.category" src="@cdn?bd4b96a91309" alt="" style="width: 12rpx; height: 10rpx" />
              <img v-show="fold.category" src="@cdn?d5775a186efe" alt="" style="width: 12rpx; height: 10rpx" />
            </div>
            <div class="volumn-screen flex align-items-center w50p justify-content-center pr32">
              <div class="mr8 fs24 c333" @click="onSelectTime">{{ timeText }}</div>
              <img v-show="!fold.time" src="@cdn?bd4b96a91309" alt="" style="width: 12rpx; height: 10rpx" />
              <img v-show="fold.time" src="@cdn?d5775a186efe" alt="" style="width: 12rpx; height: 10rpx" />
            </div>
          </div>
        </div>
      </div>
      <!-- 筛选 -->
      <div
        class="relative flex flex-direction-column align-items-center overflow-x-hidden"
        style="background: #f5f5f5"
      >
        <!-- <div class="transition absolute" style="top: 0rpx"></div> -->
        <!-- <div style="height: 1rpx"></div> -->
        <template v-if="dataList.length === 0 && loadStatus === 'nomore'">
          <no-data-com />
        </template>
        <template v-else>
          <img
            src="@cdn?09468ea979e5"
            class="mt-16 -mb-4"
            style="width: 690rpx; height: 140rpx"
            @click="goKjWechat"
          />
          <goods-item v-for="(item, index) in dataList" :key="index" :item="item" />
        </template>
        <u-loadmore
          v-if="!(dataList.length === 0 && loadStatus === 'nomore')"
          :status="loadStatus"
          icon-color="#FF7752"
          @loadmore="loadMore"
        ></u-loadmore>
      </div>
    </template>
    <time-pick-popup
      ref="timePickPopup"
      :time-list="timeList"
      :time="formData.time"
      :top="customBar + 144 + 'px'"
      @changeTime="confirmChangeTime"
      @change="setFold"
    />
    <category-pick-popup
      ref="categoryPickPopup"
      :category-list="categoryList"
      :top="customBar + 144 + 'px'"
      @change="setFold"
      @changeCategory="changeCategory"
    />
    <task-finish-popup ref="taskFinishPopup" is-tab-bar />
  </div>
</template>

<script>
import { debounce, showToast } from '@/utils/tools'
import GoodsItem from '@/components/materialLibrary/goods-item.vue'
import { getVideoList } from '@/services/module/material'
import { clone, find, map, prop } from 'ramda'
import TimePickPopup from '@/components/materialLibrary/timePickPopup.vue'
import CategoryPickPopup from '@/components/materialLibrary/categoryPickPopup.vue'
import { cmmRoutes } from '@/routes'
import { reportWxEvent, trackEvent } from '@/common/event'
import OriginalMaterial from '@/components/materialLibrary/original-material.vue'
import Vue from 'vue'
import { gls, sls } from '@/utils/storage'
import lottery from '@/mixins/lottery'
import TaskFinishPopup from '@/components/lottery/task-finish-popup.vue'
import { mapGetters } from 'vuex'
import { getFiveCategoryList } from '@/services/module/column'

export default {
  name: 'Index',
  components: {
    TaskFinishPopup,
    OriginalMaterial,
    CategoryPickPopup,
    TimePickPopup,
    GoodsItem
  },
  mixins: [lottery],
  data() {
    return {
      current: 0,
      tabList: [
        {
          name: '原创素材'
        },
        {
          name: '创作灵感'
        }
      ],
      big_category: '',
      first_category: '',
      formData: {
        sort: 'product_volume',
        order_by: 'desc',
        time: '7d' // 24h ,3d ，7d 分别是24小时 3天 7天
      },
      pageInfo: {
        page: 1,
        size: 10
      },
      sortList: [
        {
          id: 'product_volume',
          name: '销量排行榜'
        },
        {
          id: 'digg_count',
          name: '点赞排行榜'
        },
        {
          id: 'comment_count',
          name: '评论排行榜'
        }
      ],
      timeList: [
        {
          id: '',
          name: '全部',
          desc: ''
        },
        {
          id: '24h',
          name: '近24小时',
          desc: '每日6时和16时更新，具备当前热点流量话题潜质'
        },
        {
          id: '7d',
          name: '近7天',
          desc: '每日6时和16时更新，具备短期热点流量话题风向'
        },
        {
          id: '30d',
          name: '近30天',
          desc: '每日6时和16时更新，具备持续流量话题且长期热点'
        }
      ],
      dataList: [],
      loadStatus: 'loading',
      fold: {
        time: false,
        category: false
      },
      categoryList: [],
      customBar: Vue.prototype.statusBar + 44,
      timer: null,
      navbarHeight: null,
      typeInfo: {}
    }
  },
  onShareAppMessage() {
    let imageUrl = ''
    if (this.current === 0) {
      imageUrl = require(this.$refs.originalMaterialRef.getSelectBoxRef === 0
        ? '@cdn?dd7661d73ef1'
        : '@cdn?0a8d063f63bc')
    } else {
      imageUrl = require('@cdn?262bbb499071')
    }
    const title = this.current === 0 ? '一键下载高清素材片段，轻松爆单上热门' : '选品上蝉选，选爆品快人一步！'
    return {
      title,
      path: `pages/materialLibrary/index?currentTab=${this.current}&user_id=${gls('info')?.id ?? ''}&isFlag=${
        gls('isFlag') ? 1 : 0
      }`,
      imageUrl
    }
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  async onLoad(options) {
    console.log('----', options)
    if (options.currentTab) {
      this.current = Number(options.currentTab)
    }
    this.typeInfo = options
    await this.$nextTick()
    const { jumpType, category, type, sort } = options
    if (this.current === 0) {
      const tempList = this.$refs.originalMaterialRef.$refs.selectBoxRef.list
      const tempCategoryList = this.$refs.originalMaterialRef.$refs.selectBoxRef.categoryList
      if (jumpType && jumpType == 'reLaunch') {
        this.$refs.originalMaterialRef.confirmParams({
          material_type: type ? tempList[Number(type)].material_type : tempList[0].material_type,
          category: sort ? tempCategoryList[Number(sort)].category : ''
        })
      } else {
        this.$refs.originalMaterialRef.getDataList()
      }
    }

    // pushNumber 埋点
    if (options.pushNumber) {
      trackEvent('MaterialOriginal', 'View', options.pushNumber)
    }
    uni.$on('checkClipboardData', this.onCheckClipboardData)
    this.getType()
    this.getList()
    if (!gls('showMaterialTabbarText')) {
      sls('showMaterialTabbarText', true)
    }
    this.getNavbarHeight()
  },
  onUnload() {
    uni.$off('checkClipboardData', this.onCheckClipboardData)
  },
  onPullDownRefresh() {
    if (this.current === 0) {
      this.$refs.originalMaterialRef?.onResetPage()
    } else {
      this.big_category = ''
      this.first_category = ''
      this.formData = {
        sort: 'product_volume',
        order_by: 'desc',
        time: '7d' // 24h ,3d ，7d 分别是24小时 3天 7天
      }
      this.dataList = []
      this.pageInfo.page = 1
      this.$refs.categoryPickPopup.reset()
      this.getList()
    }
    uni.stopPullDownRefresh()
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    calTabLineLeft() {
      const key = this.formData.sort
      switch (key) {
        case 'product_volume':
          return 90
        case 'digg_count':
          return 346
        case 'comment_count':
          return 596
        default:
          return 90
      }
    },
    timeText() {
      return prop('name')(find((item) => item.id === this.formData.time)(this.timeList))
    }
  },
  onReachBottom() {
    this.loadMore()
  },
  async onShow() {
    uni.showTabBar()
    let pages = getCurrentPages()
    let prePage = pages[pages.length - 1]
    if (prePage?.data?.backSuccessInfo) {
      this.$refs.originalMaterialRef?.onResetPage()
      prePage.data.backSuccessInfo = false
    }
    if (this.current === 0) {
      trackEvent('MaterialOriginal', 'View')
    } else {
      trackEvent('MaterialCreativeInspiration', 'View')
    }
  },
  onTabItemTap() {
    trackEvent('BottomNavigation', 'Click', 'Material')
    reportWxEvent('bottomnavigation_click_material')
  },
  methods: {
    getNavbarHeight() {
      let element = '#navbar'
      let query = uni.createSelectorQuery().in(this)
      query.select(element).boundingClientRect()
      query.exec((res) => {
        res && res[0] && (this.navbarHeight = res[0].height + 'px')
      })
    },
    onPageScroll(e) {
      if (this.current === 0) {
        this.$refs.originalMaterialRef.pageScroll(e)
      }
    },
    change({ index }) {
      this.current = index
      if (index === 0) {
        this.$nextTick(() => {
          this.$refs.originalMaterialRef.onResetPage()
        })
      }
      this.$refs.categoryPickPopup.onClose()
      this.$refs.taskFinishPopup.onClose()
      this.$refs.timePickPopup.onClose()
      if (index === 0) {
        trackEvent('MaterialOriginal', 'View')
        trackEvent('MaterialOriginal', 'Click', 'MaterialOriginal')
        reportWxEvent('materialoriginal_click_materialoiginal')
      } else {
        trackEvent('MaterialCreativeInspiration', 'View')
        trackEvent('MaterialCreativeInspiration', 'Click', 'CreativeInspiration')
        reportWxEvent('materialcreativeinspiration_click_creativeinspiration')
      }
    },
    onCheckClipboardData(data) {
      const pages = getCurrentPages()
      if (this.$mp.page.route !== pages[pages.length - 1].route) {
        return
      }
      uni.showModal({
        title: '是否要搜索以下内容',
        content: data,
        confirmColor: '#ff7752',
        success: (show) => {
          if (show.confirm) {
            this.$nextTick(() => {
              cmmRoutes.nav2_query(1, data)
            })
          }
        },
        complete: () => {
          uni.hideToast()
        }
      })
    },
    changeCategory(e) {
      console.log('changeCategory', e)
      this.formData.category_id = e?.c2 ? e.c2.id : e.c1.id
      this.big_category = e.c1.cat_name
      this.first_category = e?.c2?.cat_name ?? ''
      this.dataList = []
      this.pageInfo.page = 1
      this.getList()
    },
    async getType() {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
          deep: 1
        })
        this.categoryList = data
        this.categoryList.unshift({ id: '', cat_name: '全部', sub_categories: [] })
      } catch (e) {
        console.log(e)
      }
    },
    getCategoryList() {
      const commonCategory = {
        id: '',
        cat_name: '全部',
        sub_categories: []
      }
      const categoryList = this.categoryList
      map((x) => x.sub_categories.unshift(commonCategory))(categoryList)
      this.categoryList = categoryList
    },
    setFold(t, f) {
      this.fold[t] = f
    },
    onSelectTime() {
      const f = this.$refs.timePickPopup.show
      if (!f) {
        this.$refs.timePickPopup.onOpen()
        this.$refs.categoryPickPopup.onClose()
      } else {
        this.$refs.timePickPopup.onClose()
      }
    },
    onSelectCategory() {
      const f = this.$refs.categoryPickPopup.show
      if (!f) {
        this.$refs.categoryPickPopup.onOpen()
        this.$refs.timePickPopup.onClose()
      } else {
        this.$refs.categoryPickPopup.onClose()
      }
    },
    confirmChangeTime(id) {
      this.formData.time = id
      this.dataList = []
      this.pageInfo.page = 1
      this.getList()
      this.$refs.timePickPopup.onClose()
    },
    onQuery() {
      cmmRoutes.nav2_query(2)
    },
    changeSort(k) {
      if (this.formData.sort === k) return
      this.formData.sort = k
      this.dataList = []
      this.pageInfo.page = 1
      this.getList()
    },
    async getList() {
      const beforeTag = JSON.stringify(clone({ ...this.formData, ...this.pageInfo }))
      try {
        this.loadStatus = 'loading'
        const {
          data: {
            data: { list, page_info }
          }
        } = await getVideoList({ ...this.formData, ...this.pageInfo })
        const afterTag = JSON.stringify(clone({ ...this.formData, ...this.pageInfo }))
        if (beforeTag === afterTag) {
          this.dataList = [...this.dataList, ...(list ?? [])]
        }
        if (this.pageInfo.page >= page_info.totalPage) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      } catch (e) {
        showToast('网络错误')
        throw e
      }
    },
    loadMore() {
      if (this.current === 0) {
        this.$nextTick(() => {
          this.$refs.originalMaterialRef?.loadMore()
        })
      } else {
        this.loadStatus = 'loading'
        return debounce(() => {
          this.pageInfo.page++
          this.getList()
        }, 1000)()
      }
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    }
  }
}
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background: #f5f5f5;

  .screen {
    height: 150rpx;

    .tab {
      .tab-active {
        font-size: 32rpx;
        font-weight: 500;
      }

      .tab-line {
        width: 60rpx;
        height: 8rpx;
      }
    }

    .other-screen {
      .category-screen {
        //max-width: 132rpx;
        height: 32rpx;
      }

      .line {
        width: 2rpx;
        height: 30rpx;
        background: #d1d1d1;
        border-radius: 1rpx;
      }
    }
  }

  .transition {
    z-index: 1;
    width: 750rpx;
    height: 60rpx;
    background: linear-gradient(180deg, #fff 0%, #f5f5f5 100%);
  }
}

.page ::v-deep .u-navbar--fixed {
  z-index: 10076 !important;
}
</style>
