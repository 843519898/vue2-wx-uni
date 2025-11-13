<template>
  <div>
    <div v-if="isShowItem" :id="`hot-talent-item${index}`" class="ml24 mr24 mb24 br24 bg-f p24">
      <template v-if="appear || ALWAYS_SHOW">
        <div class="flex-between" @click.stop="onClickReport(2)">
          <div class="fs28 c666">{{ formatDate }}</div>
          <div class="flex flex-direction-column align-items-end">
            <div class="fs32 c333 font-weight-500">{{ item.amount_text }}</div>
            <div class="fs24 c999">总销售额</div>
          </div>
        </div>
        <u-line v-if="item.live_amount_percent > 0" margin="24rpx 0 24rpx 0" color="#EBEDF0"></u-line>
        <div
          v-if="item.live_amount_percent > 0"
          class="flex-between"
          @click.stop="onClickReport(0, item.ing_live_id)"
        >
          <div>
            <div class="num-font fs44 c333">{{ Math.round(item.live_amount_percent * 100) }}%</div>
            <div class="c999 fs24">出自<span class="cff5628 ml10">直播</span></div>
          </div>
          <div class="flex-center">
            <div class="flex">
              <div
                v-for="(i, idx) in take(3)(item.live_products)"
                :key="idx"
                class="ml12 relative"
                @click.stop="onClickDetail(i)"
              >
                <u--image
                  fade
                  :src="i.cover | cdnImgResize(40)"
                  width="76rpx"
                  height="76rpx"
                  radius="10rpx"
                ></u--image>
                <img
                  v-if="idx === 0"
                  :src="require('@cdn?c1a770a2ba4a')"
                  class="absolute l0"
                  style="top: 48rpx; width: 76rpx; height: 28rpx"
                />
              </div>
            </div>
            <div v-if="item.has_ing_live" class="c999 fs24 flex-center ml16" style="color: #ff0092">
              <span class="mr8">直播中</span>
              <div class="relative" style="bottom: -2rpx">
                <div class="bar bar1 br4"></div>
                <div class="bar bar2 br4"></div>
                <div class="bar bar3 br4"></div>
              </div>
            </div>
            <div v-else class="c999 fs24 ml40">等{{ item.live_products.length }}款</div>
            <img src="@cdn?16f0923097e6" style="width: 44rpx; height: 44rpx" />
          </div>
        </div>
        <u-line v-if="item.aweme_amount_percent > 0" margin="24rpx 0 24rpx 0" color="#EBEDF0"></u-line>
        <div v-if="item.aweme_amount_percent > 0" class="flex-between" @click.stop="onClickReport(1)">
          <div>
            <div class="num-font fs44 c333">{{ Math.round(item.aweme_amount_percent * 100) }}%</div>
            <div class="c999 fs24">出自<span class="cff5628 ml10">短视频</span></div>
          </div>
          <div class="flex-center">
            <div class="flex">
              <div
                v-for="(i, idx) in take(3)(item.aweme_products)"
                :key="idx"
                class="ml12 relative"
                @click.stop="onClickDetail(i)"
              >
                <u--image
                  fade
                  :src="i.cover | cdnImgResize(40)"
                  width="76rpx"
                  height="76rpx"
                  radius="10rpx"
                ></u--image>
                <img
                  v-if="idx === 0"
                  :src="require('@cdn?c1a770a2ba4a')"
                  class="absolute l0"
                  style="top: 48rpx; width: 76rpx; height: 28rpx"
                />
              </div>
            </div>
            <div class="c999 fs24 ml40">等{{ item.aweme_products.length }}款</div>
            <img src="@cdn?16f0923097e6" style="width: 44rpx; height: 44rpx" />
          </div>
        </div>
      </template>
      <template v-else>
        <div>
          <div>
            <div class="flex align-items-center">
              <div style="width: 48rpx; height: 48rpx; border-radius: 50%" class="bg-EB br8"></div>
              <div style="height: 48rpx" class="flex-1 ml24 bg-EB"></div>
            </div>
            <div class="mt24 flex border-bottom-1 pb32">
              <div style="width: 144rpx; height: 144rpx" class="br20 bg-EB flex-shrink-0"></div>
              <div class="flex flex-direction-column flex-1 justify-content-space-between ml24">
                <div class="flex-1">
                  <div style="height: 48rpx" class="bg-EB br8"></div>
                </div>
                <div class="flex justify-content-space-between">
                  <div class="c333">
                    <div style="width: 200rpx; height: 48rpx" class="bg-EB br8"></div>
                  </div>
                  <div class="br8">
                    <div style="width: 200rpx; height: 48rpx" class="bg-EB br8"></div>
                  </div>
                </div>
              </div>
            </div>
            <div style="height: 50rpx" class="bg-EB br8 mt32"></div>
            <div style="height: 50rpx" class="bg-EB br8 mt24"></div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { formatTime, getNumberShow } from '@/utils/tools'
import { take } from 'ramda'
import { getWeekDate, lastNDay, todayday } from '@/utils/date'
import { cmmRoutes } from '@/routes'
import { FROM_INDEX_SELL_GOODS_HEAD } from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import { SOURCE_POSITION_DING_TO_CARD, SOURCE_POSITION_DING_TO_DETAIL } from '@/utils/source-point/const'

const IntersectionObserverMap = new Map()
const CountIntersectionObserverMap = new Map()
const WAIT_SECONDS = 0.3 * 1000

export default {
  name: 'HotTalentItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: () => 0
    },
    author_id: {
      type: String,
      default: () => ''
    },
    dateCurrent: {
      type: Number,
      default: () => 0
    }
  },
  data() {
    return {
      ALWAYS_SHOW: true,
      obInstance: null,
      appear: false,
      showCount: false,
      loading: true,
      appearTimer: null,
      disappearTimer: null
    }
  },
  computed: {
    formatDate() {
      const week = {
        0: '周日',
        1: '周一',
        2: '周二',
        3: '周三',
        4: '周四',
        5: '周五',
        6: '周六'
      }
      if (this.dateCurrent === 0) {
        if (this.item.start_date === todayday()[0]) {
          return `今日（${formatTime(new Date(), 'HH:mm')}更新）`
        } else if (this.item.start_date === lastNDay(1)[0]) {
          return `昨日（${week[new Date(this.item.start_date).getDay()]}）`
        } else {
          return formatTime(this.item.start_date, 'M.DD')
        }
      } else {
        const arr1 = JSON.stringify([this.item.start_date, this.item.end_date])
        if (arr1 === JSON.stringify([getWeekDate({ baselineDate: new Date() })[0], todayday()[0]])) {
          return `本周（${week[new Date().getDay()]}${formatTime(new Date(), 'HH:mm')}更新）`
        } else if (arr1 === JSON.stringify(getWeekDate({ baselineDate: new Date(), range: -7 }))) {
          return `上周（${formatTime(this.item.start_date, 'MM.DD')}-${formatTime(this.item.end_date, 'MM.DD')}）`
        } else if (this.item.start_date === this.item.end_date) {
          return formatTime(this.item.start_date, 'MM.DD')
        } else {
          return formatTime(this.item.start_date, 'MM.DD') + '-' + formatTime(this.item.end_date, 'MM.DD')
        }
      }
    },
    isShowItem() {
      return this.item.live_amount_percent > 0 || this.item.aweme_amount_percent > 0
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (IntersectionObserverMap.has(this.item)) {
        return
      }
      const obInstance = this.createIntersectionObserver()
      IntersectionObserverMap.set(this.item, obInstance)
      obInstance.relativeToViewport({ bottom: 600, top: 600 }).observe(`#hot-talent-item${this.index}`, (res) => {
        if (res.intersectionRatio > 0) {
          trackEvent('FocusExplosiveProducts', 'View', 'FocusExplosiveProducts', '')
          reportWxEvent('focusexplosiveproducts_view_focusexplosiveproducts')
          if (this.disappearTimer) {
            clearTimeout(this.disappearTimer)
          }
          if (!this.appear) {
            // 等卡片停留在视口一定的时间后再渲染，有助于提升快速滑动时的性能
            this.appearTimer = setTimeout(() => {
              this.appear = true
            }, WAIT_SECONDS)
          }
        } else {
          if (this.appearTimer) {
            clearTimeout(this.appearTimer)
          }
          // 等卡片停留在视口一定的时间后再销毁，有助于提升快速滑动时的性能
          this.disappearTimer = setTimeout(() => {
            this.appear = false
          }, WAIT_SECONDS)
        }
        // if (res.intersectionRatio > 0 && !this.appear) {
        //   this.appear = true
        // } else if (!res.intersectionRatio > 0 && this.appear) {
        //   this.appear = false
        // }
      })
    })
    // #ifdef APP-PLUS || H5
    this.appear = true
    this.showCount = true
    // #endif
  },
  beforeDestroy() {
    const observer = IntersectionObserverMap.get(this.item)
    observer?.disconnect()
    IntersectionObserverMap.delete(this.item)

    const observer2 = CountIntersectionObserverMap.get(this.item)
    observer2?.disconnect()
    CountIntersectionObserverMap.delete(this.item)

    if (this.appearTimer) {
      clearTimeout(this.appearTimer)
    }
    if (this.disappearTimer) {
      clearTimeout(this.disappearTimer)
    }
  },
  methods: {
    getNumberShow,
    take,
    onClickReport(currentTabs = 0, live_id = 0) {
      trackEvent('FocusExplosiveProductsBulletin', 'Click', do {
        if (currentTabs === 0) {
          ;('SimpleCardLiveDetails')
        } else if (currentTabs === 1) {
          ;('SimpleCardVideoDetails')
        } else {
          ;('SimpleCardProductsDetails')
        }
      })
      reportWxEvent(do {
        if (currentTabs === 0) {
          ;('focusexplosiveproductsbulletin_click_simplecardlivedetails')
        } else if (currentTabs === 1) {
          ;('focusexplosiveproductsbulletin_click_simplecardvideodetails')
        } else {
          ;('focusexplosiveproductsbulletin_click_simplecardproductsdetails')
        }
      })
      const params = live_id ? `&live_id=${live_id}` : ''
      uni.navigateTo({
        url: `/pagesC/talent/briefReport?source_position=${SOURCE_POSITION_DING_TO_CARD}&author_id=${this.author_id}&currentTabs=${currentTabs}&start_date=${this.item.start_date}&end_date=${this.item.end_date}${params}`
      })
    },
    onClickDetail(i) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: i.product_id,
          from_index: FROM_INDEX_SELL_GOODS_HEAD,
          source_position: SOURCE_POSITION_DING_TO_DETAIL
        },
        {
          cover: i.cover ?? ''
        }
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.bar {
  display: inline-block;
  width: 4rpx;
  height: 16rpx;
  background: #ff0092;
  border-top-right-radius: 20rpx;
  border-top-left-radius: 20rpx;
  animation: loader8913 2s linear infinite;
  transform-origin: bottom center;
}

.bar1 {
  margin-left: 4rpx;
  animation-delay: 0.3s;
}

.bar2 {
  margin-left: 4rpx;
  animation-delay: 0.6s;
}

.bar3 {
  margin-left: 4rpx;
  animation-delay: 0.9s;
}

@keyframes loader8913 {
  0% {
    transform: scaleY(0.07);
  }

  50% {
    transform: scaleY(1);
  }

  100% {
    transform: scaleY(0.07);
  }
}
</style>
