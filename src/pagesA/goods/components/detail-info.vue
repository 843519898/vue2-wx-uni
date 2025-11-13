<template>
  <div class="detail-info relative">
    <div style="height: 0; overflow: hidden">
      <image v-if="loading" width="100%" :height="750" :src="cover" @load="loadImage"></image>
    </div>
    <image
      :src="cover | cdnImgResize(200)"
      :class="[loading ? 'page-imgae-cover' : 'page-imgae-none']"
      mode="widthFix"
    ></image>
    <u-swiper
      :list="imageList"
      height="750rpx"
      :autoplay="false"
      radius="0 0 24rpx 24rpx"
      img-mode="widthFix"
      indicator
      indicator-style="right: 24rpx"
      @click="onClickImage"
      @change="(e) => (currentNum = e.current)"
    >
      <div slot="indicator" class="indicator-num">
        <span class="indicator-num__text num-font">{{ currentNum + 1 }}/{{ imageList.length }}</span>
      </div>
    </u-swiper>
    <!-- 切片隐藏 -->
    <div v-if="showHeader && !isFromClipVideoGoods && ins_mp.ins_mp_nickname" class="top-instool p10 flex">
      <img src="@cdn?f7e2a3a8ffff" style="width: 80rpx; height: 80rpx" />
      <div class="flex-1 ml12 mr12 flex-column-between">
        <span class="fs26 font-weight-600 cfff"
          >专属选品官<template v-if="ins_mp.ins_mp_nickname">@</template>{{ ins_mp.ins_mp_nickname }}</span
        >
        <div class="flex align-items-center">
          <span class="fs20 cfff opacity6">蝉选</span>
          <div
            style="border: 1rpx solid #979797"
            class="fs16 cfff opacity6 br30 flex-center ml10 pr10 pl10 pt4 pb4"
          >
            抖音V5团长
          </div>
        </div>
      </div>
    </div>
    <div :class="[highCommissionInfo.join_group_count ? 'h-20' : 'h-40']"></div>
    <div
      v-if="highCommissionInfo.join_group_count"
      class="h-100 rounded-t-[24px] ml-20 mr-20 flex overflow-hidden relative z-0"
      style="background: linear-gradient(180deg, #f5e5e5 0%, rgb(255 255 255 / 45%) 100%)"
    >
      <div
        class="w-134 flex-shrink-0 bg-gradient-to-r from-[#FF5628] to-[#FFABAA] cfff font-weight-500 fs-28 pt-20 pl-22 relative rounded-br-[60px] rounded-tr-8"
      >
        高佣团
        <img src="@cdn?a5576f22d627" class="absolute -right-36 top-11 w-72 h-72" />
      </div>
      <div class="flex-1 flex justify-content-space-between">
        <div
          v-if="highCommissionInfo.join_status === 0 || highCommissionInfo.join_status === 3"
          class="pt-22 pl-50 c666 fs-22"
        >
          <span class="font-weight-600 num-font">{{ highCommissionInfo.join_group_count }}</span
          >人已参团，名额仅剩下<span class="num-font font-weight-600 text-[#FF5628] ml-4">{{
            highCommissionInfo.group_count - highCommissionInfo.join_group_count
          }}</span
          >人
        </div>
        <div
          v-if="highCommissionInfo.join_status === 1"
          class="pt-22 pl-50 c666 fs-22 flex count-down-commission-ui"
        >
          <span class="mr-6 pt-5">已参团，等待开团</span>
          <u-count-down :time="beginDate" format="HH:mm:ss" class="fs-22 relative -top-3"></u-count-down>
        </div>
        <div v-if="highCommissionInfo.join_status === 2" class="pt-22 pl-50 c666 fs-22">
          <div class="fs22 c666 pt-3">
            已开团，<span class="num-font font-weight-600">{{ highCommissionInfo.group_count }}</span
            >人参加
          </div>
        </div>
        <div class="flex align-items-center pb-18 pr-16" @click="onJumpComission">
          <span class="c666 fs-22">更多团品</span>
          <img src="@cdn?25bc84a1d393" class="w-20 h-20" />
        </div>
      </div>
    </div>
    <div class="bg-f pt-30 pb-0 pl-24 pr-24 rounded-24 ml-20 mr-20 -mt-20 mb-20 relative z-10">
      <div class="flex justify-content-space-between align-items-center">
        <!-- 切片商品kol专属佣金 -->
        <template v-if="isFromClipVideoGoods">
          <span class="cff5628 fs24 mr8">佣金率</span>
          <span class="num-font cff5628 font-600">
            {{ hasPath(['cos_ratio'], dataInfo) ? dataInfo.cos_ratio : '--' }}%
          </span>
          <div class="flex-1"></div>
        </template>
        <template v-else>
          <div class="flex">
            <div v-if="highCommissionInfo.join_group_count" class="flex flex-direction-column">
              <div class="fs24">
                <div class="flex align-items-center relative">
                  <span class="c666">参团高佣</span>
                </div>
              </div>
              <div class="cff5628 mt8 fs36">
                <span class="num-font font-weight-600">
                  {{ hasPath(['target_ratio'], highCommissionInfo) ? highCommissionInfo.target_ratio : '--' }}%
                </span>
                <template v-if="dataInfo.cos_ratio < dataInfo.activity_cos_ratio && isJxGood">
                  <span class="fs24 c999 ml10 text-decoration-line-through"
                    >原{{
                      hasPath(['original_ratio'], highCommissionInfo) ? highCommissionInfo.original_ratio : '--'
                    }}%</span
                  >
                </template>
              </div>
            </div>
            <div v-else class="flex flex-direction-column">
              <div class="cff5628 fs24">
                <div v-if="isJxGood" class="flex align-items-center relative">
                  <span>带货佣金</span>
                  <img
                    v-if="getTimeDay <= 15 && getTimeDay >= 0"
                    src="@cdn?9f222b240c19"
                    class="w-24 h-24 ml8"
                    @click="onOpenPopup"
                  />
                  <div
                    v-if="isShowTimePop"
                    class="absolute time-pop nowrap fs24 c333 pt24 pl18 pr18 pb24 bg-f br16"
                  >
                    <div>高佣活动到期时间：{{ getTimeDayFunc(dataInfo.promotion_end_time) }}</div>
                    <div class="mt12">建议查看相似高佣，获取稳定收益</div>
                    <div class="flex justify-content-end align-items-center mt24">
                      <div class="mr32 fs24 font-weight-500 c999" @click="isShowTimePop = false">我知道了</div>
                      <div>
                        <u-button
                          type="primary"
                          color="#ff5628"
                          :custom-style="{
                            width: '192rpx',
                            height: '56rpx',
                            borderRadius: '8rpx',
                            fontWeight: '500',
                            fontSize: '24rpx'
                          }"
                          @click="onFuncButton()"
                          >查看相似高佣
                        </u-button>
                      </div>
                    </div>
                    <img src="@cdn?ef023a3f64de" class="w-22 h-13 absolute" style="bottom: -12rpx; left: 58rpx" />
                  </div>
                </div>
                <div v-else class="flex align-items-center c999 fs24 font-weight-400">
                  <div>公开佣金</div>
                </div>
              </div>
              <div class="cff5628 font-weight-600 mt8 fs36">
                <span class="num-font">
                  <template v-if="isJxGood">
                    {{
                      hasPath(['activity_cos_ratio'], dataInfo)
                        ? showCxActivityCosRatio(
                            dataInfo.score_status === 1 ? 'score_cos_ratio' : 'activity_cos_ratio'
                          )
                        : '--'
                    }}%
                  </template>
                  <div v-else class="c666 flex align-items-center">
                    <div>{{ hasPath(['cos_ratio'], dataInfo) ? showCxActivityCosRatio('cos_ratio') : '--' }}%</div>
                    <div class="ml8 cff5628 fs24 font-weight-400 flex align-items-cente" @click="openDialog">
                      找带货佣金
                      <u-icon name="arrow-right" size="24rpx" color="#FF5628" />
                    </div>
                  </div>
                </span>
                <template v-if="dataInfo.score_status === 1">
                  <ScoreTag :score="dataInfo.score" />
                  <br />
                </template>
                <template v-if="dataInfo.cos_ratio < dataInfo.activity_cos_ratio && isJxGood">
                  <span class="fs24 c999 ml4">公开</span>
                  <span class="fs24 c999 ml10"
                    >{{ hasPath(['cos_ratio'], dataInfo) ? showCxActivityCosRatio('cos_ratio') : '--' }}%</span
                  >
                </template>
              </div>
            </div>
            <div v-if="!isFromClipVideoGoods" class="flex flex-direction-column ml50">
              <span :class="[highCommissionInfo.join_group_count ? 'c666' : 'cff5628', 'fs-24']">预估佣金</span>
              <div class="cff5628 font-600 mt12 fs24 num-font">
                ¥
                <span v-if="highCommissionInfo.join_group_count" class="num-font fs36">
                  {{ computedMoney }}
                </span>
                <span v-else class="num-font fs36">
                  <template v-if="isJxGood">{{
                    hasPath(['activity_cos_fee'], dataInfo) ? showCxActivityCosFee('activity_cos_fee') : '--'
                  }}</template>
                  <template v-else>{{
                    hasPath(['cos_fee'], dataInfo) ? showCxActivityCosFee('cos_fee') : '--'
                  }}</template>
                </span>
              </div>
            </div>
          </div>
        </template>
        <div v-if="flowRewardInfo.has_flow_reward" class="pr-70" @click="onOpenInvestmentRewardPopup">
          <div class="flex items-center">
            <span class="text-24 text-#FF5628 mr-8">投流奖励</span>
            <img src="@cdn?47f857e7807d" class="w-8 h-12" />
          </div>
          <div class="mt-14">
            <span class="text-#FF5628 text-24 font-600 num-font mr-4">¥</span>
            <span class="text-#FF5628 text-36 num-font font-600">{{ flowRewardInfo.min_amount }}</span>
            <span class="ml-4 text-#FF5628 text-20">起</span>
          </div>
        </div>
        <div v-else class="fs26 c999">
          <template v-if="isWhiteUser">
            总销量 {{ hasPath(['sales'], dataInfo) ? getNumberShow(dataInfo.sales) : '--' }}
          </template>
          <template v-else>
            总销量 {{ hasPath(['sales_value'], dataInfo) ? dataInfo.sales_value : '--' }}
          </template>
        </div>
      </div>
      <div style="height: 2rpx; background: #f1f1f1" class="mt30 mb24"></div>
      <div v-if="isRelease" class="ellipsis-2 fs32 font-weight-600 c111 relative line-height-44">
        <div
          class="inline-flex items-center justify-center w-86 h-40 bg-#333 line-height-40 rounded-10 text-24 cfff absolute top-2"
        >
          Dou音
        </div>
        <span class="pl-94" @longpress="copy(hasPath(['title'], dataInfo) ? dataInfo.title : '--')">{{
          hasPath(['title'], dataInfo) ? dataInfo.title : '--'
        }}</span>
      </div>
      <div class="flex">
        <!--        <rich-text :nodes="nodesImgList"></rich-text>-->
        <mp-html :content="nodesImgList" :preview-img="false" @imgtap="onClickJumpLabel"></mp-html>
        <!--        <div v-for="(item, index) in dataInfo.tag_list" :key="index" class="mr-4 flex" @click="onClickJumpLabel(item)">-->
        <!--          <rich-text :nodes="nodesImg(item)"></rich-text>-->
        <!--        </div>-->
      </div>
      <div class="flex align-items-center justify-content-space-between">
        <span class="fs24 c666">
          到手价
          <span class="font-weight-bold c333 ml10"
            >¥<span class="num-font c333 font-weight-600 fs36">
              {{ isShowSensitivePrice ? goodPrice : '??.?' }}
            </span>
          </span>
        </span>
        <div class="flex align-items-center">
          <div class="fs24 c666">库存 {{ getNumberShow(stockNum) }}</div>
          <div
            v-if="isShowInventoryUpdate"
            class="ml-16 flex align-items-center text-#ff5628"
            @click="toUpdateProductInfo"
          >
            <div class="text-24">更新数据</div>
            <img src="@cdn?493aa9ccc93c" class="w-24 h-24 ml-4" />
          </div>
        </div>
        <div class="sku-button flex align-items-center justify-content-center pl20 pr10" @click="openSku">
          <span class="fs26 cff5628 mr8">规格</span>
          <u-icon name="arrow-right" size="24rpx" color="#FF5628" />
        </div>
      </div>
      <div class="flex mt46 align-items-center">
        <div style="border: 1rpx solid #979797; border-radius: 50%" @click="goShopDetail">
          <u--image
            :src="hasPath(['shop', 'shop_icon'], shopInfo) ? shopInfo.shop.shop_icon || '' : ''"
            width="42rpx"
            height="42rpx"
            radius="50%"
          ></u--image>
        </div>
        <div class="fs24 c666 ml10" @click="goShopDetail">
          {{ hasPath(['shop', 'shop_name'], shopInfo) ? shopInfo.shop.shop_name : '--' }}
        </div>
        <div style="width: 2rpx; height: 24rpx; background: #ddd" class="ml24 mr24"></div>
        <div class="fs24 c666" @click="onClickScore">商家体验分</div>
        <div class="ml8 mr6 font-weight-600 c333 fs26" @click="onClickScore">
          {{ hasPath(['shop', 'expr_score'], shopInfo) ? shopInfo.shop.expr_score.toFixed(2) : '--' }}
        </div>
        <div class="score-high fs20" :class="[isLevel(shopExprLevel)]" @click="onClickScore">
          {{ shopExprLevel }}
        </div>
      </div>
      <div v-if="dataInfo.recommend_reason" class="reason flex align-items-center pl20 mt32">
        <img src="@cdn?04413720afcc" style="width: 42rpx; height: 42rpx; border-radius: 50%" />
        <span class="fs24 ml18" style="color: #996734">{{
          hasPath(['recommend_reason'], dataInfo) ? dataInfo.recommend_reason : '--'
        }}</span>
      </div>
      <div v-if="!isFromClipVideoGoods" class="pt10 pb10">
        <u-button id="shareBtn" open-type="share" :custom-style="{ border: 'none' }">
          <img src="@cdn?f606cde29dd8" style="width: 32rpx; height: 32rpx" />
          <span class="c333 fs24 ml4">推荐给好友</span>
        </u-button>
      </div>
    </div>
    <spec-popup
      ref="specPopup"
      :product-id="dataInfo.product_id"
      :is-in-jx="isInJx"
      @showHandUpdate="showHandUpdate"
      @toUpdateProductInfo="toUpdateProductInfo"
    />
    <score-echart-popup ref="scoreEchartPopup" :chart-shop-data="shopInfo.charts"></score-echart-popup>
    <activity-time-popup ref="activityTimePopupRef"></activity-time-popup>
    <investment-reward-popup
      ref="investmentRewardPopupRef"
      @onAddShowcase="onAddShowcase"
      @onCopyLink="onCopyLink"
    ></investment-reward-popup>
    <copy-Link-popup ref="copyLinkPopupRef"></copy-Link-popup>
  </div>
</template>

<script>
import { hasPath, path, pluck } from 'ramda'
import { copyToClipboard, formatPenny, getNumberShow, formatTime, getNumberFloorShow } from '@/utils/tools'
import SpecPopup from './specPopup.vue'
import { DOUYIN } from '@/utils/env'
import ScoreEchartPopup from '../../shop/component/score-echart-popup'
import { reportWxEvent, trackEvent } from '../../../common/event'
import dayjs from 'dayjs'
import { gls, sls } from '../../../utils/storage'
import ActivityTimePopup from './popup/activity-time-popop'
import { todayday } from '../../../utils/date'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import InvestmentRewardPopup from './popup/investment-reward-popup.vue'
import { getFlowRewardInfo } from '../../../services/module/column'
import { onJumpLinkPage, getImageInfo, lastPageRoute } from '../../../utils/tools'
import MpHtml from './components/mp-html/mp-html.vue'
import { SOURCE_INVESTMENT_CARD, SOURCE_INVESTMENT_COPY } from '../../../utils/const/add-source'
import copyLinkPopup from '@/components/dy-link/copy-link-popup.vue'
import ScoreTag from './score-tag.vue'
import { isRelease } from '@/utils/env'

function getLevelByScore(score) {
  // 高，大于4.70
  // 中，大于4.40，小于等于4.70
  // 低，小于等于4.40
  if (score > 4.7) {
    return '高'
  } else if (score > 4.4) {
    return '中'
  } else {
    return '低'
  }
}
export default {
  name: 'DetailInfo',
  components: {
    MpHtml,
    InvestmentRewardPopup,
    ActivityTimePopup,
    ScoreEchartPopup,
    SpecPopup,
    copyLinkPopup,
    ScoreTag
  },
  props: {
    fromPage: {
      type: String,
      default: () => {
        return ''
      }
    },
    dataInfo: {
      type: Object,
      default: () => {
        return {}
      }
    },
    imageList: {
      type: Array,
      default: () => {
        return []
      }
    },
    cover: {
      type: String,
      default: () => {
        return ''
      }
    },
    shopInfo: {
      type: Object,
      default: () => {}
    },
    ins_mp: {
      type: Object,
      default: () => {}
    },
    media_user_id: {
      type: String,
      default: () => ''
    },
    isJxGood: {
      type: Boolean,
      default: () => true
    },
    isInJx: {
      type: Boolean,
      default: () => true
    },
    highCommissionInfo: {
      type: Object,
      default: () => {}
    },
    fromIndex: {
      type: [String, Number],
      default: () => 0
    }
  },
  data() {
    return {
      DOUYIN,
      loading: false,
      showHeader: false,
      currentNum: 0,
      isShowTimePop: false,
      flowRewardInfo: {},
      nodesImgList: '',
      isShowInventoryUpdate: 0,
      stockNum: 0,
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isWhiteUser', 'isShowSensitivePrice']),
    goodPrice() {
      const price = this.dataInfo?.activity_price || this.dataInfo?.price
      if (price) {
        return formatPenny(price)
      } else {
        return '--'
      }
    },
    // 来源：切片
    isFromClipVideoGoods() {
      return this.fromPage == 'clip_video_goods'
    },
    shopExprLevel() {
      if (this?.shopInfo?.shop?.expr_level) {
        return this.shopInfo.shop.expr_level
      } else if (this?.shopInfo?.shop?.expr_score) {
        // 高，大于4.70
        // 中，大于4.40，小于等于4.70
        // 低，小于等于4.40
        return getLevelByScore(this.shopInfo?.shop?.expr_score)
      } else {
        return '中'
      }
    },
    getTimeDay() {
      const start = dayjs().unix() * 1000
      const end = dayjs.unix(this.dataInfo.promotion_end_time)
      return end.diff(start, 'day')
    },
    beginDate() {
      const endTime = dayjs(`${todayday()[0]} 23:59:59`).valueOf()
      const startTime = dayjs().valueOf() // 获取当前时间的 dayjs 对象
      return endTime - startTime
    },
    computedMoney() {
      if (!this.highCommissionInfo?.target_ratio) {
        return 0
      }
      return Math.floor(((this.highCommissionInfo?.target_ratio - 0) * this.dataInfo?.activity_price) / 100) / 100
    }
  },
  watch: {
    dataInfo: {
      immediate: true,
      handler() {
        this.stockNum = this.dataInfo.stock_num || 0
        this.getInvestmentInfo()
        this.nodesImg()

        this.$nextTick(() => {
          this.$refs.specPopup.getSku()
        })
        // 4月18新增投流奖励埋点
        reportWxEvent('goodsdetail_view')
        trackEvent(
          'GoodsDetail',
          'View',
          '',
          JSON.stringify({
            activity_id: this.dataInfo?.activity_id,
            product_id: this.dataInfo?.product_id,
            product_label: (this.dataInfo?.tag_list ?? []).map((item) => item.name),
            dimension_id: (this.dataInfo?.biz_tag_arr ?? []).map((item) => item.dimension_id).join(',')
          })
        )
      }
    }
  },
  mounted() {
    if (!gls('isShowTimePop') && this.getTimeDay <= 15 && this.getTimeDay >= 0) {
      this.isShowTimePop = true
      sls('isShowTimePop', true)
    }
  },
  methods: {
    path,
    hasPath,
    getNumberShow,
    formatPenny,
    getNumberFloorShow,
    showCxActivityCosRatio(key = 'activity_cos_ratio') {
      // return this.dataInfo.is_demo === 1 ? '?? ' : getNumberFloorShow(this.dataInfo[key])
      return getNumberFloorShow(this.dataInfo[key])
    },
    showCxActivityCosFee(key = 'activity_cos_fee') {
      // return this.dataInfo.is_demo === 1 ? '?' : this.dataInfo[key] / 100
      return this.dataInfo[key] / 100
    },
    async getInvestmentInfo() {
      try {
        const {
          data: { data, message, code }
        } = await getFlowRewardInfo({
          product_id: this.dataInfo?.product_id
        })
        this.flowRewardInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    copy(text) {
      // this.$emit('copyText', text)
      this.$refs.copyLinkPopupRef.onOpen(text)
      // copyToClipboard(text, '标题已复制')
    },
    openDialog() {
      this.$emit('openDialog')
    },
    getShowHeader() {
      this.showHeader = true
    },
    loadImage() {
      this.loading = false
    },
    // 图片预览
    onClickImage(index) {
      uni.previewImage({
        urls: this.imageList,
        current: index
      })
    },
    isLevel(level) {
      if (!level) return
      let le
      switch (level) {
        case '高':
          le = 'cff1948 bg-ffdfe5'
          break
        case '中':
          le = 'cff7752'
          break
        case '低':
          le = 'c08bc86'
          break
        default:
          break
      }
      return le
    },
    openSku() {
      this.$refs.specPopup.onOpen(this.dataInfo)
    },
    goShopDetail() {
      trackEvent('GoodsDetail', 'Click', 'LookGoodsDetail')
      // if (!this.token) {
      //   cmmRoutes.nav2_login()
      //   return
      // }
      const {
        shop: { shop_id }
      } = this.shopInfo
      uni.navigateTo({
        url: '/pagesA/shop/detail?shop_id=' + shop_id
      })
    },
    onClickScore() {
      this.$refs.scoreEchartPopup.onOpen()
    },
    onFuncButton() {
      uni.navigateTo({
        url: `/pagesA/goods/similar?product_id=${this.dataInfo.product_id}`
      })
      this.isShowTimePop = false
    },
    getTimeDayFunc(promotion_end_time) {
      return formatTime(promotion_end_time * 1000, 'YYYY-MM-DD') + `，剩余${this.getTimeDay}天`
    },
    onOpenPopup() {
      this.$refs.activityTimePopupRef.onOpen({
        day: this.getTimeDay,
        date: formatTime(this.dataInfo.promotion_end_time * 1000, 'YYYY-MM-DD'),
        product_id: this.dataInfo.product_id
      })
    },
    onJumpComission() {
      uni.navigateTo({
        url: '/pagesA/welfare/highCommissionGroup'
      })
    },
    onOpenInvestmentRewardPopup() {
      reportWxEvent('goodsdetail_click_flowreward')
      trackEvent('GoodsDetail', 'Click', 'FlowReward')
      this.$refs.investmentRewardPopupRef.onOpen(this.dataInfo, this.flowRewardInfo)
    },
    onAddShowcase(SOURCE_INVESTMENT_CARD) {
      reportWxEvent('flowreward_click_addshowcase')
      trackEvent(
        'FlowReward',
        'Click',
        'AddShowcase',
        JSON.stringify({
          refer_url: lastPageRoute(),
          resource: this.fromIndex,
          match_id: this.dataInfo.match_id,
          ab_test: this.dataInfo.ab_test,
          product_id: this.dataInfo?.product_id,
          product_label: (this.dataInfo?.tag_list ?? []).map((item) => item.name),
          dimension_id: (this.dataInfo?.biz_tag_arr ?? []).map((item) => item.dimension_id).join(',')
        })
      )
      this.$emit('onAddShowcase', false, SOURCE_INVESTMENT_CARD)
    },
    onClickJumpLabel(item) {
      const { is_link, link_url_mini } = this.dataInfo.tag_list[item.i - 0]
      if (is_link) {
        onJumpLinkPage(link_url_mini)
      }
    },
    async isWidthImg(item) {
      const link = item.is_link ? item.link_img : item.img
      const { width, height } = await this.getImageInfo(link)
      return `<img src="${item.is_link ? item.link_img : item.img}" class="w-${width} h-${height}" />`
    },
    async nodesImg() {
      for (const item of this.dataInfo.tag_list ?? []) {
        const link = item.is_link ? item.link_img : item.img
        const { width, height } = await getImageInfo(link)
        const x = (width * 14) / height
        // this.nodesImgList.push({
        //   name: 'img',
        //   attrs: {
        //     class: item.link_url_mini,
        //     is_link: item.is_link,
        //     link_url_mini: item.link_url_mini,
        //     src: item.is_link ? item.link_img : item.img,
        //     style: `width: ${x}px;height: 14px;margin-right: 4px`
        //   }
        // })
        this.nodesImgList =
          this.nodesImgList +
          `<img src="${
            item.is_link ? item.link_img : item.img
          }" style="width: ${x}px;height: 14px;margin-right: 4px" onClick="onClickJumpLabel(item)" />`
      }
    },
    onCopyLink(SOURCE_INVESTMENT_COPY) {
      reportWxEvent('flowreward_click_copylink')
      trackEvent(
        'FlowReward',
        'Click',
        'CopyLink',
        JSON.stringify({
          refer_url: lastPageRoute(),
          resource: this.fromIndex,
          match_id: this.dataInfo.match_id,
          ab_test: this.dataInfo.ab_test,
          product_id: this.dataInfo?.product_id,
          product_label: (this.dataInfo?.tag_list ?? []).map((item) => item.name),
          dimension_id: (this.dataInfo?.biz_tag_arr ?? []).map((item) => item.dimension_id).join(',')
        })
      )
      this.$emit('onCopyLink', SOURCE_INVESTMENT_COPY)
    },
    showHandUpdate(data) {
      this.isShowInventoryUpdate = data.show_hand_update
      this.stockNum = data.total_stock_num
    },
    toUpdateProductInfo() {
      this.$emit('toUpdateProductInfo')
    }
  }
}
</script>

<style lang="scss" scoped>
.page-imgae-cover {
  position: absolute;
  top: 0;
  z-index: 1000;
  width: 100%;
  height: 750rpx;
}

.page-imgae-none {
  position: absolute;
  top: 0;
  z-index: 100;
  display: none;
  width: 100%;
  height: 750rpx;
}

.sku-button {
  height: 50rpx;
  border: 2rpx solid #ffb09b;
  border-radius: 16rpx;
}

.score-high {
  width: 32rpx;
  height: 32rpx;
  line-height: 32rpx;
  color: #ff194b;
  text-align: center;
  background: #ffdfe5;
  border-radius: 8rpx;
}

.reason {
  height: 66rpx;
  background: #fff5d6;
  border-radius: 16rpx;
}

.bg-ffdfe5 {
  background: #ffdfe5;
}

.cff1948 {
  color: #ff194b;
}

.top-instool {
  position: absolute;
  top: 632rpx;
  left: 24rpx;
  z-index: 10;
  // height: 100rpx;
  background: rgb(32 32 32 / 82%);
  border-radius: 50rpx;
}

.indicator-num {
  width: 100rpx;
  padding: 2px 0;
  background-color: rgb(0 0 0 / 35%);
  border-radius: 100px;
  justify-content: center;
  @include flex;

  &__text {
    font-size: 26rpx;
    font-weight: bold;
    color: #fff;
  }
}

.time-pop {
  bottom: 40rpx;
  left: 44rpx;
  //background: url('~@cdn?15bd520c7e26') no-repeat;
  //background-size: 100% auto;
  border: 2rpx solid #e5e5e5;
}
</style>
