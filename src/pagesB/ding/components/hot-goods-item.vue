<template>
  <div
    :id="`hot-good-item${item.product_id}`"
    class="hot-good-item ml24 mr24 mb24 br24 bg-f flex flex-direction-column justify-content-center"
    @click="onClickDetail"
  >
    <template v-if="appear">
      <div class="p24">
        <div class="flex-between">
          <div class="flex align-items-center" @click.stop="onClickAvatar(item)">
            <div class="relative" style="width: 48rpx; height: 48rpx">
              <img :src="item.avatar" style="width: 48rpx; height: 48rpx; border-radius: 50%" />
            </div>
            <span class="c333 fs24 ml8">{{ item.nickname }}</span>
            <div v-if="showRoomStatus" class="flex-shrink-0 flex align-items-center">
              <div style="height: 32rpx; background: #e63795" class="flex-center pt5 pb5 br8 pl10 pr10 ml16">
                <div class="cfff fs16 font-weight-500">直播中</div>
                <div class="relative" style="bottom: 4rpx">
                  <div class="bar bar1 br4"></div>
                  <div class="bar bar2 br4"></div>
                  <div class="bar bar3 br4"></div>
                </div>
              </div>
            </div>
          </div>
          <img src="@cdn?bc2665b098f9" style="width: 48rpx; height: 48rpx" @click.stop="onClickBoom" />
        </div>
        <div class="mt24 flex border-bottom-1 pb32" style="border-bottom: 2rpx solid #ebedf0">
          <u--image
            :src="(item.product_cover || goodsDetail.product_cover) | cdnImgResize(120)"
            width="120rpx"
            height="120rpx"
            radius="10rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="flex flex-direction-column flex-1 justify-content-space-between ml24">
            <div class="ellipsis-1 font-weight-500 c333 fs28">{{ item.title }}</div>
            <div class="flex align-items-center">
              <span class="fs24 c999 ml8">¥</span>
              <span class="fs24 c999">{{ isShowSensitivePrice ? item.price / 100 : '??.?' }}</span>
              <span class="fs24 cff5628 ml20">
                {{ (item.jx_status || goodsDetail.jx_status) === 2 ? '带货佣金' : '公开佣金'
                }}{{ item.activity_cos_ratio }}%
              </span>
            </div>
          </div>
        </div>
        <div class="flex justify-content-center align-items-center mt32">
          <div class="flex flex-direction-column flex-shrink-0 relative" style="width: 290rpx">
            <span class="fs24 c999">单日销量</span>
            <div class="fs44 c333 font-weight-600 mt4">
              <div v-if="!isWhiteUser" class="text-36">
                {{ item.sales_count_value }}
              </div>
              <template v-else>
                <div v-if="!shouldAutoCount || !showCount || item.sales_count < 1000">
                  <div class="num-font font-weight-600 fs40 c333">
                    {{ computedNumberSale }}
                    <span>{{ isNumberType(item.sales_count) }}</span>
                  </div>
                </div>
                <template v-else>
                  <u-count-to
                    ref="uCountTo"
                    :start-val="0"
                    :end-val="computedNumberSale"
                    separator=","
                    :font-size="18"
                    :decimals="isNumberType(item.sales_count) === 'k' ? 0 : 1"
                    color="#333333"
                  />
                  <span>{{ isNumberType(item.sales_count) }}</span>
                </template>
              </template>
            </div>
            <!--            <div v-if="item.pre_volume" style="color: #babbbc" class="fs20">-->
            <!--              2小时内<span class="ml8" style="color: #ff284c"-->
            <!--                ><span v-if="item.pre_volume > 0">+</span>{{ getNumberShow(item.pre_volume, false) }}</span-->
            <!--              >-->
            <!--            </div>-->
            <!--            <div v-else-if="item.comp_pre_day_volume" style="color: #babbbc" class="fs20">-->
            <!--              较上一日<span class="ml8" style="color: #ff284c"-->
            <!--                ><span v-if="item.comp_pre_day_volume > 0">+</span-->
            <!--                >{{ getNumberShow(item.comp_pre_day_volume, false) }}</span-->
            <!--              >-->
            <!--            </div>-->
          </div>
          <div class="flex flex-direction-column flex-1 relative">
            <span class="fs28 c999">单日销售额</span>
            <div class="fs44 c333 font-weight-600 mt4">
              <div v-if="!isWhiteUser" class="text-36">{{ item.sales_amount_value }}</div>
              <template v-else>
                <div
                  v-if="!shouldAutoCount || !showCount || item.sales_amount < 1000"
                  class="num-font font-weight-600 fs40 c333"
                >
                  {{ computedNumberSAmount }}
                  <span>{{ isNumberType(item.sales_amount) }}</span>
                </div>
                <div v-else :id="`good-item${item.product_id}`">
                  <u-count-to
                    v-if="showCount"
                    ref="u-count-to"
                    :start-val="0"
                    :end-val="computedNumberSAmount"
                    separator=","
                    :font-size="18"
                    :decimals="isNumberType(item.sales_amount) === 'k' ? 0 : 1"
                    color="#333333"
                  />
                  <span>{{ isNumberType(item.sales_amount) }}</span>
                </div>
              </template>
            </div>
            <!--            <div v-if="item.pre_amount" style="color: #babbbc" class="fs20">-->
            <!--              2小时内<span class="ml8" style="color: #ff284c"-->
            <!--                ><span v-if="item.pre_amount > 0">+</span>{{ getNumberShow(item.pre_amount) }}</span-->
            <!--              >-->
            <!--            </div>-->
            <!--            <div v-else-if="item.comp_pre_day_amount" style="color: #babbbc" class="fs20">-->
            <!--              较上一日<span class="ml8" style="color: #ff284c"-->
            <!--                ><span v-if="item.comp_pre_day_amount > 0">+</span-->
            <!--                >{{ getNumberShow(item.comp_pre_day_amount) }}</span-->
            <!--              >-->
            <!--            </div>-->
          </div>
          <div class="flex flex-direction-column align-items-end flex-shrink-0" style="width: 140rpx">
            <div
              v-if="item.tag_type === 1"
              class="cff5628 fs24 flex-center br8"
              style="width: 136rpx; height: 48rpx; background: #ffece7"
            >
              新品首播
            </div>
            <div
              v-if="item.tag_type === 2"
              class="c333 fs24 flex-center br8"
              style="width: 136rpx; height: 48rpx; border: 2rpx solid #999"
            >
              返场{{ item.encore_count }}次
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div>
        <div class="pl24 pr24">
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
</template>

<script>
import dayjs from 'dayjs'
import { getNumberShow } from '@/utils/tools'
import { FROMINDEX_HOME_HOT } from '@/utils/const/from-index'
import { indexOf } from 'ramda'
import { reportWxEvent, trackEvent } from '@/common/event'
import { getHotProductDetailMap } from '@/services/module/see-hot-goods'
import { SOURCE_POSITION_DING_TO_DETAIL } from '@/utils/source-point/const'
import { mapGetters } from 'vuex'

const IntersectionObserverMap = new Map()
const CountIntersectionObserverMap = new Map()
const WAIT_SECONDS = 0.3 * 1000

export default {
  name: 'HotGoodsItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    roomStatus: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      obInstance: null,
      appear: false,
      showCount: false,
      loading: true,
      appearTimer: null,
      disappearTimer: null,
      goodsDetail: {}
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice']),
    shouldAutoCount() {
      if (this?.item?.date) {
        return !dayjs().startOf('day').isAfter(dayjs(this.item.date).startOf('day'))
      } else {
        return false
      }
    },
    computedNumberSale() {
      const n = this.item.sales_count ?? 0
      if (n < 1000) return '<1k'
      if (n < 10000) return Math.round(n / 1000)
      if (n < 100000000) return Math.round((n / 10000) * 10) / 10
      return n
    },
    computedNumberSAmount() {
      const n = this.item.sales_amount ?? 0
      if (n < 1000) return '<1k'
      if (n < 10000) return Math.round(n / 1000)
      if (n < 100000000) return Math.round((n / 10000) * 10) / 10
      return n
    },
    showRoomStatus() {
      const index = this.roomStatus |> indexOf(this.item.author_id)
      return index !== -1
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (IntersectionObserverMap.has(this.item)) {
        return
      }
      const obInstance = this.createIntersectionObserver()
      IntersectionObserverMap.set(this.item, obInstance)
      obInstance
        .relativeToViewport({ bottom: 600, top: 600 })
        .observe(`#hot-good-item${this.item.product_id}`, (res) => {
          if (res.intersectionRatio > 0) {
            trackEvent('FocusExplosiveProductsBehavior', 'View', 'Products', '', {
              product_id: this.item.product_id
            })
            reportWxEvent('focusexplosiveproductsbehavior_view_products')
            if (this.disappearTimer) {
              clearTimeout(this.disappearTimer)
            }
            if (!this.appear) {
              // 等卡片停留在视口一定的时间后再渲染，有助于提升快速滑动时的性能
              this.appearTimer = setTimeout(() => {
                if (!this.item?.product_cover && !this.goodsDetail?.product_cover) {
                  this.getGoodsDetail()
                }
                this.appear = true
                this.observeCount()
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
    async getGoodsDetail() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getHotProductDetailMap({
          productIds: this.item.product_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.goodsDetail = data[this.item.product_id]
      } catch (e) {
        console.log(e)
      }
    },
    onClickDetail() {
      this.$emit('itemClickDetail')
      trackEvent('FocusExplosiveProductsBehavior', 'Click', 'Products')
      reportWxEvent('focusexplosiveproductsbehavior_click_products')

      uni.navigateTo({
        url: `/pagesA/goods/detail?product_id=${this.item.product_id_str}&aweme_id=${this.item.aweme_id}&from_index=${FROMINDEX_HOME_HOT}&source_position=${SOURCE_POSITION_DING_TO_DETAIL}`
      })
      // cmmRoutes.nav2_goods_detail(this.item.product_id_str, 0, {
      //   cover: ''
      // })
    },
    boomSetting() {
      uni.hideTabBar({ animation: false })
      setTimeout(() => {
        this.$emit('boomSetting', {
          author_id: this.item.author_id,
          sales_num: this.item.sales_num
        })
      }, 300)
    },
    isNumberType(n) {
      if (n < 1000) return ''
      if (n < 10000) return 'k'
      if (n < 100000000) return 'w'
      return ''
    },
    observeCount() {
      if (this.shouldAutoCount) {
        this.$nextTick(() => {
          if (CountIntersectionObserverMap.has(this.item)) {
            return
          }
          const obInstance = this.createIntersectionObserver()
          CountIntersectionObserverMap.set(this.item.observable)

          obInstance
            .relativeToViewport({ bottom: -25, top: -50 })
            .observe(`#good-item${this.item.product_id}`, (res) => {
              if (!this?._isDestroyed && res.intersectionRatio > 0 && this.appear) {
                this.showCount = true
              } else {
                this.showCount = false
              }
            })
          // #ifdef APP-PLUS || H5
          this.showCount = true
          // #endif
        })
      }
    },
    onClickBoom() {
      this.$emit('onClickBoom', this.item)
    },
    onClickAvatar(item) {
      this.$emit('onClickAvatar', item)
    }
  }
}
</script>

<style lang="scss" scoped>
.hot-good-item {
  height: 452rpx;

  .bar {
    display: inline-block;
    width: 4rpx;
    height: 20rpx;
    background: #fff;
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
}
</style>
