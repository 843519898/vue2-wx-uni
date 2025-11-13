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
    <div class="bg-f pt-30 pb-0 px-24 rounded-24 mx-22 mb-24 mt-18 relative z-10">
      <div class="flex justify-content-space-between align-items-center">
        <div class="flex">
          <div class="flex flex-direction-column">
            <div class="cff5628 fs24">
              <div v-if="isJxGood" class="flex align-items-center relative">
                <span>蝉选高佣</span>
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
                      ? showCxActivityCosRatio('activity_cos_ratio')
                      : '--'
                  }}%
                </template>
                <div v-else class="c666 flex align-items-center">
                  <div>{{ hasPath(['cos_ratio'], dataInfo) ? showCxActivityCosRatio('cos_ratio') : '--' }}%</div>
                </div>
              </span>
              <template v-if="dataInfo.cos_ratio < dataInfo.activity_cos_ratio && isJxGood">
                <span class="fs24 c86909C ml4 font-weight-400">公开佣金</span>
                <span class="fs24 c86909C ml10 font-weight-400"
                  >{{ hasPath(['cos_ratio'], dataInfo) ? showCxActivityCosRatio('cos_ratio') : '--' }}%</span
                >
              </template>
            </div>
          </div>
          <div class="flex flex-direction-column ml50">
            <span class="cff5628 fs-24">预估每单赚</span>
            <div class="cff5628 font-600 mt8 fs24 num-font">
              ¥
              <span class="num-font fs36">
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
        <!-- <div class="fs26 c999">
          总销量 {{ hasPath(['sales'], dataInfo) ? getNumberShow(dataInfo.sales) : '--' }}
        </div> -->
      </div>
      <div style="height: 2rpx; background: #f1f1f1" class="mt18 mb24"></div>
      <div class="ellipsis-2 fs32 font-weight-600 c111 relative line-height-44">
        <div
          class="inline-flex items-center justify-center w-88 h-40 bg-#333 line-height-40 rounded-10 text-24 cfff absolute top-2"
        >
          小红书
        </div>
        <span class="pl-96" @longpress="copy(hasPath(['title'], dataInfo) ? dataInfo.title : '--')">{{
          hasPath(['title'], dataInfo) ? dataInfo.title : '--'
        }}</span>
      </div>
      <div class="flex align-items-center justify-content-space-between">
        <div class="flex items-center">
          <span class="fs24 c666">
            到手价
            <span class="font-weight-bold c333 ml10"
              >¥<span class="num-font c333 font-weight-600 fs36">
                {{ goodPrice }}
              </span>
            </span>
          </span>
          <div class="flex align-items-center ml-20">
            <div class="fs24 c666">库存 {{ stockNum ? getNumberShow(stockNum) : '--' }}</div>
            <div
              v-if="isShowInventoryUpdate"
              class="ml-16 flex align-items-center text-#ff5628"
              @click="toUpdateProductInfo"
            >
              <div class="text-24">更新数据</div>
              <img src="@cdn?493aa9ccc93c" class="w-24 h-24 ml-4" />
            </div>
          </div>
        </div>

        <div class="sku-button flex align-items-center justify-content-center px-16" @click="openSku">
          <span class="fs26 cff5628 mr8">规格</span>
          <img src="@cdn?bbb48f09b4b9" class="w-12 h-20" />
        </div>
      </div>
      <div style="height: 2rpx; background: #f1f1f1" class="mt20 mb24"></div>
      <div class="flex justify-between pb-24 items-center">
        <div class="flex align-items-center">
          <div v-if="shopInfo.shop_avatar" style="border: 1rpx solid #979797; border-radius: 50%">
            <u--image :src="shopInfo.shop_avatar" width="40rpx" height="40rpx" radius="50%"></u--image>
          </div>
          <img v-else src="@cdn?ef131fa2ded5" class="w-40 h-40" />
          <div class="fs24 c666 ml10">
            {{
              hasPath(['shop_name'], shopInfo)
                ? shopInfo.shop_name.length > 9
                  ? isInApp
                    ? shopInfo.shop_name.slice(0, 9) + '...'
                    : shopInfo.shop_name
                  : shopInfo.shop_name
                : '--'
            }}
          </div>
          <div style="width: 2rpx; height: 24rpx; background: #ddd" class="mx-10"></div>
          <div class="fs24 c666">店铺分</div>
          <div class="ml8 mr6 font-weight-600 c333 fs26">
            {{ hasPath(['expr_score'], shopInfo) ? shopInfo.expr_score.toFixed(2) : '--' }}
          </div>
          <div class="score-high fs20" :class="[isLevel(shopExprLevel)]">
            {{ shopExprLevel }}
          </div>
        </div>
        <div class="share-btn-wrapper">
          <!-- #ifdef H5 -->
          <u-button
            v-if="isInApp"
            id="shareBtn"
            :custom-style="{
              border: 'none',
              height: 'auto',
              padding: '2rpx',
              width: 'fit-content',
              minWidth: 'auto',
              background: 'transparent'
            }"
            @click="onClickShare"
          >
            <div class="share-content ml-10">
              <span class="c333 fs24">推荐给朋友</span>
              <img src="@cdn?d7450319e8d0" class="share-icon" />
            </div>
          </u-button>
          <!-- #endif -->
          <!-- #ifdef MP-WEIXIN -->
          <u-button
            id="shareBtn"
            open-type="share"
            :custom-style="{
              border: 'none',
              height: 'auto',
              padding: '2rpx',
              width: 'fit-content',
              minWidth: 'auto',
              background: 'transparent'
            }"
          >
            <div class="share-content ml-10">
              <span class="c333 fs24">推荐给朋友</span>
              <img src="@cdn?d7450319e8d0" class="share-icon" />
            </div>
          </u-button>
          <!-- #endif -->
        </div>
      </div>

      <div v-if="dataInfo.recommend_reason" class="reason flex align-items-center pl20 mt32">
        <img src="@cdn?04413720afcc" style="width: 42rpx; height: 42rpx; border-radius: 50%" />
        <span class="fs24 ml18" style="color: #996734">{{
          hasPath(['recommend_reason'], dataInfo) ? dataInfo.recommend_reason : '--'
        }}</span>
      </div>
    </div>
    <spec-popup
      ref="specPopup"
      :product-id="dataInfo.product_id"
      :is-in-jx="isInJx"
      @showHandUpdate="showHandUpdate"
      @toUpdateProductInfo="toUpdateProductInfo"
      @on-sku-selected="handleSkuSelected"
    />
    <copy-Link-popup ref="copyLinkPopupRef"></copy-Link-popup>
  </div>
</template>

<script>
import Vue from 'vue'
import { hasPath } from 'ramda'
import { getNumberShow, formatTime, getNumberFloorShow } from '@/utils/tools'
import SpecPopup from './specPopup.vue'
import copyLinkPopup from '@/components/dy-link/copy-link-popup.vue'
import { throttle } from '@/utils/tools'
import { webShareClick, copy2Clipboard } from '@/utils/js-bridge'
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
  components: { SpecPopup, copyLinkPopup },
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
    isJxGood: {
      type: Boolean,
      default: () => true
    },
    isInJx: {
      type: Boolean,
      default: () => true
    },
    fromIndex: {
      type: [String, Number],
      default: () => 0
    }
  },
  data() {
    return {
      loading: false,
      showHeader: false,
      currentNum: 0,
      flowRewardInfo: {},
      isShowInventoryUpdate: 0,
      stockNum: 0,
      isInApp: Vue.prototype.isInApp
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    goodPrice() {
      return this.dataInfo?.activity_price || this.dataInfo?.price || '--'
    },
    shopExprLevel() {
      if (this?.shopInfo?.product_serv_level) {
        return this.shopInfo.product_serv_level
      } else if (this?.shopInfo?.expr_score) {
        // 高，大于4.70
        // 中，大于4.40，小于等于4.70
        // 低，小于等于4.40
        return getLevelByScore(this.shopInfo.expr_score)
      } else {
        return '中'
      }
    }
  },
  watch: {
    dataInfo: {
      handler() {
        if (this.dataInfo.stock_num) {
          this.stockNum = this.dataInfo.stock_num
        }

        if (!this.isLoadSku && this.dataInfo.product_id) {
          this.isLoadSku = true
          this.$nextTick(() => {
            this.$refs.specPopup.getSku()
          })
        }
      },
      immediate: true
    }
  },
  methods: {
    hasPath,
    getNumberShow,
    getNumberFloorShow,
    showCxActivityCosRatio(key = 'activity_cos_ratio') {
      return this.dataInfo.is_demo === 1 ? '?? ' : getNumberFloorShow(this.dataInfo[key])
    },
    showCxActivityCosFee(key = 'activity_cos_fee') {
      return this.dataInfo.is_demo === 1 ? '?' : this.dataInfo[key]
    },
    copy(text) {
      // #ifdef H5
      copy2Clipboard(text, this.isInApp)
      // #endif
      // #ifdef MP-WEIXIN
      this.$refs.copyLinkPopupRef.onOpen(text)
      // #endif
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
    showHandUpdate(data) {
      this.isShowInventoryUpdate = data.show_hand_update
      // this.stockNum = data.total_stock_num
    },
    toUpdateProductInfo() {
      this.$emit('toUpdateProductInfo')
    },
    handleSkuSelected({ skuId }) {
      console.log('选中的skuId：', skuId)
      this.$emit('on-sku-selected', { skuId })
    },
    onClickShare: throttle(function () {
      webShareClick()
    }, 1000)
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
  height: 48rpx;
  border: 2rpx solid #ffb09b;
  border-radius: 12rpx;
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

.share-btn-wrapper {
  display: inline-flex;

  :deep(.u-button) {
    min-width: auto !important;
  }
}

.share-content {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
}

.share-icon {
  width: 32rpx;
  height: 32rpx;
  margin-left: 8rpx;
}
</style>
