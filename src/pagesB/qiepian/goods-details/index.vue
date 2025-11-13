<!-- eslint-disable vue/attribute-hyphenation -->
<template>
  <div style="background: #f3f3f3" class="page-detail">
    <!--    头部标题选项卡-->
    <top-tab ref="topTabRef" @changeTab="changeTab" />
    <!--    素材悬浮icon-->
    <material-suspension-icon ref="materialSuspensionIconRef" />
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
        :ins_mp="ins_mp"
        :media_user_id="media_user_id"
        :is-jx-good="isJxGood"
        @openDialog="onOpenCustomerService"
      />
      <!-- 切片讲解时间 -->
      <presentation-time :kol_id="kol_id" :product_id="product_id" />
      <!--    30天数据折线图-->
      <data-info-box
        ref="dataInfoRef"
        class="warp-data-info"
        :dataInfo="dataInfo"
        :product_id="product_id"
        :is-in-jx="isInJx"
      />
    </div>

    <div class="warp-second">
      <!-- 图文切片素材 -->
      <GraphicSlicingMaterial :kolId="kol_id" :productId="product_id" :authorUniqueId="author_unique_id" />
    </div>
    <div class="warp-third">
      <!--热门视频素材-->
      <hot-video
        ref="hotVideoRef"
        :productId="product_id"
        :from-index="fromIndex"
        :dataInfo="dataInfo"
        :intro-info="introInfo"
        @qiepianChangeDayRang="getHotVideoList"
      />
      <!--    商品亮点-->
      <goods-light v-if="isInJx" :intro-info="introInfo" />
      <!--    30天热推达人-->
      <hot-tailent :product_id="product_id" />
    </div>
    <div class="warp-fours">
      <!--    投放人群参考-->
      <throw-people ref="throwPeopleRef" :product_id="product_id" :show_types="['age', 'gender']" />
      <!--    商店模块-->
      <detail-shop ref="detailShopRef" :product_id="product_id" :shop-info="shopInfo" />
      <!--    商品评价-->
      <goods-evaluate v-if="isInJx" :dataInfo="dataInfo" />
      <!--    底部商品图片浏览-->
      <goods-image v-if="isInJx" :intro-info="introInfo" :good-info="dataInfo" :is-in-jx="isInJx" />
    </div>
    <div style="height: 160rpx"></div>

    <bottom-view
      :ab_test="ab_test"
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
      @takeSample="takeSample"
    />
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :from-page="fromPage"
      :add_source="add_source"
      :issuing_position="issuing_position"
      :from_index="fromIndex"
      :pallet_id="pallet_id"
      :is-request-visted="isRequestVisted"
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
    <ImageTextUpFirstPopup ref="imageTextUpFirstPopupRef" />
  </div>
</template>
<!-- eslint-enable -->

<script>
import TopTab from './components/top-tab'
import DetailInfo from './components/detail-info'
import DataInfoBox from './components/data-info-box'
import HotVideo from './components/hot-video'

import GoodsLight from './components/goods-light'
import HotTailent from './components/hot-tailent'
import ThrowPeople from './components/throw-people'
import DetailShop from './components/detail-shop'
import GoodsEvaluate from './components/goods-evaluate'
import GoodsImage from './components/goods-image'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import Sku from '@/components/take-sample/sku'
import { gls, myCache, rls } from '@/utils/storage'
import { changePebag, getJudgeSample, productIntro } from '@/services/module/product'
import { getSimpleVideoDetail } from '@/services/module/video.js'
import { getShopDetail } from '@/services/module/column.js'
import { getHotVideo, getProductDetail, media_mp_info } from '@/services/module/instool/goods'
import {
  copyToClipboard,
  formatPenny,
  formatScene,
  getBaseJxUrl,
  getNumberShow,
  getRect,
  solveCdnImgUrlResize
} from '@/utils/tools'
import BottomView from './components/bottom-view'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import Vue from 'vue'
import { applyCheck } from '@/services/module/takeSample'
import dayjs from 'dayjs'
import { SOURCE_MINIPROGRAM_GOOD_DETAIL_CJ } from '@/utils/const/add-source'
import { doukeSharelink } from '@/services/module/douke'
import { recordVisited } from '@/common/behavior'
import { generatePoster } from '@/services/module/instool/invite'
import AwemeFixInfo from './components/aweme-fix-info.vue'
import { reportWxEvent } from '@/common/event'
import SimilarGoodsPopup from './components/similar-goods-popup'
import MaterialSuspensionIcon from './components/material/material-suspension-icon'
import PresentationTime from './components/presentation-time'
import PresellConditionPopup from './components/presell-condition-popup'
import GraphicSlicingMaterial from './components/graphic-slicing-material'
import ImageTextUpFirstPopup from './components/popup/image-text-up-first-popup.vue'

export default {
  name: 'Detail',
  components: {
    MaterialSuspensionIcon,
    SimilarGoodsPopup,
    BottomView,
    GoodsImage,
    GoodsEvaluate,
    DetailShop,
    ThrowPeople,
    HotTailent,
    GoodsLight,
    HotVideo,
    DataInfoBox,
    DetailInfo,
    TopTab,
    DouShowcasePopup,
    Sku,
    AwemeFixInfo,
    PresentationTime,
    PresellConditionPopup,
    GraphicSlicingMaterial,
    ImageTextUpFirstPopup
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
      hotVideoList: [],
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
      fromIndex: '',
      // 用于分享页面的时候带上的from_index
      share_from_index: '',
      from_instool: false,
      showMaterialReceive: false,
      issuing_position: '',
      add_source: SOURCE_MINIPROGRAM_GOOD_DETAIL_CJ,
      isRequestVisted: true,
      shareCover: null,

      // 小窗跳素材页面使用参数
      router_aweme_id: '',
      router_aweme_author_cover: '',
      router_aweme_video_cover: '',
      kol_id: '',
      author_unique_id: '',
      ab_test: ''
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
      return (this?.dataInfo?.jx_status ?? 2) === 2
    },
    isInJx() {
      return (this?.dataInfo?.in_jx ?? 2) === 2
    }
  },
  onPageScroll(res) {
    // uni.$emit('onPageScroll', res.scrollTop)
  },
  async onLoad(option) {
    this.ab_test = option.ab_test || ''
    this.fromIndex = option.from_index || '0'
    this.fromPage = option.from || ''
    this.author_unique_id = option.author_unique_id || ''
    this.$refs.imageTextUpFirstPopupRef.init()
    if (option.from_instool) {
      this.from_instool = JSON.parse(option.from_instool)
      this.issuing_position = option.issuing_position || ''
    }

    if (option.add_source) {
      this.add_source = +option.add_source
    }
    if (option.aweme_id) {
      this.router_aweme_id = option.aweme_id
      this.getSimpleAwemeInfo()
    }
    const q = do {
      formatScene(option.scene) ? option.scene.toString().split('*')[1] : ''
    }
    if (q) {
      myCache('user_id', q, 60 * 30 * 2 * 24 * 3600)
    }
    if (option.scene && !formatScene(option.scene)) {
      this.product_id = option.scene
    } else if (option.scene && formatScene(option.scene)) {
      this.product_id = await this.changeGoodIds(option.scene.toString().split('*')[0])
    } else {
      this.product_id = option?.product_id
    }
    this.kol_id = option.kol_id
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
    if (option.user_id) {
      this.media_user_id = option.user_id
      this.getMpInfo(+option.user_id)
      this.$refs.detailInfoRef.getShowHeader()
    }
    this.isRequestVisted = !!(option.isVisited == 1)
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
    this.getDetailInfo(option)
    this.getHotVideoList()
    this.getIntroData()
    this.getShopDetail()
    this.$nextTick(() => {
      if (option.isFromVolume) {
        getRect('.warp-data-info', this).then((res) => {
          uni.pageScrollTo({
            duration: 0, //过渡时间
            scrollTop: res.top - 130 - this.topPx,
            success: () => {
              setTimeout(() => {
                this.$refs.topTabRef.current = 0
              }, 500)
            }
          })
        })
      }
      if (option.isFromVideo) {
        setTimeout(() => {
          this.changeTab(1)
          this.$refs.topTabRef.current = 1
        }, 500)
      }
    })
    this.showMaterialReceive = option.showMaterialReceive
    this.materialReceiveStart()
    reportWxEvent('SectionProductDetails', 'View')
  },
  onShow() {
    this.$nextTick(() => {
      this.$refs?.douShowcasePopup.updataLength()
      if (!this.info?.phone) {
        this.$refs?.douShowcasePopup.onClose()
      } else {
        this.judgeSample()
      }
      const pages = getCurrentPages()
      const page = pages[pages.length - 1]
      if (page.data?.backSuccessInfo) {
        this.$refs?.douShowcasePopup.getData()
        this.$refs?.topTabRef.getTabList()
        this.$refs.throwPeopleRef.getFansData()
        this.materialReceiveStart()
        // #ifdef MP-WEIXIN
        page.setData({
          backSuccessInfo: false
        })
        // #endif
      }
    })
    reportWxEvent('product_view')
  },
  onShareAppMessage(res) {
    // if (res.from === 'button') {// 来自页面内分享按钮
    //
    // }
    const money = do {
      if (this.isJxGood) {
        formatPenny(this.dataInfo.activity_cos_fee)
      } else {
        formatPenny(this.dataInfo.cos_fee)
      }
    }
    let fromIndex = this.share_from_index ? `&from_index=${this.share_from_index}` : ''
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
          const money = do {
            if (this.isJxGood) {
              formatPenny(this.dataInfo.activity_cos_fee)
            } else {
              formatPenny(this.dataInfo.cos_fee)
            }
          }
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
  methods: {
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
        const {
          data: { data, errCode }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/goodShareCard?price=${
            this.isShowSensitivePrice ? formatPenny(pri) : '??.?'
          }&sale=${
            this.isWhiteUser ? getNumberShow(sales) : sales_value
          }&ratio=${ratio}&imageUrl=${cover}&isJxGoodText=${isJxGoodText}`,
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
    },
    // 获取商品详情信息
    async getDetailInfo(option = {}) {
      try {
        const { product_id } = this
        this.promise = getProductDetail({ product_id, author_unique_id: option.author_unique_id ?? '' })
        const {
          data: { data, errCode, errMsg }
        } = await this.promise
        if (errCode === 50007) {
          // this.$refs.noSeeTips.onOpen()
          return
        }
        this.dataInfo = {
          ...data,
          pallet_id: this.pallet_id,
          media_user_id: this.media_user_id,
          isRequestVisted: this.isRequestVisted
        }
        this.dataInfo['pallet_id'] = this.pallet_id
        const imageList = do {
          if ((data?.images?.length ?? 0) === 0) {
            ;[data.cover]
          } else {
            data.images
          }
        }
        if (this.dataInfo?.jx_material_status === 2) {
          this.$refs.hotVideoRef.getMaterialListData()
        }
        // 图片压缩
        this.imageList = imageList.map((e) => solveCdnImgUrlResize(400, e))
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    async getIntroData() {
      const { product_id } = this
      try {
        const {
          data: { data, errCode, errMsg }
        } = await productIntro({ product_id })
        this.introInfo = data
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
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
        this.shopInfo = data
        this.$refs.dataInfoRef.getShopDetailMet(data)
        await this.$refs.detailShopRef.getShopGoodsList(this.shopInfo)
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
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
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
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
    addUser() {
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return
      }
      if (this.dataInfo.presell_type === 1 && !gls('isOpenedPresellPopup')) {
        this.openPresellPopup()
        return
      }
      this.$refs.douShowcasePopup.onQiepianOpen([this.dataInfo])
    },
    async takeSample() {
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
          const f = await this.getApiLink()
          if (!f) return
          const obj = {
            dataInfo: this.dataInfo,
            linkInfo: this.linkInfo,
            pallet_id: this.pallet_id,
            media_user_id: this.media_user_id,
            isRequestVisted: this.isRequestVisted
          }
          cmmRoutes.nav2_shareEarn(obj)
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
        if (errCode === 0) {
          return data[id]
        }
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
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
          //目标位置的节点：类或者id
          uni
            .createSelectorQuery()
            .select('.page-detail')
            .boundingClientRect((res) => {
              //最外层盒子的节点：类或者id
              uni.pageScrollTo({
                duration: 0, //过渡时间
                scrollTop: data.top - res.top - 130 - this.topPx //到达距离顶部的top值
              })
            })
            .exec()
        })
        .exec()
    },
    materialReceiveStart() {
      this.$refs.materialSuspensionIconRef.start(this.showMaterialReceive, this.product_id)
    },
    openPresellPopup() {
      this.$refs.presellConditionPopupRef.onOpen()
    },
    knowPresell() {
      this.$refs.douShowcasePopup.onQiepianOpen([this.dataInfo])
    }
  }
}
</script>

<style lang="scss" scoped></style>
