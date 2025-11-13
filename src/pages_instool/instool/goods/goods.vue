<template>
  <div class="page-index ui-navbar-z-index pb24">
    <!-- 顶部导航栏-->
    <u-navbar :left-icon-size="0" :border-bottom="false" :background="{ backgroundColor: '#FFF' }" placeholder>
      <div slot="left">
        <div class="flex items-center" @click="turnGoodsWay">
          <img src="@cdn?30c5fa1047b5" class="w-32 h-32" />
          <div class="c333 font-500 fs24 ml-8">{{ queryInfo.is_recommend === 0 ? '选品方法论' : '选品库' }}</div>
        </div>
      </div>
      <div
        slot="center"
        class="w100p h100p c333 fs34 font-weight-500 nowrap flex align-items-center justify-content-center"
      >
        商品
      </div>
    </u-navbar>
    <!-- 顶部选项卡-->
    <div
      id="content-wrap"
      class="relative pl10 bg-f goods-bar-tab"
      style="position: sticky; z-index: 10090"
      :style="{ top: customBar }"
    >
      <!-- 搜索 -->
      <div class="flex items-center h-80 px-24" @click="onQuery">
        <div class="bg-#F9F9F9 rounded-full self-stretch flex-1 flex items-center p-20">
          <img src="@cdn?bb625b845774" class="w-30 h-30" />
          <div class="ml-10 text-28 text-#606266">请输入商品关键字/标题/链接</div>
        </div>
        <div class="ml-20 text-28 text-#303133">搜索</div>
      </div>
      <div class="pr80">
        <u-tabs
          key-name="cat_name"
          :duration="200"
          :list="tabList"
          scrollable
          :current="current"
          bg-color="#fff"
          line-color="#ff5628"
          active-color="#333333"
          inactive-color="#333333"
          :height="45"
          @change="change"
        ></u-tabs>
      </div>
      <img
        :src="require('@cdn?1a6737b6bafe')"
        style="position: absolute; top: 134rpx; right: 24rpx; width: 36rpx; height: 36rpx"
        @click="onNavCategory"
      />
      <div class="flex align-items-center justify-content-space-between" style="height: 80rpx">
        <div style="width: 374rpx" class="flex justify-content-center align-items-center" @click="openSortPopup">
          <div class="c666 fs24">
            <text class="c333">{{ sortName }}</text>
            <image
              :src="require('@cdn?dafb18bc34f1')"
              class="ml2"
              style="width: 20rpx; height: 20rpx; transition: 1s ease"
              :style="{ transform: fold.synthesis ? 'rotate(180deg)' : '' }"
            />
          </div>
        </div>
        <div class="line"></div>
        <div style="width: 374rpx" class="flex justify-content-center align-items-center" @click="openScreenPopup">
          <div class="c666 fs24">
            <text :class="isSelectedChanged ? 'cff7752' : 'c333'">全部筛选</text>
            <image
              :src="require('@cdn?dafb18bc34f1')"
              class="ml2"
              style="width: 20rpx; height: 20rpx; transition: 1s ease"
              :style="{ transform: fold.all ? 'rotate(180deg)' : '' }"
            />
          </div>
        </div>
      </div>
    </div>
    <div v-if="!shopList.length && loadStatus === 'nomore'">
      <no-data-com />
    </div>
    <div v-else class="ml24 mr24">
      <template v-for="(item, idx) of shopList">
        <div :key="item.product_id" class="mt24">
          <instool-goods-item
            :key="item.product_id"
            :ref="'instoolGoodsItem' + item.product_id"
            :shop-item="item"
            :from_index="share_from_index"
            :issuing_position="issuing_position"
            @onShare="onShare"
            @changePallet="(param) => changePallet(param, idx)"
            @addPallet="addPallet"
          />
        </div>
      </template>
      <u-loadmore :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
    </div>
    <cx-five-category ref="cxFiveCategoryRef" @ok="onSelectSearch"></cx-five-category>
    <instool-goods-screen-popup
      ref="instoolGoodsScreenPopup"
      :height="tabHeight"
      @confirm="screenChange"
      @change="setFold"
    />
    <instool-goods-sort-popup
      ref="instoolGoodsSortPopup"
      :sort-list="sortList"
      :height="tabHeight"
      @confirm="screenChange"
      @change="setFold"
    />
    <instool-goods-share-popup ref="instoolGoodsSharePopup" />
    <add-goods-pallet-popup ref="addGoodsPalletPopup" @confirmAdd="confirmAdd" />
    <back-app></back-app>
    <cart></cart>
  </div>
</template>

<script>
import Vue from 'vue'
import { clone, find, findIndex, hasPath, indexOf, pluck, prop, propEq, tail } from 'ramda'
import { getRect, lastPageRoute } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { getInstoolProductList, getInstoolType } from '@/services/module/instool/goods'
import InstoolGoodsScreenPopup from '@/pages_instool/components/goods/instool-goods-screen-popup'
import InstoolGoodsItem from '@/pages_instool/components/goods/instool-goods-item'
import InstoolGoodsSortPopup from '@/pages_instool/components/goods/instool-goods-sort-popup'
import InstoolGoodsSharePopup from '@/pages_instool/components/goods/instool-goods-share-popup'
import Cart from '@/pages_instool/components/goods/instool-goods-cart'
import { FROMINDEX_INSTOOL, FROMINDEX_MINIPROGRAM_INSTOOL_GOOD_LIST } from '@/utils/const/from-index'
import { SOURCE_MINIPROGRAM_INSTOOL_GOOD } from '@/utils/const/add-source'
import { it } from 'partial-application.macro'
import AddGoodsPalletPopup from '@/pages_instool/components/goods/add-goods-pallet-popup.vue'
import { mapMutations } from 'vuex'
import { getFiveCategoryList } from '../../../services/module/column'
import CxFiveCategory from '@/pages_instool/components/goods/cx-fiveCategory'
import { trackEvent } from '@/common/event'

const judgeEnv = require('../../../../get-version-env')
export default {
  components: {
    CxFiveCategory,
    AddGoodsPalletPopup,
    InstoolGoodsSharePopup,
    InstoolGoodsSortPopup,
    InstoolGoodsItem,
    InstoolGoodsScreenPopup,
    Cart
  },
  data() {
    return {
      share_from_index: FROMINDEX_MINIPROGRAM_INSTOOL_GOOD_LIST,
      issuing_position: SOURCE_MINIPROGRAM_INSTOOL_GOOD,
      fold: {
        synthesis: false,
        all: false
      },
      keywords: '',
      customBar: Vue.prototype.statusBar + 44 + 'px',
      tabHeight: '',
      tabList: [],
      current: 0,
      //滑块的高度(单位px)
      // swiperHeight: 0,
      //当前索引
      currentIndex: 0,
      pageInfo: {
        page: 1,
        size: 5,
        total_count: 0,
        total_page: 2
      },
      loadStatus: 'loading',
      minHeight: '0rpx',
      queryInfo: {
        env_version: judgeEnv(),
        from_index: FROMINDEX_INSTOOL,
        path: 'pagesA/goods/detail',
        sort_column: 'base_score', //初始值综合
        order_by: 'desc',
        search_str: '',
        category: '',
        second_category: '',
        day_type: 3,
        min_activity_price: 0,
        max_activity_price: 100,
        min_cos_ratio: 0,
        max_cos_ratio: 100,
        min_service_ratio: 0,
        max_service_ratio: 100,
        is_free_sample: 0,
        is_recommend: 0,
        issuing_position: SOURCE_MINIPROGRAM_INSTOOL_GOOD
      },
      selectCategory: [],
      shopList: [],
      sortList: [
        {
          name: '综合排序',
          sort_column: 'base_score',
          order_by: 'desc'
        },
        {
          name: '到手价降序',
          sort_column: 'activity_price',
          order_by: 'desc'
        },
        {
          name: '到手价升序',
          sort_column: 'activity_price',
          order_by: 'asc'
        },
        {
          name: '佣金率降序',
          sort_column: 'cos_ratio',
          order_by: 'desc'
        },
        {
          name: '7日销量降序',
          sort_column: '7order_count',
          order_by: 'desc'
        },
        {
          name: '30日销量降序',
          sort_column: 'order_count',
          order_by: 'desc'
        },
        {
          name: '30日带货达人降序',
          sort_column: 'author_count',
          order_by: 'desc'
        }
      ]
    }
  },
  computed: {
    sortName() {
      return (
        this.sortList
        |> find((i) => i.sort_column === this.queryInfo.sort_column && i.order_by === this.queryInfo.order_by)
        |> prop('name')
      )
    },
    isSelectedChanged() {
      return !(
        this.queryInfo.min_activity_price === 0 &&
        this.queryInfo.max_activity_price === 100 &&
        this.queryInfo.min_cos_ratio === 0 &&
        this.queryInfo.max_cos_ratio === 100 &&
        this.queryInfo.min_service_ratio === 0 &&
        this.queryInfo.max_service_ratio === 100 &&
        this.queryInfo.is_free_sample === 0
      )
    }
  },
  mounted(option) {
    //监听从二级分类页面传来的消息
    uni.$on('handleQueryBySubCategory', (p) => {
      console.log('监听从二级分类页面传来的消息，参数：', p)
      const index = findIndex(propEq('cat_name', p.c1.id))(this.tabList)
      this.queryInfo.second_category = p.c2.id
      this.change({ index }, true)
    })
    this.getType()
    this.getGoods()
  },
  beforeDestroy() {
    uni.$off('handleQueryBySubCategory')
  },
  methods: {
    ...mapMutations('pallet', ['ADD_PALLET_COUNT']),
    turnGoodsWay() {
      this.queryInfo.is_recommend = this.queryInfo.is_recommend === 0 ? 1 : 0
      this.initPage()
      this.getGoods()
    },
    addPallet(product_id, item) {
      this.$refs.addGoodsPalletPopup.onOpen(product_id)
    },
    confirmAdd(product_id, pallet_id) {
      console.log('confirmAdd', `instoolGoodsItem${product_id}`)
      const ref = `instoolGoodsItem${product_id}`
      this.$refs[ref][0].confirmAddPallet(pallet_id)
      this.$refs.addGoodsPalletPopup.onClose()
    },
    onShowFunction() {
      let pages = getCurrentPages() // 获取页面栈
      let prePage = pages[pages.length - 1] //上一页面
      if (prePage?.data?.needRefresh) {
        this.refresh()
        prePage.data.needRefresh = false
      }
    },
    screenChange(qs) {
      this.queryInfo = {
        ...this.queryInfo,
        ...qs
      }
      this.initPage()
      this.getGoods()
    },
    openScreenPopup() {
      const f = this.$refs.instoolGoodsScreenPopup.show
      f && this.$refs.instoolGoodsScreenPopup.close()
      !f && this.$refs.instoolGoodsScreenPopup.open(clone(this.queryInfo))
      !f && this.$refs.instoolGoodsSortPopup.close()
    },
    openSortPopup() {
      const f = this.$refs.instoolGoodsSortPopup.show
      f && this.$refs.instoolGoodsSortPopup.close()
      !f && this.$refs.instoolGoodsSortPopup.open(clone(this.queryInfo))
      !f && this.$refs.instoolGoodsScreenPopup.close()
    },
    setFold(t, f) {
      this.fold[t] = f
      this.$emit('isPullDown', !f)
    },
    async getGoods() {
      try {
        this.loadStatus = 'loading'
        const categoryFatherId = this.selectCategory[0]?.categoryFatherId || []
        const query = clone({
          ...this.pageInfo,
          ...this.queryInfo,
          sort_column: this.queryInfo.sort_column === '7order_count' ? 'order_count' : this.queryInfo.sort_column,
          day_type: this.queryInfo.sort_column === '7order_count' ? 2 : this.queryInfo.day_type,
          cmm_cid: categoryFatherId[0] ?? this.selectCategory[0]?.id ?? 0,
          cmm_cid_snd: categoryFatherId.length < 1 ? 0 : categoryFatherId[1] ?? this.selectCategory[0]?.id,
          cmm_cid_third: categoryFatherId.length < 2 ? 0 : categoryFatherId[2] ?? this.selectCategory[0]?.id,
          cmm_cid_fourth: categoryFatherId.length < 3 ? 0 : categoryFatherId[3] ?? this.selectCategory[0]?.id,
          cmm_cid_fifth: categoryFatherId.length === 4 ? this.selectCategory[0]?.id : 0
        })
        const {
          data: { data, code }
        } = await getInstoolProductList(query)
        if (code !== 0) {
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          })
          return
        }
        this.shopList = [...this.shopList, ...data?.list]
        this.pageInfo = data?.page_info
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      } catch (e) {
        console.log(e)
      }
    },
    refresh() {
      console.log('refresh')
      if (!this.fold.synthesis && !this.fold.all) {
        this.initPage()
        this.getGoods()
      }
      uni.stopPullDownRefresh()
    },
    // 获取类目数据
    async getType() {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
          deep: 4,
          sort: 2
        })
        this.tabList = data || []
        this.tabList.unshift({ id: '', cat_name: '全部', sub_categories: [] })
        // this.tabList.map((it.name = it.cat_name))
        console.log('getType', this.tabList)
      } catch (e) {
        console.log(e)
      } finally {
        setTimeout(() => {
          this.setSwiperHeight()
        }, 500)
      }
    },
    // swiper加载优化
    //点击条件搜索
    onClickType(item, sortIndex) {
      if (this.current === 0) {
        this.getRect('#item-list', this).then((res) => {
          if (res.top <= 92) {
            uni
              .createSelectorQuery()
              .select('#content-wrap')
              .boundingClientRect((data) => {
                uni
                  .createSelectorQuery()
                  .select('#banner-height')
                  .boundingClientRect((banner) => {
                    uni.pageScrollTo({
                      scrollTop: data.height + banner.height - 30 - (Vue.prototype.customBar - 44) * 2,
                      duration: 0
                    })
                  })
                  .exec()
              })
              .exec()
          }
          //this.minHeight = res.height + 'rpx'
          this.minHeight = '1100rpx'
          this.initPage()
          this.queryInfo.order_by = do {
            if (!item.need_sort) {
              ;('desc')
            } else {
              sortIndex ? 'desc' : 'asc'
            }
          }
          this.queryInfo.sort_column = item.sort_column
          this.getGoods()
        })
      } else {
        this.initPage()
        this.queryInfo.order_by = do {
          if (!item.need_sort) {
            ;('desc')
          } else {
            sortIndex ? 'desc' : 'asc'
          }
        }
        this.queryInfo.sort_column = item.sort_column
        this.getGoods()
      }
    },
    loadMore() {
      console.log('loadMore')
      if (this.pageInfo.page < this.pageInfo.total_page) {
        this.pageInfo.page++
        this.getGoods()
      }
    },
    initPage() {
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
      this.shopList = []
      this.pageInfo = {
        page: 1,
        size: 5,
        total_count: 0,
        total_page: 1
      }
    },
    //点击跳转三级类目页面
    onNavCategory() {
      this.$refs.cxFiveCategoryRef.onOpen(this.tabList |> tail(), this.selectCategory)
      // cmmRoutes.nav2_category(
      //   this.queryInfo.category,
      //   this.queryInfo.second_category,
      //   JSON.stringify(this.tabList)
      // )
    },
    //高度
    setSwiperHeight() {
      let element = '#content-wrap'
      let query = uni.createSelectorQuery().in(this)
      query.select(element).boundingClientRect()
      query.exec((res) => {
        if (res && res[0]) {
          console.log('res', res[0])
          this.tabHeight = res[0].top + res[0].height - 1 + 'px'
          // this.tabHeight = res[0].top + 158 + 'px'
        }
      })
    },
    // tabs通知swiper切换
    change({ index }, isFromCategory = false) {
      if (index == 0) {
        this.selectCategory = []
      } else {
        if (!isFromCategory) {
          this.selectCategory = [this.tabList[index]]
        }
      }
      this.minHeight = '0rpx'
      // 初始化排序参数
      this.queryInfo.sort_column = 'base_score'
      this.queryInfo.order_by = 'desc'
      this.current = index
      this.initPage()
      this.getGoods()
    },
    onTalent() {
      this.$refs.customerServicePopup.onOpen({
        title: '与蝉选合作，获取专属高佣',
        img: 'https://cdn-static.chanke.com/uploads/scrm/image20220507174208621302.png',
        desc: '扫码添加微信'
      })
    },
    onLogin() {
      cmmRoutes.nav2_login()
    },
    onQuery() {
      cmmRoutes.nav2_instool_query(this.keywords)
    },
    onJumpUrl(url) {
      console.log('url', url)
      if (url.includes('https')) {
        cmmRoutes.nav2_goods_commontMore({ url })
      } else {
        uni.navigateTo({
          url
        })
      }
    },
    goActivityPage() {
      cmmRoutes.nav2_goods()
    },
    onShare(item, link, chain) {
      console.log('onShare', item, 'link', link, 'chain', chain)
      this.$refs.instoolGoodsSharePopup.open(item, link, chain)
    },
    changePallet(param, idx) {
      this.shopList[idx].is_in_pallet = param
      this.$forceUpdate()
    },
    onSelectSearch(category) {
      this.selectCategory = clone(category)
      if (this.selectCategory.length === 0) {
        this.change({ index: 0 })
        return
      }
      const lth = category[0]?.categoryFatherId?.length || 0
      // this.change()
      const index =
        this.tabList |> pluck('id') |> indexOf(lth !== 0 ? category[0]?.categoryFatherId[0] : category[0]?.id)
      this.change({ index }, true)
    },
    hasPath,
    getRect
  }
}
</script>

<style lang="scss" scoped>
.page-index {
  min-height: 100vh;
  background: #f5f5f5;

  .bar {
    width: 340rpx;
    padding: 10rpx 0;
    font-size: 28rpx;
    color: #fff;
    background: rgb(255 255 255 / 30%);
    border-radius: 32rpx;
  }

  .bar-button {
    width: 150rpx;
    padding: 10rpx 0;
    font-size: 28rpx;
    color: #ff7752;
    background: #fff;
    border-radius: 32rpx;
  }

  .goods-bar-tab {
    //position: fixed;
    //z-index: 100;
  }

  .content {
    /* 定义变量 */
    /* stylelint-disable-next-line */
    --customBar: '12px';

    background: #f5f5f5;
    border-radius: 24rpx 24rpx 0 0;
  }

  .line {
    width: 2rpx;
    height: 30rpx;
    background: #ebebeb;
    border-radius: 1rpx;
  }
}
</style>
