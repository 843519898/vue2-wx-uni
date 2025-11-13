<!-- eslint-disable vue/attribute-hyphenation -->
<template>
  <div style="background: #f3f3f3" class="page-detail">
    <!--    头部标题选项卡-->
    <top-tab ref="topTabRef" :dataInfo="dataInfo" @changeTab="changeTab" />
    <div class="warp-first">
      <!--    顶部商品详情-->
      <detail-info
        ref="detailInfoRef"
        :from-page="fromPage"
        :image-list="imageList"
        :dataInfo="dataInfo"
        :cover="cover"
        :shop-info="shopInfo"
        :is-in-jx="isInJx"
        :media_user_id="media_user_id"
        :is-jx-good="isJxGood"
        :fromIndex="fromIndex"
        @onAddShowcase="addUser"
        @toUpdateProductInfo="toUpdateProductInfo"
        @on-sku-selected="handleSkuSelected"
      />
      <!--    保障资质-->
      <detail-safe :intro-info="introInfo" :dataInfo="dataInfo" />
    </div>
    <div class="warp-second">
      <!--    30天数据折线图-->
      <data-info-box
        ref="dataInfoRef"
        class="warp-data-info"
        :dataInfo="dataInfo"
        :product_id="product_id"
        :is-in-jx="isInJx"
        @toUpdateProductInfo="toUpdateProductInfo"
      />
      <!--    相似商品-->
      <similar-goods :product_id="product_id" />
      <!--    商品亮点-->
      <goods-light v-if="isInJx" :product_id="product_id" :dataInfo="dataInfo" />
    </div>
    <!-- AI文案banner -->
    <div class="mx-20">
      <img class="w-full" mode="widthFix" src="@cdn?b9d37bb1aa71" draggable="false" @click="onAiBanner" />
    </div>
    <hot-notes :product_id="product_id" />
    <!-- 投放人群参考 -->
    <throw-people
      ref="throwPeopleRef"
      :product_id="product_id"
      :show_types="['age', 'gender', 'province', 'crowd']"
    />
    <div class="warp-third">
      <!--    商店模块-->
      <detail-shop ref="detailShopRef" :product_id="product_id" :fromIndex="fromIndex" :shop-info="shopInfo" />
    </div>
    <div class="warp-fours">
      <!--    底部商品图片浏览-->
      <goods-image v-if="isInJx" :intro-info="introInfo" :good-info="dataInfo" :is-in-jx="isInJx" />
    </div>
    <div style="height: 100rpx"></div>
    <no-login-popup :bottom="120" title="请先登录，解锁蝉选全部内容"></no-login-popup>
    <bottom-view
      ref="bottomViewRef"
      :ab_test="ab_test"
      :source_position="source_position"
      :from-page="fromPage"
      :is-in-jx="isInJx"
      :can-sample="canSample"
      :dataInfo="dataInfo"
      :from-index="fromIndex"
      :from_instool="from_instool"
      :issuing_position="issuing_position"
      :pallet_id="pallet_id"
      :media_user_id="media_user_id"
      :is-request-visted="isRequestVisted"
      @addUser="addUser"
    />
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择小红书号"
      :from-page="fromPage"
      :add_source="add_source"
      :issuing_position="issuing_position"
      :from_index="fromIndex"
      :pallet_id="pallet_id"
      :is-request-visted="isRequestVisted"
      :isFromHigh="isFromHigh"
      @success="onAddSuccess"
    />
    <sku ref="sku" :can-sample="canSample" :is-request-visted="isRequestVisted" />
    <no-inventory-tip-popup ref="noInventoryTipPopupRef" @onConfirmAddUser="knowPresell" />
    <update-product-popup ref="updateProductPopupRef" />
    <cx-modal ref="cxModal" />
  </div>
</template>
<!-- eslint-enable -->

<script>
import TopTab from './components/top-tab'
import DetailInfo from './components/detail-info'
import DetailSafe from './components/detail-safe'
import DataInfoBox from './components/data-info-box'

import GoodsLight from './components/goods-light'
import DetailShop from './components/detail-shop'
import GoodsImage from './components/goods-image'
import DouShowcasePopup from '@/pages_xhs/components/dou-showcase-popup.vue'
import Sku from '@/components/take-sample/sku'
import { getDetailInfo, getShopDetail, productIntro } from '@/services/module/xhs'
import { gls, rls } from '@/utils/storage'
import { changePebag, getGoodBaseInfoByKafka } from '@/services/module/product'
import { generatePoster, getNumberShow, objectToUrlParams, showToast, solveCdnImgUrlResize } from '@/utils/tools'
import BottomView from './components/bottom-view'
import { mapGetters } from 'vuex'
import Vue from 'vue'
import dayjs from 'dayjs'
import { SOURCE_XHS_GOOD_DETAIL } from '@/pages_xhs/const/add-source.js'
import SimilarGoods from './components/similar-goods'
import NoInventoryTipPopup from './components/popup/no-inventory-tip-popup.vue'
import UpdateProductPopup from './components/popup/update-product-popup.vue'
import CxModal from '@/pages_xhs/components/cx-modal.vue'
import NoLoginPopup from '../query/components/no-login-popup.vue'
import { platformEnum } from '@/store/modules/platform'
import { trackEvent, reportWxEvent } from '@/common/event'
import { setShareContentNeedPath, setShareState } from '@/utils/js-bridge'
import store from '@/store'
import { statusbarShow } from '@/utils/js-bridge'
import ThrowPeople from './components/throw-people.vue'
import HotNotes from './components/hot-notes.vue'

export default {
  name: 'Detail',
  components: {
    NoLoginPopup,
    CxModal,
    SimilarGoods,
    BottomView,
    GoodsImage,
    DetailShop,
    GoodsLight,
    DataInfoBox,
    DetailSafe,
    DetailInfo,
    TopTab,
    DouShowcasePopup,
    Sku,
    NoInventoryTipPopup,
    UpdateProductPopup,
    ThrowPeople,
    HotNotes
  },
  provide() {
    return {
      isFromClipVideoGoods: () => this.isFromClipVideoGoods,
      getFromIndex: () => this.fromIndex
    }
  },
  data() {
    return {
      fromPage: '',
      product_id: '',
      media_user_id: '',
      pallet_id: '',
      cover: '',
      imageList: [],
      dataInfo: {},
      introInfo: {},
      shopInfo: {},
      warp_info: 0,
      warp_data: 0,
      warp_comments: 0,
      firstHeight: true,
      canSample: true,
      fromIndex: '',
      index_in_list: '',
      // 用于分享页面的时候带上的from_index
      share_from_index: '',
      from_instool: false,
      issuing_position: '',
      add_source: SOURCE_XHS_GOOD_DETAIL,
      isRequestVisted: true,
      shareCover: null,
      // 小窗跳素材页面使用参数
      router_aweme_id: '',
      router_aweme_author_cover: '',
      router_aweme_video_cover: '',
      source_position: '',
      isFromHigh: false,
      ab_test: '',
      isInApp: Vue.prototype.isInApp,
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    topPx() {
      // ios/android 滚动高度问题
      return Vue.prototype.customBar - 49
    },
    // 是否为精选的品，默认是
    isJxGood() {
      return (this?.dataInfo?.jx_status ?? 2) === 2
    },
    isInJx() {
      return (this?.dataInfo?.in_jx ?? 2) === 2
    },
    isFromClipVideoGoods() {
      return this.fromPage == 'clip_video_goods'
    }
  },
  watch: {
    token(value) {
      if (value) {
        this.loginSuccess()
      }
    }
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  async onLoad(option) {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
    store.commit('platform/setCurrentPlatform', platformEnum.XIAOHONGSHU)

    this.index_in_list = option?.index_in_list ?? ''
    this.ab_test = option.ab_test || ''
    this.fromIndex = option.from_index || '0'
    this.source_position = option.source_position || undefined
    this.fromPage = option.from || ''
    if (option.from_instool) {
      this.from_instool = JSON.parse(option.from_instool)
      this.issuing_position = option.issuing_position || ''
    }

    if (option.add_source) {
      this.add_source = +option.add_source
    }
    this.product_id = option.product_id || ''
    if (option.user_id) {
      this.media_user_id = option.user_id
    }
    this.isRequestVisted = !!(option.isVisited == 1)
    await this.getDetailInfo(option)
    this.getIntroData()
    this.getShopDetail()
    this.$nextTick(() => {
      if (option.isFromVolume) {
        this.getRect('.warp-data-info').then((res) => {
          uni.pageScrollTo({
            duration: 0, //过渡时间
            scrollTop: res.top - 100 - this.topPx,
            success: () => {
              setTimeout(() => {
                this.changeTab(1)
                this.$refs.topTabRef.current = 1
              }, 300)
            }
          })
        })
      }
    })
    // #ifdef H5
    this.initShareData()
    // #endif
  },
  onShow() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.backSuccessInfo) {
      const curPage = pages[pages.length - 1]
      const redirectPage = `/${curPage.route}?${objectToUrlParams(curPage.options)}`
      uni.redirectTo({
        url: redirectPage
      })
    }
  },
  onHide() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  onShareAppMessage(res) {
    reportWxEvent('goodsdetail_click_share')
    trackEvent('GoodsDetail', 'Click', 'Share', JSON.stringify({ product_id: this.dataInfo?.product_id }))
    const money = do {
      if (this.isJxGood) {
        this.dataInfo.activity_cos_fee
      } else {
        this.dataInfo.cos_fee
      }
    }
    const fromIndex = this.fromIndex ? `&from_index=${this.fromIndex}` : ''
    const path = `pages_xhs/goods/detail?product_id=${this.product_id}&user_id=${gls('info')?.id ?? ''}&isFlag=${
      gls('isFlag') ? 1 : 0
    }${fromIndex}`

    return {
      title: `赚${money}元｜${this.dataInfo.title}-蝉选`,
      path,
      imageUrl: this.dataInfo?.cover,
      promise: new Promise(async (resolve, reject) => {
        uni.showLoading({ title: '加载中' })
        const {
          data: { errCode }
        } = await this.promise
        const imgUrl = await this.getShareImg()
        uni.hideLoading()
        if (errCode === 0) {
          const money = do {
            if (this.isJxGood) {
              this.dataInfo.activity_cos_fee
            } else {
              this.dataInfo.cos_fee
            }
          }
          resolve({
            title: `赚${money}元｜${this.dataInfo.title}-蝉选`,
            path,
            imageUrl: imgUrl ? solveCdnImgUrlResize(900, imgUrl) : null
          })
        } else {
          reject()
        }
      })
    }
  },
  methods: {
    async initShareData() {
      let money = 0
      if (this.isJxGood) {
        money = this.dataInfo.activity_cos_fee
      } else {
        money = this.dataInfo.cos_fee
      }
      const fromIndex = this.fromIndex ? `&from_index=${this.fromIndex}` : ''
      let path = ''
      // #ifdef MP-WEIXIN
      path = `pages_xhs/goods/detail?product_id=${this.product_id}&user_id=${gls('info')?.id ?? ''}&isFlag=${
        gls('isFlag') ? 1 : 0
      }${fromIndex}`
      // #endif
      // #ifdef H5
      path = `${window.location.origin}/mini-selection/pages_xhs/goods/detail?product_id=${
        this.product_id
      }&user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}${fromIndex}`
      // #endif
      const imgUrl = await this.getShareImg()
      if (this.isInApp) {
        setShareContentNeedPath(
          `/pages/goods/commont-more?url=${encodeURIComponent(path)}`,
          `赚${money}元｜${this.dataInfo.title}-蝉选`,
          '',
          imgUrl ? solveCdnImgUrlResize(900, imgUrl) : '',
          ''
        )
        return
      }
    },
    // 监听sku选中
    handleSkuSelected({ skuId }) {
      this.currentSkuId = skuId
    },
    async loginSuccess() {
      await this.getDetailInfo()
      this.getIntroData()
      this.getShopDetail()
      if (this.$refs.douShowcasePopup) {
        this.$refs.douShowcasePopup.getData()
      }
    },
    noSeeTipsClose() {
      cmmRoutes.switchTab_index()
    },
    async getShareImg() {
      try {
        if (this.shareCover) {
          return this.shareCover
        }
        const { activity_price, day30_volume: sales, activity_cos_ratio, cos_ratio, cover, price } = this.dataInfo
        const ratio = this.isJxGood ? activity_cos_ratio : cos_ratio
        const pri = activity_price || price
        const isJxGoodText = this.isJxGood ? '蝉选高佣' : '公开佣金'
        const {
          data: { data, errCode }
        } = await generatePoster({
          path: `xhsGoodShareCard?price=${pri}&sale=${getNumberShow(
            sales
          )}&ratio=${ratio}&imageUrl=${cover}&isJxGoodText=${isJxGoodText}&good_type=${platformEnum.XIAOHONGSHU}`,
          disableCache: true,
          viewport: {
            width: 500,
            height: 400,
            deviceScaleFactor: 2
          }
        })
        if (errCode === 0) {
          this.shareCover = data.fullPath
          return data.fullPath
        } else {
          return null
        }
      } catch (e) {
        console.log(e)
        return null
      }
    },
    // 获取商品详情信息
    async getDetailInfo(option = {}) {
      try {
        const { product_id } = this
        this.promise = getDetailInfo({ product_id })
        const {
          data: { data, errCode, errMsg }
        } = await this.promise
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }

        this.dataInfo = {
          ...data,
          pallet_id: this.pallet_id,
          media_user_id: this.media_user_id,
          isRequestVisted: this.isRequestVisted
        }
        this.dataInfo['pallet_id'] = this.pallet_id
        this.imageList = data.images.map((e) => solveCdnImgUrlResize(400, e))
      } catch (e) {
        console.log(e)
      }
    },
    async getIntroData() {
      const { product_id } = this
      try {
        const {
          data: { data, errCode, errMsg }
        } = await productIntro({ product_id })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.introInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    // 获取商店详情接口
    async getShopDetail() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getShopDetail({
          shop_id: this.dataInfo.shop_id
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.shopInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    addUser(type) {
      if (this.dataInfo.stock_num === 0) {
        this.$refs.noInventoryTipPopupRef.onOpen()
        return
      }
      this.$refs.douShowcasePopup.onOpen(
        [
          {
            ...this.dataInfo,
            sku_first: {
              sku_id_str: this.currentSkuId || ''
            }
          }
        ],
        type
      )
    },
    async changeGoodIds(id) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = changePebag({
          ids: [id]
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        if (errCode === 0) {
          return data[id]
        }
      } catch (e) {
        console.log(e)
      }
    },
    addShowcaseOK(l, access_id) {
      const date = dayjs().format('YYYY-MM-DD')
      if (l?.length > 0 && gls('smartShowcase') != date) {
        this.$refs?.showcaseResultPopup.onOpen(l, access_id)
        rls('smartShowcase')
      } else {
        uni.showToast({
          title: '商品已经成功添加账号橱窗，可以去带货啦',
          icon: 'none'
        })
      }
      // this.$refs?.douShowcasePopup.onClose()
    },
    getRect(selector) {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery()
        query
          .select(selector)
          .boundingClientRect((res) => {
            resolve(res)
          })
          .exec()
      })
    },
    onPageScroll(top) {
      this.$refs.topTabRef.onScrollTop(top)
      if (this.firstHeight) {
        this.getRect('.warp-second').then((res) => {
          this.warp_data = res.height
        })
        this.getRect('.warp-first').then((res) => {
          if (this.warp_data === res.height - 100 - this.topPx) {
            this.firstHeight = false
          }
          this.warp_info = res.height - 100 - this.topPx
        })
        this.getRect('.warp-third').then((res) => {
          this.warp_comments = res.height - 100 - this.topPx
        })
      }
      if (!this.warp_data || !this.warp_info || !this.warp_comments) return
      if (top.scrollTop < this.warp_info) {
        this.$refs.topTabRef.current = 0
      } else if (top.scrollTop > this.warp_info && top.scrollTop < this.warp_data + this.warp_info) {
        this.$refs.topTabRef.current = 1
      } else if (
        top.scrollTop > this.warp_data + this.warp_info &&
        top.scrollTop < this.warp_comments + this.warp_data + this.warp_info
      ) {
        this.$refs.topTabRef.current = 2
      } else if (top.scrollTop > this.warp_comments + this.warp_data + this.warp_info) {
        this.$refs.topTabRef.current = 3
      }
    },
    changeTab(index) {
      this.$refs.topTabRef.current = index
      switch (index) {
        case 0:
          this.getTop('.warp-first')
          break
        case 1:
          this.getTop('.warp-second')
          break
        case 2:
          this.getTop('.warp-third')
          break
        case 3:
          this.getTop('.warp-fours')
          break
      }
    },
    getTop(content) {
      uni
        .createSelectorQuery()
        .select(content)
        .boundingClientRect((data) => {
          //目标位置的节点：类或者id
          uni
            .createSelectorQuery()
            .select('.page-detail')
            .boundingClientRect((res) => {
              let topConst = 100
              // #ifdef MP-WEIXIN
              topConst = 150
              // #endif
              this.$nextTick(() => {
                //最外层盒子的节点：类或者id
                uni.pageScrollTo({
                  duration: 0, //过渡时间
                  scrollTop: data.top - res.top - topConst - this.topPx //到达距离顶部的top值
                })
              })
            })
            .exec()
        })
        .exec()
    },
    knowPresell() {
      this.$refs.douShowcasePopup.onOpen([this.dataInfo])
    },
    // 小清单添加成功
    async onAddSuccess(l, ids, isForm) {},
    async toUpdateProductInfo() {
      uni.showLoading({ title: '更新中' })
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getGoodBaseInfoByKafka({ id: [this.product_id] })
        if (errCode === 0) {
          this.$refs.updateProductPopupRef.onOpen()
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
        }
      } catch (error) {
        console.log(error)
      } finally {
        uni.hideLoading()
      }
    },
    onAiBanner() {
      uni.navigateTo({
        url: `/pages_xhs/text-generate/index?productInfo=${encodeURIComponent(this.dataInfo?.title || '')}`
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
