<template>
  <div class="page-hot">
    <mescroll-body
      sticky
      :up="{ use: false, toTop: { src: '' } }"
      :down="{
        auto: false,
        offset: 60
      }"
      opt-down-bg-color="linear-gradient(90deg, #ff7854 0%, #ff537c 100%)"
      @enterSecondFloor="enterSecondFloor"
      @down="onDownScroll"
      @init="mescrollInit"
    >
      <div
        style="
          position: sticky;
          top: 0;
          z-index: 10080;
          background: linear-gradient(94.64deg, #ff7854 0%, #ff537c 100%);
        "
        :style="{ zIndex: showSortPopup ? 0 : 10080 }"
      >
        <img src="@cdn?9db880eb29bb" class="absolute w-538 h-370 right-0 top-30" style="z-index: -1" />
        <div :style="{ height: customBar + 'px' }"></div>
        <div class="pl24 flex items-center">
          <u-transition :show="!showSwitchPlatform">
            <div class="flex items-center">
              <div class="w-64 h-64 br32 flex-center" style="background: rgb(255 255 255 / 20%)" @click="goBack">
                <img src="@cdn?4ddc4f73e81c" class="w-64 h-64" />
              </div>
              <u-line
                direction="column"
                color="#FFFFFF"
                :hairline="false"
                length="16"
                margin="0 0rpx 0 20rpx"
              ></u-line>
            </div>
          </u-transition>
          <u-transition :show="showSwitchPlatform">
            <div class="h-64"></div>
          </u-transition>

          <platform-switch
            ref="platformSwitchRef"
            :platform-pages="RANKING_PAGE_URL"
            location="榜单"
            bg-color="linear-gradient(94.64deg, #ff7854 0%, #ff537c 100%)"
            @onBeforeEnterSwitch="onBeforeEnterSwitch"
            @onBeforeLeaveSwitch="showSwitchPlatform = false"
            @closeSwitchPopup="mescroll.optDown.use = true"
          ></platform-switch>
        </div>
        <div
          :style="{
            marginTop: showSwitchPlatform ? '310rpx' : '0rpx',
            transition: `all ease-in-out 0.2s`
          }"
        >
          <div class="pt26 pl24">
            <div class="font-title fs50 cfff">蝉选·{{ list[current].desc }}</div>
            <div class="fs28 cfff font-weight-500 mt4">{{ list[current].key }}</div>
          </div>
          <div class="bg-f overflow-hidden mt-32" style="border-radius: 24rpx 24rpx 0 0">
            <u-tabs
              :list="list"
              :current="current"
              line-color="#FF5628"
              :line-width="14"
              :line-height="4"
              :item-style="{ height: '110rpx', fontSize: '28rpx', padding: '0 24rpx' }"
              :inactive-style="{ color: '#333333', fontWeight: 400 }"
              :active-style="{ fontWeight: 500, fontSize: '32rpx' }"
              @change="change"
            ></u-tabs>
            <div class="ui-dropdown nowrap">
              <div class="flex py-18 pl24 align-items-center justify-between">
                <div class="flex items-center">
                  <div class="flex-center bg-#F7F8FA rounded-88 px-24 py-9" @click="onClickItem(1)">
                    <div class="fs24 c333 mr8">{{ value1 }}</div>
                    <img v-if="!open1" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
                    <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                  </div>
                  <div class="flex-center ml-32 bg-#F7F8FA rounded-88 px-24 py-9" @click="onClickItem(2)">
                    <div class="fs24 c333 mr8">{{ value2 }}</div>
                    <img v-if="!open2" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
                    <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                  </div>
                </div>
                <div class="flex items-center justify-between mr-24">
                  <div class="w-2 h-20 bg-[#D9D9D9] mr-20"></div>
                  <div class="flex items-center">
                    <div v-if="!isEditStatus" class="flex items-center" @click="goEdit">
                      <img class="w-28 h-28" src="@cdn?e38ac209a370" alt="" />
                      <div class="ml-8 text-24 c-#4E5969">批量</div>
                    </div>
                    <div v-else class="text-24 c-primary" @click="quitEdit">退出批量</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!--列表页-->
      <no-data-com
        v-if="rankList.length === 0 && status === 'nomore'"
        :margin-top="150"
        text="暂无数据"
        mode="list"
        background-color="#F5F5F5"
      ></no-data-com>
      <div
        v-else
        class="px-24 item-list w-full bg-#f5f5f5 pt-20"
        style="z-index: -1; box-sizing: border-box"
        :class="{ 'pb-24': !is_limit_user_tips }"
      >
        <hot-cake-item
          v-for="(item, index) in rankList"
          :ref="`hotCakeItem-${index}`"
          :key="index"
          :item="item"
          :index="index"
          :item-text="list[current].itemText"
          :current-tabs="currentTabs"
          :current="current"
          :show-edit="true"
          :is-edit-status="isEditStatus"
          @itemClickDetail="itemClickDetail"
        ></hot-cake-item>
        <div v-if="is_limit_user_tips && status !== 'loading'" class="relative -left-24 -mt-108">
          <limit-tips />
        </div>
        <u-loadmore v-else :status="status" :margin-top="0" icon-color="#FF7752" @loadmore="loadMore" />
      </div>
      <div v-if="isEditStatus" class="h-100 w-full"></div>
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
      <dou-showcase-popup
        ref="douShowcasePopup"
        :overlay-z-index="10081"
        :z-index="10085"
        :add_source="SOURCE_KUAISHOU_BATCH_ADD_SHELF_BANGDAN"
        :from_index="FROMINDEX_KUAISHOU_RANK"
        title="选择快手号"
      />
      <select-category-popup
        ref="selectCategoryPopup"
        @ok="onOkCategory"
        @onClose="open1 = false"
      ></select-category-popup>
      <type-popup
        ref="typePopupRef2"
        v-model="value2"
        mode="bottom"
        :top="popupTop"
        :options="options2"
        @ok="onChange"
        @open="onClickOpen"
        @close="onClickClose"
      ></type-popup>
      <back-app></back-app>
      <view-top ref="VT" :scroll-top="0" :duration="0" />
    </mescroll-body>
  </div>
</template>

<script>
import { formatPenny, getNumberShow, showToast } from '@/utils/tools'
import NoDataCom from '@/components/common/no-data-com'
import ViewTop from '@/components/common/view-top'
import { gls } from '@/utils/storage'
import TypePopup from '../query/components/type-popup'
import { find, map, pluck, prop, propEq } from 'ramda'
import Vue from 'vue'
import { getProductCategory } from '@/services/module/kuaishou'
import { getProductRanking, copyLink } from '@/services/module/kuaishou'
import HotCakeItem from './components/hot-cake-item'
import { getNextMonth, getPreMonth } from '../../utils/date'
import SelectCategoryPopup from '@/pages_kuaishou/selectGoods/components/select-category-popup'
import LimitTips from '@/components/common/limit-tips.vue'
import { mapGetters } from 'vuex'
import BottomBatchAddition from '@/pages_kuaishou/components/batch-addition/bottom-batch-addition.vue'
import DouShowcasePopup from '@/pages_kuaishou/components/dou-showcase-popup.vue'
import {
  SOURCE_KUAISHOU_BATCH_ADD_SHELF_BANGDAN,
  SOURCE_KUAISHOU_BATCH_COPY_LINK
} from '@/pages_kuaishou/const/add-source'
import { FROMINDEX_KUAISHOU_RANK } from '@/pages_kuaishou/const/from-index'
import PlatformSwitch from '@/components/platform-switch'
import { RANKING_PAGE_URL } from '@/store/modules/platform'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import { MAX_LIMIT_EDIT_NUM } from '@/pages_kuaishou/const/enum'
import routeMixin from '@/mixins/route'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import { platformEnum, HOME_PAGE_URL } from '@/store/modules/platform.js'
import store from '@/store'
import { statusbarShow } from '@/utils/js-bridge'

export default {
  components: {
    DouShowcasePopup,
    BottomBatchAddition,
    LimitTips,
    SelectCategoryPopup,
    HotCakeItem,
    TypePopup,
    NoDataCom,
    ViewTop,
    PlatformSwitch,
    MescrollBody
  },
  mixins: [globalGestureMixin, routeMixin, MescrollMixin],
  provide: function () {
    return {
      selectChange: this.selectChange
    }
  },
  data() {
    return {
      SOURCE_KUAISHOU_BATCH_ADD_SHELF_BANGDAN,
      FROMINDEX_KUAISHOU_RANK,
      customBar: Vue.prototype.statusBar - 1,
      currentTabs: 0,
      showFocus: Vue.prototype.platform === 'windows',
      top: '-1px',
      popupTop: 585,
      list: [
        {
          name: '热销榜',
          key: '近7天热销商品，短期流行风向标',
          desc: '七日热销榜',
          rank_type: 3,
          opt_label: 'SevendayHotList',
          weEvent: 'explosivegoodslist_click_sevendayhotlist',
          itemText: '近7日销量'
        },
        {
          name: '新兴榜',
          key: '昨日热销商品，有爆款潜质',
          desc: '昨日新兴榜',
          rank_type: 1,
          opt_label: 'YesterdayEmergingList',
          weEvent: 'explosivegoodlist_click_yesterdayemerginglist',
          itemText: '昨日销量'
        },
        {
          name: '潜力榜',
          key: '3日内热销商品，有爆款潜质',
          desc: '三日潜力榜',
          rank_type: 2,
          opt_label: 'ThreedayPotentialList',
          weEvent: 'explosivegoodslist_click_threedaypotentiallist',
          itemText: '近3日销量'
        },
        {
          name: '好货榜',
          key: '上架时间长商品，且持续高光销量',
          desc: '持续好货榜',
          rank_type: 4,
          opt_label: 'KeepGoodInventory',
          weEvent: 'explosivegoodslist_click_keepgoodinventory',
          itemText: '近30天销量'
        }
      ],
      rankList: [],
      current: 0,
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1,
        is_limit: 0
      },
      status: 'loadmore',
      rank_type: 0,
      open1: false,
      open2: false,
      value2: '价格',
      options2: [
        {
          label: '全部',
          value: '全部',
          price_min: '',
          price_max: ''
        },
        {
          label: '10元以下',
          value: '10元以下',
          price_min: 0,
          price_max: 10
        },
        {
          label: '10-50元',
          value: '10-50元',
          price_min: 10,
          price_max: 50
        },
        {
          label: '50-100元',
          value: '50-100元',
          price_min: 50,
          price_max: 100
        },
        {
          label: '100-300元',
          value: '100-300元',
          price_min: 100,
          price_max: 300
        },
        {
          label: '300以上',
          value: '300以上',
          price_min: 300,
          price_max: ''
        }
      ],
      categoryList: [{ id: '', cat_name: '全部', sub_categories: [] }],
      selectedCategory: [],
      isEditStatus: false,
      maxLimitEditNum: MAX_LIMIT_EDIT_NUM,
      showSwitchPlatform: false,
      dropdownBottom: 0,
      RANKING_PAGE_URL
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    is_limit_user_tips() {
      // 是否展示用户权限不足
      return this.pageInfo.is_limit === 1
    },
    value1() {
      return this.selectedCategory[this.selectedCategory.length - 1]?.name ?? '商品类目'
    },
    listTotal() {
      if (this.rankList.length === 0) {
        return 0
      } else {
        const total = this.rankList?.length ?? 0
        if (total >= this.maxLimitEditNum) {
          return this.maxLimitEditNum
        } else {
          return total
        }
      }
    },
    selectNum() {
      let count = 0
      if (this.rankList.length === 0) {
        return 0
      } else {
        this.rankList.forEach((item) => {
          if (item.is_select) count++
        })
      }
      return count
    },
    showSortPopup() {
      if (this.open1 || this.open2) return true
      return false
    }
  },
  async onLoad(opt) {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
    store.commit('platform/setCurrentPlatform', platformEnum.KUAISHOU)

    // 获取class.ui-dropdown的dom的bottom
    await this.$nextTick()
    this.getType()

    this.dropdownBottom = await this.getDomTop(this, '.ui-dropdown', 'bottom')

    if (opt.index != null) {
      this.change(opt)
      return
    }
    this.getDataLiat()
  },
  onShow() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.backSuccessInfo) {
      this.initPage()
      this.pageInfo.is_limit = 0
      this.getDataLiat()
    }
  },
  onHide() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  onShareAppMessage(res) {
    const title = '实时爆品榜 - 蝉选，达人选品服务平台'
    return {
      title,
      imageUrl: require('@cdn?d9af36017cbb'),
      path: `pages_kuaishou/hotCake/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  onPageScroll(e) {
    this.$refs.VT.topData(e.scrollTop)
  },
  onReachBottom() {
    if (this.is_limit_user_tips) return
    if (this.status === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getDataLiat()
  },
  methods: {
    onBeforeEnterSwitch() {
      this.showSwitchPlatform = true
      this.mescroll.optDown.use = false
    },
    onDownScroll() {
      this.initPage()
      this.getDataLiat()
      this.mescroll.endSuccess()
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.mescroll.endSuccess()
        setTimeout(() => {
          this.mescroll.optDown.use = false
          this.$refs.platformSwitchRef.onSelectPlatform(false, true)
        }, 100)
      }
    },
    bottomAddShowcase() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const flowlist_urls_product_id = this.rankList.filter((item) => {
        return item.is_select
      })
      this.$refs.douShowcasePopup.onOpen(flowlist_urls_product_id)
    },
    async copyLink() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const productList = this.flowList
        .filter((item) => {
          return item.is_select
        })
        .map((item) => {
          return {
            product_id: item.product_id,
            pre_activity_id: item.pre_activity_id,
            activity_id: item.activity_id,
            product_url: item.detail_url || ''
          }
        })
      const params = {
        transfer: {
          add_source: SOURCE_KUAISHOU_BATCH_COPY_LINK,
          from_index: FROMINDEX_KUAISHOU_RANK,
          channel_id: ''
        },
        product: productList
      }
      const {
        data: { data, errCode, errMsg }
      } = await copyLink(params)
      if (errCode == 0) {
        const fail_list = data?.list.filter((i) => i.product_url === '') ?? []
        const succ_list = data?.list.filter((i) => i.product_url) ?? []
        if (fail_list.length > 0 && succ_list.length == 0) {
          showToast(`${fail_list.length}款商品复制链接失败`)
          return
        }
        const copyList = succ_list |> pluck('product_url')
        let copyStr = ''
        for (let i = 0; i < copyList.length; i++) {
          const item = copyList[i]
          copyStr += item + (i != copyList.length - 1 ? ',' : '')
        }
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
      this.rankList.forEach((item, index) => {
        if (this.selectNum === this.maxLimitEditNum - 1) {
          maxItem = item
          maxIndex = index
        }
        if (this.selectNum < this.maxLimitEditNum || !v) item.is_select = v
      })
      if (maxItem && v) {
        const scrollDomTop = await this.getDomTop(this, '.item-list')
        const maxDomTop = await this.getDomTop(this.$refs[`hotCakeItem-${maxIndex}`][0], `#good-item-${maxIndex}`)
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
      if (this.rankList?.length ?? 0 > 0) {
        const flowItem = this.rankList.find((item) => {
          return item.product_id == product_id
        })
        if (flowItem) flowItem.is_select = !flowItem.is_select
      }
    },
    goEdit() {
      this.isEditStatus = true
    },
    quitEdit() {
      this.isEditStatus = false
      this.rankList.forEach((item) => {
        item.is_select = false
      })
    },
    async getDomTop(whichIn, select, key = 'top') {
      return new Promise((resolve) => {
        uni
          .createSelectorQuery()
          .in(whichIn)
          .select(select)
          .boundingClientRect(function (rect) {
            if (rect) {
              resolve(rect[key])
            } else {
              resolve(null)
            }
          })
          .exec()
      })
    },
    itemClickDetail() {
      let category = ''
      if (this.current === 0) {
        category = 'RankChanActual'
      } else if (this.current === 1) {
        category = 'RankChanYTD'
      } else if (this.current === 2) {
        category = 'RankChanThree'
      } else if (this.current === 3) {
        category = 'RankChanSeven'
      } else if (this.current === 4) {
        category = 'RankChanContinue'
      } else if (this.current === 5) {
        category = 'RankCXHistory'
      }
    },
    async getDataLiat() {
      this.status = 'loading'
      try {
        const params = {
          ...this.pageInfo,
          rank_type: this.list[this.current].rank_type,
          price_min: (this.options2 |> find(propEq('value', this.value2)) |> prop('price_min')) || '',
          price_max: (this.options2 |> find(propEq('value', this.value2)) |> prop('price_max')) || '',
          cmm_cid: this.selectedCategory[0]?.id ?? 0,
          cmm_cid_snd: this.selectedCategory[1]?.id ?? 0,
          cmm_cid_third: this.selectedCategory[2]?.id ?? 0,
          bring_type: this.currentTabs
        }
        const {
          data: { data, errCode, errMsg }
        } = await getProductRanking(params)
        data.list.forEach((item) => {
          item.is_select = false
        })
        this.rankList = [...this.rankList, ...data.list]
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.status = 'nomore'
        } else {
          this.status = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    change({ index }) {
      this.current = +index
      this.rank_type = this.list[index].rank_type
      this.initPage()
      this.getDataLiat()
    },
    initPage() {
      this.rankList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    },
    loadMore() {
      this.getDataLiat()
    },
    onClickItem(number) {
      if (number === 1) {
        if (this.open2) {
          this.$refs.typePopupRef2.onClickClose()
        }
        if (!this.open1) {
          this.$refs.selectCategoryPopup.onOpen(this.categoryList, this.selectedCategory)
          this.open1 = true
        }
      } else {
        if (!this.open2) {
          this.$refs.typePopupRef2.open()
          if (this.open1) {
            this.$refs.selectCategoryPopup.onClose()
          }
        } else {
          this.$refs.typePopupRef2.onClickClose()
        }
      }
    },
    onChange() {
      this.initPage()
      this.getDataLiat()
    },
    onClickOpen(value) {
      if (value === this.value1) {
        this.open1 = true
      } else {
        this.open2 = true
      }
    },
    onClickClose(value) {
      if (value === this.value1) {
        this.open1 = false
      } else {
        this.open2 = false
      }
    },
    getCategoryList() {
      const commonCategory = {
        id: '',
        cat_name: '全部',
        sub_categories: []
      }
      const categoryList = this.categoryList
      categoryList |> map((x) => x.sub_categories.unshift(commonCategory))
      this.categoryList = categoryList
    },
    async getType(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getProductCategory({
          deep: 1
        })
        this.categoryList = [...this.categoryList, ...data]
      } catch (e) {
        console.log(e)
      }
    },
    onOkCategory(category) {
      this.selectedCategory = category
      this.initPage()
      this.getDataLiat()
    },
    goBack() {
      const platform = store.state.platform.currentPlatform
      const targetUrl = HOME_PAGE_URL[platform]

      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: targetUrl
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    },
    getNumberShow,
    formatPenny
  }
}
</script>

<style lang="scss" scoped>
@font-face {
  font-family: subset-HuXiaoBo-chonghei-Bold;
  font-style: normal;
  font-weight: 400;
  src: url('@/pages_kuaishou/hotCake/font/subset-HuXiaoBo-chonghei-Bold.ttf');
}

.font-title {
  font-family: subset-HuXiaoBo-chonghei-Bold;
}

.page-hot {
  min-height: 100vh;
  background: #f5f5f5;

  .hot-title {
    height: 200rpx;
    background: linear-gradient(94.64deg, #ff7854 0%, #ff537c 100%);
    border-radius: 24rpx;
  }

  .box {
    position: relative;
    padding: 16rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

    .image-ranking {
      position: absolute;
      top: 0;
      left: 16rpx;
      width: 42rpx;
      height: 48rpx;
    }

    .box-fixed {
      position: absolute;
      right: 0;
      bottom: 24rpx;
      display: flex;
      width: 138rpx;
      height: 52rpx;
      font-size: 24rpx;
      font-weight: 500;
      color: #fff;
      background: #ff7752;
      border-radius: 100px 0 0 100px;
      align-items: center;
      justify-content: center;
    }

    .box-button-1 {
      display: flex;
      padding: 5rpx;
      font-size: 18rpx;
      color: #fa8c16;
      background: #fff;
      border: 1rpx solid #fa8c16;
      border-radius: 4rpx;
      align-items: center;
      justify-content: center;
    }

    .box-button-2 {
      display: flex;
      padding: 5rpx;
      font-size: 18rpx;
      color: #ff7752;
      background: #fff;
      border: 1rpx solid #ff7752;
      border-radius: 4rpx;
      align-items: center;
      justify-content: center;
    }
  }
}

.topSticky {
  position: sticky;
  top: 0;
  z-index: 100;
}
</style>
