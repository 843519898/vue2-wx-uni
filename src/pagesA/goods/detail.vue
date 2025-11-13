<!-- eslint-disable vue/attribute-hyphenation -->
<template>
  <div style="background: #f3f3f3" class="page-detail">
    <!-- 骨架屏 - 在数据加载完成前显示 -->
    <detail-skeleton v-if="!isBasicLoaded" />

    <!-- 主要内容 - 数据加载完成后显示 -->
    <template v-else>
      <!-- 首屏核心组件 - 立即渲染 -->
      <div class="critical-above-fold">
        <!--    头部标题选项卡-->
        <top-tab ref="topTabRef" @changeTab="changeTab" />
        <!--    顶部商品详情 - 首屏关键组件-->
        <detail-info
          ref="detailInfoRef"
          :from-page="fromPage"
          :image-list="imageList.length > 0 ? imageList : [defaultCover]"
          :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
          :cover="cover"
          :shop-info="shopInfo"
          :is-in-jx="isInJx"
          :ins_mp="ins_mp"
          :media_user_id="media_user_id"
          :is-jx-good="isJxGood"
          :highCommissionInfo="highCommissionInfo"
          :fromIndex="fromIndex"
          @openDialog="onOpenCustomerService"
          @onAddShowcase="addUser"
          @onCopyLink="onCopyLink"
          @toUpdateProductInfo="toUpdateProductInfo"
        />
      </div>

      <!-- 内容区域 -->
      <div class="below-fold-content">
        <!-- 加载提示 -->
        <div v-if="!isDataLoaded && Object.keys(dataInfo).length === 0" class="loading-tip">
          <text class="loading-text">正在加载商品信息...</text>
        </div>

        <div class="warp-first">
          <!--    保障资质-->
          <detail-safe
            v-if="isInJx && !isFromClipVideoGoods"
            :intro-info="introInfo"
            :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
          />
          <!-- 切片讲解时间 -->
          <presentation-time v-if="isFromClipVideoGoods" :product_id="product_id" />
          <!--    30天数据折线图-->
          <data-info-box
            v-if="isRelease && product_id"
            ref="dataInfoRef"
            class="warp-data-info"
            :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
            :product_id="product_id"
            :is-in-jx="isInJx"
            @toUpdateProductInfo="toUpdateProductInfo"
          />
          <!--    相似商品-->
          <similar-goods v-if="!isFromClipVideoGoods && isRelease && product_id" :product_id="product_id" />
        </div>

        <div v-if="startFirstStageRender" class="warp-second">
          <!--    商品亮点-->
          <goods-light v-if="isInJx && Object.keys(introInfo).length > 0" :intro-info="introInfo" />
          <!--      直播收卡-->
          <hand-card v-if="isRelease && product_id" :product_id="product_id" />
          <!--热门视频素材-->
          <hot-video
            v-if="product_id"
            ref="hotVideoRef"
            :productId="product_id"
            :from-index="fromIndex"
            :isFromClipVideoGoods="isFromClipVideoGoods"
            :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
            :intro-info="introInfo"
            @qiepianChangeDayRang="getHotVideoList"
          />
          <!--    推荐文案||热门话题TOP10-->
          <recommend-text
            :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
            @changeTotal="changeTotal"
            @changeHotTopic="changeHotTopic"
          />
          <!--    30天热推达人-->
          <hot-tailent v-if="product_id" :product_id="product_id" />
        </div>

        <div v-if="startFirstStageRender" class="warp-third">
          <!--    投放人群参考-->
          <throw-people
            v-if="product_id"
            ref="throwPeopleRef"
            :product_id="product_id"
            :show_types="isFromClipVideoGoods ? ['age', 'gender'] : []"
          />
          <!--    商店模块-->
          <detail-shop
            v-if="isRelease && product_id"
            ref="detailShopRef"
            :product_id="product_id"
            :shop-info="shopInfo"
            :isFromClipVideoGoods="isFromClipVideoGoods"
          />
        </div>

        <div v-if="startSecondStageRender" class="warp-fours">
          <!--    商品评价-->
          <goods-evaluate
            v-if="isInJx"
            :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
          />
          <!--    底部商品图片浏览-->
          <goods-image
            v-if="isInJx && Object.keys(introInfo).length > 0"
            :intro-info="introInfo"
            :good-info="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
            :is-in-jx="isInJx"
          />
        </div>
      </div>

      <!-- 悬浮和固定元素 -->
      <!--    素材悬浮icon-->
    </template>

    <material-suspension-icon ref="materialSuspensionIconRef" />
    <div style="height: 160rpx"></div>
    <no-login-popup
      v-if="isRelease"
      :bottom="120"
      title="请先登录，解锁蝉选全部内容"
      @loginSuccess="loginSuccess"
    ></no-login-popup>
    <bottom-view
      ref="bottomViewRef"
      :ab_test="ab_test"
      :source_position="source_position"
      :from-page="fromPage"
      :is-in-jx="isInJx"
      :can-sample="canSample"
      :request_id="request_id"
      :report-keyword="reportKeyword"
      :dataInfo="Object.keys(dataInfo).length > 0 ? dataInfo : defaultDataInfo"
      :from-index="fromIndex"
      :from_instool="from_instool"
      :issuing_position="issuing_position"
      :pallet_id="pallet_id"
      :media_user_id="media_user_id"
      :is-request-visted="isRequestVisted"
      :highCommissionInfo="highCommissionInfo"
      :auth-type="authType"
      @addUser="addUser"
      @takeSample="takeSample"
      @trackFour="trackFour"
    />
    <template v-if="startSecondStageRender">
      <dou-showcase-popup
        ref="douShowcasePopup"
        :title="isRelease ? '选择抖音号' : '选择'"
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
      <!--    <no-see-tips ref="noSeeTips" @copy="copyLink" @close="noSeeTipsClose"/>-->
      <aweme-fix-info
        :cover="router_aweme_video_cover"
        :avatar="router_aweme_author_cover"
        :aweme_id="router_aweme_id"
      />
      <similar-goods-popup ref="similarGoodsPopupRef" />
      <presell-condition-popup ref="presellConditionPopupRef" @knowPresell="knowPresell" />
      <no-inventory-tip-popup ref="noInventoryTipPopupRef" @onConfirmAddUser="knowPresell" />
      <join-group-popup ref="joinGroupPopupRef"></join-group-popup>
      <update-product-popup ref="updateProductPopupRef" />
      <cx-modal ref="cxModal" />
      <AuthDouPopup ref="authDouPopup" :z-index="10080" :parent-page="currentPageCode || 0" />
      <auth-expired-popup ref="authExpiredPopupRef" @change-auth-type="handleChangeAuthType"></auth-expired-popup>
    </template>
  </div>
</template>
<!-- eslint-enable -->

<script>
import TopTab from './components/top-tab'
import DetailInfo from './components/detail-info'
import DetailSafe from './components/detail-safe'
import DataInfoBox from './components/data-info-box'
import HotVideo from './components/hot-video'

import GoodsLight from './components/goods-light'
import RecommendText from './components/recommend-text'
import HotTailent from './components/hot-tailent'
import ThrowPeople from './components/throw-people'
import DetailShop from './components/detail-shop'
import GoodsEvaluate from './components/goods-evaluate'
import GoodsImage from './components/goods-image'
import DouShowcasePopup from '../../components/common/dou-showcase-popup'
import Sku from '@/components/take-sample/sku'
import { getDetailInfo } from '@/services/module/column'
import { gls, myCache, rls } from '@/utils/storage'
import { lastNDay } from '@/utils/date.js'
import {
  changePebag,
  getGoodBaseInfoByKafka,
  getJudgeSample,
  hotAwemes,
  hotRooms,
  productIntro
} from '@/services/module/product'
import { getSimpleVideoDetail } from '@/services/module/video.js'
import { getShopDetail } from '@/services/module/column.js'
import { getHotVideo, getProductDetail, media_mp_info } from '@/services/module/instool/goods'
import {
  copyToClipboard,
  formatPenny,
  formatScene,
  generatePoster,
  getBaseJxUrl,
  getNumberShow,
  getRect,
  lastPageRoute,
  objectToUrlParams,
  showToast,
  solveCdnImgUrlResize
} from '@/utils/tools'
import BottomView from './components/bottom-view'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import Vue from 'vue'
import { applyCheck } from '@/services/module/takeSample'
import dayjs from 'dayjs'
import { SOURCE_MINIPROGRAM_GOOD_DETAIL } from '@/utils/const/add-source'
import { doukeSharelink } from '@/services/module/douke'
import { recordVisited } from '@/common/behavior'
import AwemeFixInfo from './components/aweme-fix-info.vue'
import { reportWxEvent, trackEvent } from '@/common/event'
import SimilarGoodsPopup from './components/similar-goods-popup'
import SimilarGoods from './components/similar-goods'
import MaterialSuspensionIcon from '@/pagesA/goods/components/material/material-suspension-icon.vue'
import PresentationTime from './components/presentation-time.vue'
import PresellConditionPopup from './components/presell-condition-popup.vue'
import NoInventoryTipPopup from './components/popup/no-inventory-tip-popup.vue'
import { addGoodsGroupJoin, getHighRatioGroup } from '../../services/module/commssion'
import JoinGroupPopup from '../welfare/components/join-group-popup.vue'
import { pluck } from 'ramda'
import UpdateProductPopup from './components/popup/update-product-popup.vue'
import HandCard from '@/pagesA/goods/components/hand-card.vue'
import CxModal from '@/pagesA/components/cx-modal.vue'
import NoLoginPopup from './components/no-login-popup.vue'
import { isRelease } from '@/utils/env'
import { platformEnum } from '@/store/modules/platform'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import AuthExpiredPopup from '@/components/home/auth-expired-popup.vue'
import { COPY_GUIDE_AUTH_DOU, AUTHEXPIRED } from '@/utils/const/parent-page'
import DetailSkeleton from './components/skeleton/detail-skeleton.vue'

export default {
  name: 'Detail',
  components: {
    NoLoginPopup,
    CxModal,
    HandCard,
    JoinGroupPopup,
    MaterialSuspensionIcon,
    SimilarGoods,
    SimilarGoodsPopup,
    // NoSeeTips,
    BottomView,
    GoodsImage,
    GoodsEvaluate,
    DetailShop,
    ThrowPeople,
    HotTailent,
    RecommendText,
    GoodsLight,
    HotVideo,
    DataInfoBox,
    DetailSafe,
    DetailInfo,
    TopTab,
    DouShowcasePopup,
    Sku,
    AwemeFixInfo,
    PresentationTime,
    PresellConditionPopup,
    NoInventoryTipPopup,
    UpdateProductPopup,
    AuthDouPopup,
    AuthExpiredPopup,
    DetailSkeleton
  },
  provide() {
    return {
      isFromClipVideoGoods: () => this.isFromClipVideoGoods,
      getFromIndex: () => this.fromIndex
    }
  },
  data() {
    return {
      onShowed: false,
      fromPage: '',
      product_id: '',
      media_user_id: '',
      pallet_id: '',
      cover: '',
      imageList: [],
      dataInfo: {},
      // 默认数据，防止白屏
      defaultDataInfo: {
        title: '商品加载中...',
        cover: '',
        price: 0,
        activity_price: 0,
        cos_fee: 0,
        activity_cos_fee: 0,
        cos_ratio: 0,
        activity_cos_ratio: 0,
        sales: 0,
        sales_value: '加载中',
        tag_list: [],
        biz_tag_arr: [],
        jx_status: 2,
        in_jx: 2,
        presell_type: 0,
        stock_num: 1,
        activity_id: '',
        jx_material_status: 1
      },
      defaultCover: '/static/img/default-goods.png',
      isDataLoaded: false,
      hotVideoList: [],
      liveInfo: {
        list: [],
        page_info: {
          total_count: 0
        }
      },
      hotVideoTotal: 0,
      hotLiveTotal: 0,
      hotCommentsTotal: 0,
      hotTopicTotal: 0,
      introInfo: {},
      shopInfo: {},
      ins_mp: {},
      warp_info: 0,
      warp_data: 0,
      warp_comments: 0,
      firstHeight: true,
      canSample: true,
      request_id: '',
      reportKeyword: '',
      fromIndex: '',
      index_in_list: '',
      // 用于分享页面的时候带上的from_index
      share_from_index: '',
      from_instool: false,
      showMaterialReceive: false,
      issuing_position: '',
      add_source: SOURCE_MINIPROGRAM_GOOD_DETAIL,
      isRequestVisted: true,
      shareCover: null,
      // 小窗跳素材页面使用参数
      router_aweme_id: '',
      router_aweme_author_cover: '',
      router_aweme_video_cover: '',
      source_position: '',
      // 高佣团使用参数
      highCommissionInfo: {},
      isFromHigh: false,
      ab_test: '',
      isRelease,
      authType: 3,
      eventListenersRegistered: false,
      isBasicLoaded: false,
      startFirstStageRender: false,
      startSecondStageRender: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isWhiteUser', 'isShowSensitivePrice']),
    topPx() {
      // ios/android 滚动高度问题
      return Vue.prototype.customBar - 49
    },
    // 是否为精选的品，默认是
    isJxGood() {
      const data = Object.keys(this.dataInfo).length > 0 ? this.dataInfo : this.defaultDataInfo
      return (data?.jx_status ?? 2) === 2
    },
    isInJx() {
      const data = Object.keys(this.dataInfo).length > 0 ? this.dataInfo : this.defaultDataInfo
      return (data?.in_jx ?? 2) === 2
    },
    isFromClipVideoGoods() {
      return this.fromPage == 'clip_video_goods'
    },
    currentPageCode() {
      if (this.authType !== 3) {
        return this.authType === 1 ? COPY_GUIDE_AUTH_DOU : AUTHEXPIRED
      }
      return ''
    }
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  async onLoad(option) {
    // 快速初始化基础参数
    this.initBasicParams(option)

    // 获取product_id（可能需要异步转换）
    await this.initProductId(option)

    // 异步处理其他初始化操作（不阻塞渲染）
    this.initAsyncOperations(option)

    // 立即开始加载核心数据
    this.loadCoreData(option)
  },
  onShow(options) {
    reportWxEvent('product_view')
    this.$nextTick(() => {
      // if (this.onShowed && !this.token) {
      //   uni.reLaunch({
      //     url: '/pages/index/index'
      //   })
      //   return
      // }
      this.onShowed = true
      // if (this.media_user_id) {
      //   this.$refs.detailInfoRef.getShowHeader()
      // }
      this.$refs?.douShowcasePopup?.updataLength()
      if (!this.info?.phone) {
        this.$refs?.douShowcasePopup?.onClose()
      } else {
        this.judgeSample()
      }
      const pages = getCurrentPages()
      const page = pages[pages.length - 1]
      if (page.data?.backSuccessInfo) {
        const curPage = pages[pages.length - 1]
        const redirectPage = `/${curPage.route}?${objectToUrlParams(curPage.options)}`
        uni.redirectTo({
          url: redirectPage
        })
        // this.$refs?.douShowcasePopup.getData()
        // this.$refs?.topTabRef.getTabList()
        // this.$refs.throwPeopleRef.getFansData()
        // this.materialReceiveStart()
        // // #ifdef MP-WEIXIN
        // page.setData({
        //   backSuccessInfo: false
        // })
        // // #endif
      }
    })

    // 监听来自App.vue的事件 - 使用防抖避免重复注册
    if (!this.eventListenersRegistered) {
      uni.$on('showAuthDouPopup', this.handleShowAuthDouPopup)
      uni.$on('showAuthExpiredPopup', this.handleShowAuthExpiredPopup)
      this.eventListenersRegistered = true
    }
  },
  onShareAppMessage(res) {
    // if (res.from === 'button') {// 来自页面内分享按钮
    //
    // }
    if (this.highCommissionInfo.target_ratio) {
      const t = `【参团有高佣】快和我一起参团拿${this.highCommissionInfo.target_ratio}%高佣吧`
      const p = `pagesA/goods/detail?product_id=${this.product_id}&user_id=${gls('info')?.id ?? ''}&isFlag=${
        gls('isFlag') ? 1 : 0
      }${fromIndex}`
      return {
        title: t,
        path: p,
        imageUrl: this.dataInfo?.cover,
        promise: this.onShare(t, p, this.dataInfo?.cover, this.highCommissionInfo.target_ratio)
      }
    }
    const money = this.isJxGood ? formatPenny(this.dataInfo.activity_cos_fee) : formatPenny(this.dataInfo.cos_fee)
    const fromIndex = this.share_from_index ? `&from_index=${this.share_from_index}` : ''
    const path = `pagesA/goods/detail?product_id=${this.product_id}&user_id=${gls('info')?.id ?? ''}&isFlag=${
      gls('isFlag') ? 1 : 0
    }${fromIndex}`
    return {
      title: `预估佣金${money}元｜${this.dataInfo.title}-蝉选`,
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
          const money = this.isJxGood
            ? formatPenny(this.dataInfo.activity_cos_fee)
            : formatPenny(this.dataInfo.cos_fee)
          resolve({
            title: `预估佣金${money}元｜${this.dataInfo.title}-蝉选`,
            path,
            imageUrl: imgUrl ? solveCdnImgUrlResize(900, imgUrl) : null
          })
        } else {
          reject()
        }
      })
    }
  },
  onUnload() {
    // 清理事件监听器，避免内存泄漏
    if (this.eventListenersRegistered) {
      uni.$off('showAuthDouPopup', this.handleShowAuthDouPopup)
      uni.$off('showAuthExpiredPopup', this.handleShowAuthExpiredPopup)
      this.eventListenersRegistered = false
    }
  },
  methods: {
    // 快速初始化基础参数（同步操作）
    initBasicParams(option) {
      this.index_in_list = option?.index_in_list ?? ''
      this.ab_test = option.ab_test || ''
      this.fromIndex = option.from_index || '0'
      this.source_position = option.source_position || undefined
      this.fromPage = option.from || ''
      this.request_id = option.request_id ?? ''
      this.reportKeyword = decodeURIComponent(option.reportKeyword ?? '')
      this.isRequestVisted = !!(option.isVisited == 1)

      if (option.from_instool) {
        this.from_instool = JSON.parse(option.from_instool)
        this.issuing_position = option.issuing_position || ''
      }
      if (option.add_source) {
        this.add_source = +option.add_source
      }
      if (option.user_id) {
        this.media_user_id = option.user_id
      }
      this.showMaterialReceive = option.showMaterialReceive
    },

    // 初始化产品ID（可能需要异步转换）
    async initProductId(option) {
      if (option.scene && !formatScene(option.scene)) {
        this.product_id = option.scene
      } else if (option.scene && formatScene(option.scene)) {
        this.product_id = await this.changeGoodIds(option.scene.toString().split('*')[0])
        // 异步处理用户ID缓存
        const q = formatScene(option.scene) ? option.scene.toString().split('*')[1] : ''
        if (q) {
          myCache('user_id', q, 60 * 30 * 2 * 24 * 3600)
        }
      } else {
        this.product_id = option?.product_id ?? 'K_wZuOK5kSKp5eAZ5IS1wwGkzyfaqUUJ'
      }
    },

    // 异步处理其他初始化操作（不阻塞渲染）
    initAsyncOperations(option) {
      // 异步处理事件通道
      this.$nextTick(() => {
        const eventChannel = this.getOpenerEventChannel()
        if (Reflect.ownKeys(eventChannel).length) {
          eventChannel.on('acceptDataFromOpenerPage', (data) => {
            this.cover = data.cover ?? ''
            myCache('user_id', data?.user_id, 60 * 30)
            this.media_user_id = data?.user_id
            this.pallet_id = data?.pallet_id
            this.share_from_index = data?.share_from_index
          })
        }
      })

      // 异步处理其他非关键操作
      setTimeout(() => {
        if (option.aweme_id) {
          this.router_aweme_id = option.aweme_id
          this.getSimpleAwemeInfo()
        }

        if (option.user_id) {
          this.getMpInfo(+option.user_id)
          // 延迟调用需要refs的方法
          setTimeout(() => {
            if (this.$refs.detailInfoRef) {
              this.$refs.detailInfoRef.getShowHeader()
            }
          }, 100)
        }

        if (this.isRequestVisted) {
          recordVisited({
            related_type: 1,
            action: 1,
            author_id: '',
            related_id: (this.product_id ?? '').toString(),
            related_help_id: (this.pallet_id ?? '').toString(),
            media_user_id: Number(this.media_user_id)
          })
        }

        // 延迟处理页面滚动逻辑
        if (option.isFromVolume) {
          getRect('.warp-data-info', this).then((res) => {
            uni.pageScrollTo({
              duration: 0,
              scrollTop: res.top - 130 - this.topPx,
              success: () => {
                setTimeout(() => {
                  if (this.$refs.topTabRef) {
                    this.$refs.topTabRef.current = 0
                  }
                }, 500)
              }
            })
          })
        }

        if (option.isFromVideo) {
          setTimeout(() => {
            this.changeTab(1)
            if (this.$refs.topTabRef) {
              this.$refs.topTabRef.current = 1
            }
          }, 500)
        }

        this.materialReceiveStart()
      }, 0)
    },

    // 加载核心数据
    async loadCoreData(option) {
      try {
        // 立即开始加载商品基础信息
        await this.getDetailInfo(option)
      } catch (error) {
        console.error('商品详情加载失败:', error)
      } finally {
        this.isBasicLoaded = true
        this.$nextTick(() => {
          this.startFirstStageRender = true
          this.$nextTick(() => {
            this.startSecondStageRender = true
          })
        })
      }

      // 异步加载其他数据（不阻塞）
      Promise.allSettled([
        this.getHighCommissionInfo(),
        this.getHotVideoList(),
        this.getHotLiveList(),
        this.getIntroData(),
        this.getShopDetail()
      ]).finally(() => {
        // 所有数据加载完成
        console.log('所有数据加载完成')
      })
    },

    async loginSuccess() {
      try {
        await this.getDetailInfo()
      } catch (error) {
        console.error('登录后商品详情加载失败:', error)
      }
    },
    async onShare(title, path, cover, target_ratio) {
      try {
        uni.showLoading({ mask: true })
        const {
          data: {
            data: { fullPath }
          }
        } = await generatePoster({
          path: `killGoodsShare?price=${target_ratio}%&imageUrl=${cover}&typeText=参团高佣`,
          disableCache: true,
          viewport: {
            width: 500,
            height: 400,
            deviceScaleFactor: 2
          }
        })
        uni.hideLoading()
        return {
          title,
          path,
          imageUrl: fullPath
        }
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    // 获取高佣团
    async getHighCommissionInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getHighRatioGroup({
          product_id: this.product_id
        })
        this.highCommissionInfo = data
        return Promise.resolve()
      } catch (e) {
        console.log(e)
        return Promise.resolve()
      }
    },
    noSeeTipsClose() {
      cmmRoutes.switchTab_index()
    },
    copyLink() {
      const url = `${getBaseJxUrl()}/goods/detail/${this.product_id}?trackIndex=1006&match_id=`
      copyToClipboard(url, '复制成功，请使用浏览器打开查找商品', 3000)
    },
    async getSimpleAwemeInfo() {
      const {
        data: { data, errCode }
      } = await getSimpleVideoDetail({ aweme_id: this.router_aweme_id })
      if (!errCode) {
        this.router_aweme_author_cover = data?.author?.avatar
        this.router_aweme_video_cover = data?.aweme?.aweme_cover
      }
    },
    async getShareImg() {
      try {
        if (this.shareCover) {
          return this.shareCover
        }
        const { activity_price, sales, sales_value, activity_cos_ratio, cos_ratio, cover, price } = this.dataInfo
        const ratio = this.isJxGood ? activity_cos_ratio : cos_ratio
        const pri = this.isJxGood ? activity_price : price
        const isJxGoodText = this.isJxGood ? '蝉选高佣' : '公开佣金'
        const isWhiteUser = this.isWhiteUser
        const {
          data: { data, errCode }
        } = await generatePoster({
          path: `goodShareCard?price=${this.isShowSensitivePrice ? formatPenny(pri) : '??.?'}&sale=${
            isWhiteUser ? getNumberShow(sales) : sales_value
          }&ratio=${ratio}&imageUrl=${cover}&isJxGoodText=${isJxGoodText}&good_type=${platformEnum.DOUYIN}`,
          disableCache: true,
          viewport: {
            width: 750,
            height: 600,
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
    async getMpInfo(user_id) {
      try {
        const {
          data: { data, message, code }
        } = await media_mp_info(user_id)
        if (code !== 0) {
          return
        }
        this.ins_mp = data
      } catch (e) {
        console.log(e)
      }
    },
    // 获取热门视频 data_interval 仅在切片详情页有效
    async getHotVideoList(data_interval = 3) {
      try {
        if (this.isFromClipVideoGoods) {
          // 切片商品热门视频
          const {
            data: { data, errCode, errMsg }
          } = await getHotVideo({
            product_id: this.product_id,
            data_interval: data_interval,
            date_type: 2, //按销量排序
            page: 1,
            size: 10
          })
          if (!errCode) {
            this.$refs.hotVideoRef.videoOpera(data)
          }
        } else {
          const start_date = lastNDay(30)[0]
          const end_date = lastNDay(30)[1]
          const {
            data: { data, errCode, errMsg }
          } = await hotAwemes({
            product_id: this.product_id
          })
          if (!errCode) {
            this.hotVideoTotal = data.total
            this.$refs.hotVideoRef.videoOpera(data)
          }
        }
        return Promise.resolve()
      } catch (e) {
        console.log(e)
        return Promise.resolve()
      }
    },
    // 获取直播间列表
    async getHotLiveList() {
      try {
        const start_date = lastNDay(30)[0]
        const end_date = lastNDay(30)[1]
        const {
          data: { data, errCode, errMsg }
        } = await hotRooms({
          product_id: this.product_id,
          start_date,
          end_date,
          order_column: 'amount'
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return Promise.resolve()
        } else {
          this.hotLiveTotal = data.total
          this.$refs.hotVideoRef?.liveOpera(data)
        }
        return Promise.resolve()
      } catch (e) {
        console.log(e)
        return Promise.resolve()
      }
    },
    // 获取商品详情信息
    async getDetailInfo(option = {}) {
      try {
        const { product_id } = this
        this.promise = this.isFromClipVideoGoods
          ? getProductDetail({ product_id, author_unique_id: option.author_unique_id ?? '' })
          : getDetailInfo({ product_id })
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
        const imageList = (data?.images?.length ?? 0) === 0 ? [data.cover] : data.images
        // 图片压缩
        this.imageList = imageList.map((e) => solveCdnImgUrlResize(400, e))
        // 标记数据已加载
        this.isDataLoaded = true

        // 延迟执行非关键操作
        this.$nextTick(() => {
          if (this.dataInfo?.jx_material_status === 2 && this.$refs.hotVideoRef) {
            this.$refs.hotVideoRef.getMaterialListData()
          }
        })
        if (option?.isOpenShowcase) {
          this.addUser()
        }
        return Promise.resolve()
      } catch (e) {
        console.log(e)
        return Promise.resolve()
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
          return Promise.resolve()
        }
        this.introInfo = data
        return Promise.resolve()
      } catch (e) {
        console.log(e)
        return Promise.resolve()
      }
    },
    // 获取商店详情接口
    async getShopDetail() {
      try {
        const { product_id } = this
        const {
          data: { data, errCode, errMsg }
        } = await getShopDetail({
          product_id
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return Promise.resolve()
        }
        this.shopInfo = data
        // 延迟执行refs调用，确保组件已渲染
        this.$nextTick(() => {
          if (this.$refs.dataInfoRef) {
            this.$refs.dataInfoRef.getShopDetailMet(data)
          }
          if (this.$refs.detailShopRef) {
            this.$refs.detailShopRef.getShopGoodsList(this.shopInfo)
          }
        })
        return Promise.resolve()
      } catch (e) {
        console.log(e)
        return Promise.resolve()
      }
    },
    async getApiLink() {
      try {
        const {
          data: { data, errMsg, errCode }
        } = await doukeSharelink({
          product_url: this.dataInfo.detail_url,
          type: 1
        })
        if (errCode !== 0) {
          this.$refs.cxModal.onOpen({
            title: '提示',
            content: errMsg,
            confirmColor: '#ff7752',
            confirmText: '确定',
            showCancel: false
          })
          // uni.showToast({
          //   title: errMsg,
          //   icon: 'none'
          // })
          return false
        }
        this.linkInfo = data
        return true
      } catch (e) {
        console.log(e)
        return false
      }
    },
    async judgeSample() {
      if (!this.info?.phone) return
      if (!this.isJxGood) return
      try {
        const { product_id } = this
        const {
          data: { data, errCode, errMsg }
        } = await getJudgeSample({
          product_id
        })
        this.canSample = data ?? false
      } catch (e) {
        console.log(e)
      }
    },
    // 四大操作通用埋点
    trackFour(opt_label) {
      /// 20240307 埋点
      // console.log({ opt_label })
      // fromIndex 1042 素材详情页 1047 查高佣
      trackEvent(
        // https://www.teambition.com/task/6604219315b0f44e743c5ee8
        // this.fromIndex == 1047 ? 'HighSimilar' : this.fromIndex == 1042 ? 'MaterialDetails' : 'GoodsDetail',
        this.fromIndex == 1047 ? 'HighSimilar' : 'GoodsDetail',
        'Click',
        opt_label,
        JSON.stringify({
          refer_url: lastPageRoute(),
          resource: this.fromIndex,
          product_id: this.product_id,
          ab_test: this.ab_test,
          dimension_id: (this.dataInfo?.biz_tag_arr ?? []).map((item) => item.dimension_id).join(','),
          index: this.index_in_list,
          product_label: (this.dataInfo?.tag_list ?? []).map((item) => item.name)
        })
      )
    },
    addUser(isFromHigh, isFromInvestment) {
      // if (!this.info?.phone) {
      //   cmmRoutes.nav2_login()
      //   return
      // }
      this.trackFour('AddShowcase')
      this.isFromHigh = isFromHigh
      if (this.dataInfo.presell_type === 1 && !gls('isOpenedPresellPopup')) {
        this.$refs.presellConditionPopupRef.onOpen()
        return
      }
      if (this.dataInfo.stock_num === 0) {
        this.$refs.noInventoryTipPopupRef.onOpen()
        return
      }
      this.$refs.douShowcasePopup.onOpen([this.dataInfo], 0, isFromInvestment || '')
    },
    async takeSample() {
      this.trackFour('ReceiveSample')
      if (!this.isJxGood) {
        this.onOpenCustomerService()
        return
      }
      const { product_id } = this
      try {
        if (this.canSample) {
          const {
            data: { data, errCode, errMsg }
          } = await applyCheck({ product_id })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none',
              duration: 3000
            })
            return
          }
          this.$refs.sku.onOpen(this.dataInfo)
        } else {
          uni.showToast({
            title: '不符合申请条件',
            icon: 'none',
            duration: 3000
          })
          return
          // const f = await this.getApiLink()
          // if (!f) return
          // const obj = {
          //   dataInfo: this.dataInfo,
          //   linkInfo: this.linkInfo,
          //   pallet_id: this.pallet_id,
          //   media_user_id: this.media_user_id,
          //   isRequestVisted: this.isRequestVisted
          // }
          // cmmRoutes.nav2_shareEarn(obj)
        }
      } catch (e) {
        console.log(e)
      }
    },
    async changeGoodIds(id) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await changePebag({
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
    onOpenCustomerService() {
      this.$refs.similarGoodsPopupRef.onOpen(this.product_id)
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
    onPageScroll(top) {
      this.$refs.topTabRef.onScrollTop(top)
      if (this.firstHeight) {
        getRect('.warp-second', this).then((res) => {
          this.warp_data = res.height
        })
        getRect('.warp-first', this).then((res) => {
          if (this.warp_data === res.height - 130 - this.topPx) {
            this.firstHeight = false
          }
          this.warp_info = res.height - 130 - this.topPx
        })
        getRect('.warp-third', this).then((res) => {
          this.warp_comments = res.height - 130 - this.topPx
        })
      }
      if (!this.warp_data || !this.warp_info || !this.warp_comments) return
      if (top.scrollTop < this.warp_info) {
        if (this.$refs.topTabRef) {
          this.$refs.topTabRef.current = 0
        }
      } else if (top.scrollTop > this.warp_info && top.scrollTop < this.warp_data + this.warp_info) {
        if (this.$refs.topTabRef) {
          this.$refs.topTabRef.current = 1
        }
      } else if (
        top.scrollTop > this.warp_data + this.warp_info &&
        top.scrollTop < this.warp_comments + this.warp_data + this.warp_info
      ) {
        if (this.$refs.topTabRef) {
          this.$refs.topTabRef.current = 2
        }
      } else if (top.scrollTop > this.warp_comments + this.warp_data + this.warp_info) {
        if (this.$refs.topTabRef) {
          this.$refs.topTabRef.current = 3
        }
      }
    },
    changeTotal(total) {
      this.hotCommentsTotal = total
    },
    changeHotTopic(total) {
      this.hotTopicTotal = total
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
          if (data && data.top) {
            //目标位置的节点：类或者id
            uni
              .createSelectorQuery()
              .select('.page-detail')
              .boundingClientRect((res) => {
                if (res && res.top) {
                  //最外层盒子的节点：类或者id
                  uni.pageScrollTo({
                    duration: 0, //过渡时间
                    scrollTop: data.top - res.top - 130 - this.topPx //到达距离顶部的top值
                  })
                }
              })
              .exec()
          }
        })
        .exec()
    },
    materialReceiveStart() {
      if (this.$refs.materialSuspensionIconRef) {
        this.$refs.materialSuspensionIconRef.start(this.showMaterialReceive, this.product_id)
      }
    },
    knowPresell() {
      this.$refs.douShowcasePopup.onOpen([this.dataInfo])
    },
    async onAddSuccess(l, ids, isForm) {
      if (this.isFromHigh) {
        try {
          const {
            data: { data, errCode, msg }
          } = await addGoodsGroupJoin({
            product_id: this.product_id,
            activity_id: this.dataInfo.activity_id,
            promotion_start_time: this.highCommissionInfo.promotion_start_time
          })
          if (errCode !== 0) {
            uni.showToast({
              title: msg,
              icon: 'none'
            })
            return
          }
          if (isForm) {
            this.$refs.joinGroupPopupRef.onOpen(l, this.highCommissionInfo.focus_step)
          }
          this.getHighCommissionInfo()
        } catch (e) {
          console.log(e)
        }
      }
    },
    onCopyLink(addSource) {
      this.$refs.bottomViewRef?.onCopy(addSource)
    },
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
    handleChangeAuthType(authType) {
      this.authType = authType
    },
    handleShowAuthDouPopup() {
      if (this.$refs.authDouPopup) {
        this.$refs.authDouPopup.onOpen(true)
      }
    },
    handleShowAuthExpiredPopup(params) {
      if (this.$refs.authExpiredPopupRef) {
        this.$refs.authExpiredPopupRef.onOpen(params[0], params[1], params[2])
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.critical-above-fold {
  background: #f3f3f3;
}

.below-fold-content {
  background: #f3f3f3;
}

.loading-tip {
  display: flex;
  padding: 40rpx 0;
  margin: 20rpx;
  background: #fff;
  border-radius: 16rpx;
  justify-content: center;
  align-items: center;

  .loading-text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>
