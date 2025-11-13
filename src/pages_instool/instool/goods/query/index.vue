<template>
  <view class="page-query">
    <!--搜索框-->
    <view
      style="position: sticky; top: 0; z-index: 10080; height: 110rpx"
      class="flex align-items-center pl24 pr24 bg-f"
    >
      <u-search
        :value="queryInfo.search_str"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
        search-icon-size="30rpx"
        :focus="showFocus"
        :show-action="true"
        action-text="搜索"
        :animation="true"
        height="80rpx"
        placeholder="搜索您想要的商品"
        style="width: 100%"
        @input="onInput"
        @search="search"
        @custom="search"
        @focus="focus"
      >
      </u-search>
    </view>
    <view>
      <!--搜索历史-->
      <view v-if="!showList" class="fs28 pl24 pr24">
        <view class="flex justify-content-space-between mt30">
          <text class="c333 font-weight-500">搜索历史</text>
          <text class="c999" @click="clearList">清除</text>
        </view>
        <view class="flex flex-flow-row-wrap mt24">
          <view
            v-for="(item, index) in historyList"
            :key="index"
            class="histroy-item line-clamp-1 flex-center c666 fs28 mr16 mb16"
            @click="onHistroy(item)"
            >{{ item.name }}</view
          >
        </view>
      </view>
      <template v-else>
        <div
          class="flex align-items-center justify-content-space-between bg-f relative"
          style="position: sticky; top: 100rpx; z-index: 10080; height: 80rpx"
        >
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
          <div
            style="width: 374rpx"
            class="flex justify-content-center align-items-center"
            @click="openScreenPopup"
          >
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
        <!--搜索结果列表内容-->
        <no-data-com v-if="flowList.length === 0 && loadStatus === 'nomore'" />
        <div v-else>
          <view class="pl24 pr24 pb24 mt24">
            <template v-for="(item, idx) of flowList">
              <div :key="idx">
                <instool-goods-item
                  :ref="'instoolGoodsItem' + item.product_id"
                  :key="item.id"
                  :shop-item="item"
                  :from_index="from_index"
                  :issuing_position="issuing_position"
                  @onShare="onShare"
                  @changePallet="(param) => changePallet(param, idx)"
                  @addPallet="addPallet"
                />
              </div>
            </template>
            <div style="height: 50rpx">
              <u-loadmore :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
            </div>
          </view>
        </div>
      </template>
    </view>
    <instool-goods-screen-popup
      ref="instoolGoodsScreenPopup"
      height="250rpx"
      @confirm="screenChange"
      @change="setFold"
    />
    <instool-goods-sort-popup
      ref="instoolGoodsSortPopup"
      :sort-list="sortList"
      height="222rpx"
      @confirm="screenChange"
      @change="setFold"
    />
    <instool-goods-share-popup ref="instoolGoodsSharePopup" />
    <add-goods-pallet-popup ref="addGoodsPalletPopup" @confirmAdd="confirmAdd" />
    <back-app></back-app>
  </view>
</template>

<script>
import { gls, rls, sls } from '@/utils/storage'
import { FROMINDEX_INSTOOL, FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY } from '@/utils/const/from-index'
import { getInstoolProductList } from '@/services/module/instool/goods'
import InstoolGoodsItem from '@/pages_instool/components/goods/instool-goods-item'
import InstoolGoodsSharePopup from '@/pages_instool/components/goods/instool-goods-share-popup'
import { SOURCE_MINIPROGRAM_INSTOOL_TALENT } from '@/utils/const/add-source'
import { mapState } from 'vuex'
import { clone, find, prop } from 'ramda'
import InstoolGoodsScreenPopup from '@/pages_instool/components/goods/instool-goods-screen-popup'
import InstoolGoodsSortPopup from '@/pages_instool/components/goods/instool-goods-sort-popup'
import { reportWxEvent } from '@/common/event'
import Vue from 'vue'
import AddGoodsPalletPopup from '@/pages_instool/components/goods/add-goods-pallet-popup.vue'
import timeout from '@/utils/timeout'

export default {
  name: 'Index',
  components: {
    AddGoodsPalletPopup,
    InstoolGoodsSharePopup,
    InstoolGoodsItem,
    InstoolGoodsScreenPopup,
    InstoolGoodsSortPopup
  },
  data() {
    return {
      FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
      from_index: FROMINDEX_INSTOOL,
      issuing_position: SOURCE_MINIPROGRAM_INSTOOL_TALENT,
      customBar: '109rpx',
      historyList: [],
      flowList: [],
      loadStatus: 'loadmore',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      showList: false,
      queryInfo: {
        sort_column: 'base_score', //初始值综合
        order_by: 'desc',
        search_str: '',
        category: '',
        second_category: '',
        day_type: 3,
        min_cos_ratio: 0,
        max_cos_ratio: 100,
        min_activity_price: 0,
        max_activity_price: 100,
        min_service_ratio: 0,
        max_service_ratio: 100,
        is_free_sample: 0
      },
      fold: {
        synthesis: false,
        all: false
      },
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
      ],
      showFocus: Vue.prototype.platform !== 'windows' && Vue.prototype.platform !== 'mac'
    }
  },
  onLoad(e) {
    this.historyList = this.gls('instoolHistoryList') ?? []
    // this.queryInfo.search_str = e.search_str ?? ''
    // this.search()
  },
  onShow() {
    reportWxEvent('search_page_view')
  },
  onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getGoods()
  },
  onShareAppMessage(res) {
    if (this.shareFlag === 'normal') {
      return this.normalShareFunction()
    } else if (this.shareFlag === 'shopShare') {
      return this.shopShareFunction(this.shopItem)
    }
  },
  computed: {
    ...mapState('share', ['shareFlag', 'shopShareFunction', 'normalShareFunction', 'shopItem']),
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
  methods: {
    onInput(val) {
      this.queryInfo.search_str = val
    },
    confirmAdd(product_id, pallet_id) {
      console.log('confirmAdd', `instoolGoodsItem${product_id}`)
      const ref = `instoolGoodsItem${product_id}`
      this.$refs[ref][0].confirmAddPallet(pallet_id)
      this.$refs.addGoodsPalletPopup.onClose()
    },
    addPallet(product_id) {
      this.$refs.addGoodsPalletPopup.onOpen(product_id)
    },
    onShare(item, link, chain) {
      this.$refs.instoolGoodsSharePopup.open(item, link, chain)
    },
    // 搜索事件
    search() {
      // reportWxEvent('search_click')
      // 初始化参数
      this.queryInfo.sort_column = 'base_score'
      this.queryInfo.order_by = 'desc'
      this.showList = true
      this.getGoods()
      if (!this.queryInfo.search_str) return
      this.setList()
    },
    // 存缓存list
    setList() {
      const p = this.historyList.some((item) => {
        return item.name === this.queryInfo.search_str
      })
      if (p) return
      this.historyList.unshift({ name: this.queryInfo.search_str })
      if (this.historyList.length > 10) {
        this.historyList.pop()
      }
      this.sls('instoolHistoryList', this.historyList)
    },
    // 清除历史
    clearList() {
      this.historyList = []
      this.sls('instoolHistoryList', this.historyList)
    },
    // 获取焦点
    focus() {
      this.initPage()
      this.showList = false
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    // 初始化
    initPage() {
      this.flowList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    },
    // 获取商品全部信息
    async getGoods() {
      this.loadStatus = 'loading'
      // PC端可能有bug，加个延时
      await timeout(1)
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getInstoolProductList({
          ...this.pageInfo,
          ...this.queryInfo,
          sort_column: this.queryInfo.sort_column === '7order_count' ? 'order_count' : this.queryInfo.sort_column,
          day_type: this.queryInfo.sort_column === '7order_count' ? 2 : this.queryInfo.day_type
        })
        console.log('res', data)
        data.list?.forEach((item) => {
          this.flowList.push(item)
        })
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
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
    // 加载更多
    loadMore() {
      this.getGoods()
    },
    // 点击分类事件回调
    onClickType(item, sortIndex) {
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
    },
    // 点击历史记录
    onHistroy({ name }) {
      this.queryInfo.search_str = name
      this.showList = true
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
    screenChange(qs) {
      this.queryInfo = {
        ...this.queryInfo,
        ...qs
      }
      this.initPage()
      this.getGoods()
    },
    setFold(t, f) {
      this.fold[t] = f
      this.$emit('isPullDown', !f)
    },
    changePallet(param, idx) {
      this.flowList[idx].is_in_pallet = param
      this.$forceUpdate()
    },
    sls,
    gls,
    rls
  }
}
</script>

<style lang="scss" scoped>
.page-query {
  min-height: 100vh;
  background: #f5f5f5;

  .histroy-item {
    max-width: 200rpx;
    padding: 0 24rpx;
    overflow: hidden;
    line-height: 60rpx;
    background: #ebebeb;
    border-radius: 30rpx;
  }
}
</style>
