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
    <div class="details-card" style="padding-bottom: 0; margin-top: 20rpx">
      <div class="flex justify-content-space-between align-items-center">
        <!-- 切片商品kol专属佣金 -->
        <span class="cff5628 fs24 mr8">佣金率</span>
        <span class="num-font cff5628 font-600">
          {{ hasPath(['cos_ratio'], dataInfo) ? dataInfo.cos_ratio : '--' }}%
        </span>
        <div class="flex-1"></div>

        <div v-if="isWhiteUser" class="fs26 c999">
          总销量 {{ hasPath(['sales'], dataInfo) ? getNumberShow(dataInfo.sales) : '--' }}
        </div>
        <div v-else class="fs26 c999">总销量 {{ dataInfo.sales_value || '--' }}</div>
      </div>
      <div style="height: 2rpx; background: #f1f1f1" class="mt30 mb24"></div>
      <div class="ellipsis-2 fs32 font-weight-600 c333">
        <div style="display: inline-block">
          <img
            v-if="dataInfo.presell_type === 1"
            src="@cdn?4d8226673b6e"
            style="top: 8rpx; width: 60rpx; height: 36rpx"
            class="relative mr8 br4"
          />
          <img
            v-if="dataInfo.has_douyin_goods_tag"
            src="@cdn?3e96d2f563de"
            style="top: 8rpx; width: 94rpx; height: 36rpx"
            class="relative mr8"
          />
          <img
            v-if="dataInfo.is_assured"
            src="@cdn?fdc0993a4a5e"
            style="top: 8rpx; width: 100rpx; height: 36rpx"
            class="relative mr8"
          />
          <img
            v-if="dataInfo.has_shop_brand_tag"
            src="@cdn?11e0a767e883"
            style="top: 8rpx; width: 58rpx; height: 36rpx"
            class="relative mr8"
          />
        </div>
        <span @longpress="copy(hasPath(['title'], dataInfo) ? dataInfo.title : '--')">{{
          hasPath(['title'], dataInfo) ? dataInfo.title : '--'
        }}</span>
      </div>
      <div class="flex align-items-center justify-content-space-between mt16">
        <span class="fs24 c666">
          到手价
          <span class="font-weight-bold c333 ml10"
            >¥<span class="num-font c333 font-weight-600 fs36">
              {{
                isShowSensitivePrice
                  ? dataInfo && hasPath(dataInfo, 'price')
                    ? formatPenny(dataInfo.price)
                    : '-'
                  : '??.?'
              }}
            </span>
          </span>
        </span>
        <div class="fs24 c666">库存 {{ getNumberShow(dataInfo.stock_num) }}</div>
        <div class="sku-button flex align-items-center justify-content-center pl20 pr10" @click="openSku">
          <span class="fs26 cff5628 mr8">规格</span>
          <u-icon name="arrow-right" size="24rpx" color="#FF5628" />
        </div>
      </div>
      <div class="flex mt46 align-items-center">
        <div style="border: 1rpx solid #979797; border-radius: 50%" @click="goShopDetail">
          <u--image
            :src="hasPath(['shop', 'shop_icon'], shopInfo) ? shopInfo.shop.shop_icon : ''"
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
    </div>
    <spec-popup ref="specPopup" :product_id="dataInfo.product_id" :is-in-jx="isInJx" />
    <score-echart-popup ref="scoreEchartPopup" :chart-shop-data="shopInfo.charts"></score-echart-popup>
    <activity-time-popup ref="activityTimePopupRef"></activity-time-popup>
  </div>
</template>

<script>
import { hasPath, path } from 'ramda'
import { formatPenny, formatTime, getNumberShow } from '@/utils/tools'
import SpecPopup from './spec-popup.vue'
import { DOUYIN, isRelease } from '@/utils/env'
import ScoreEchartPopup from './popup/score-echart-popup'
import { trackEvent } from '@/common/event'
import dayjs from 'dayjs'
import { gls, sls } from '@/utils/storage'
import ActivityTimePopup from './popup/activity-time-popop'
import { mapGetters } from 'vuex'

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
  components: { ActivityTimePopup, ScoreEchartPopup, SpecPopup },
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
    }
  },
  data() {
    return {
      isRelease,
      DOUYIN,
      loading: false,
      showHeader: false,
      currentNum: 0,
      isShowTimePop: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'isWhiteUser', 'isShowSensitivePrice']),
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
    copy(text) {
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(text),
          envVersion: require('@/../get-version-env')()
        })
      } catch (e) {
        console.log(e)
      }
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
