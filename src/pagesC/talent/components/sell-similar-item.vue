<template>
  <div
    :id="`sell-similar-item${item.product_id}`"
    class="relative overflow-hidden bg-#FFF mb-20 rounded-24"
    @click="onClickDetail(item)"
  >
    <div class="pt-24 pl-24 pb-24">
      <div>
        <div class="flex">
          <slot name="checkbox"></slot>
          <div class="relative">
            <u--image
              :src="item.cover | cdnImgResize(140)"
              width="240rpx"
              height="240rpx"
              radius="20rpx"
              class="flex-shrink-0"
            ></u--image>
            <div v-if="item.live_encore_count > 0" class="fs20 flex align-items-center back-bg">
              <span class="pl16">返场{{ item.live_encore_count }}次</span>
            </div>
          </div>
          <div class="ml24 flex flex-direction-column justify-between flex-1">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.title }}</div>
              <div class="fs28 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ isShowSensitivePrice ? getNumberShow(item.price) : '??.?' }}</span>
              </div>
              <div class="flex mt-8">
                <div v-if="item.is_jx_product" class="item-label flex align-items-baseline fs24 pt6 pr12 pb6 pl12">
                  蝉选高佣
                  <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']">{{ item.cos_ratio }}%</span>
                </div>
                <div
                  v-else
                  class="flex items-center text-24 text-#4E5969 rounded-6 h-40 border-2 border-solid border-#E5E6EB pl-8 pr-8"
                  @click.stop="onOpenCode"
                >
                  公开佣金
                  <span class="font-600 ml-4">{{ item.cos_ratio }}%</span>
                  <u-line direction="col" :hairline="false" length="24rpx" margin="24rpx" color="#E5E6EB"></u-line>
                  <div class="flex items-center">
                    <span class="text-24 text-#FF5628 font-400">找蝉选高佣</span>
                    <div class="flex items-center justify-center mt-4 ml-4">
                      <u-icon name="arrow-right" size="12" color="#FF5628"></u-icon>
                    </div>
                  </div>
                </div>
                <div
                  v-if="item.is_jx_product"
                  class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8"
                >
                  佣金
                  <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']">¥{{ item.cos_fee }}</span>
                </div>
              </div>
            </div>
            <div class="flex items-end nowrap justify-between pr-24" @click.stop="onJumpVolume(item)">
              <span class="text-26 text-#666 mr-8"
                >30日销量<span class="font-600 text-#333 ml-8">{{
                  item.day30_volume > 0
                    ? isWhiteUser
                      ? getNumberShow(item.day30_volume)
                      : item.day30_volume_value
                    : '-'
                }}</span>
              </span>
              <uni-ec-canvas
                v-if="hasPath(['info30_list'], item)"
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas flex-shrink-0"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData(item)"
                style="width: 150rpx; height: 74rpx"
              />
            </div>
          </div>
        </div>
        <div class="flex mt-24 relative pr-24">
          <div class="flex-between flex flex-1 nowrap">
            <div class="flex items-center bg-#F7F8FA rounded-16 flex-1 h-80">
              <div class="flex-1 flex justify-center items-center">
                <div class="c999 fs22">销量</div>
                <div class="text-28 font-600 ml-8 num-font">
                  {{ isWhiteUser ? getNumberShow(item.volume) : item.volume_value }}
                </div>
              </div>
              <div class="w-1 h-36 bg-#E5E6EB"></div>
              <div class="flex-1 flex justify-center items-center">
                <div class="c999 fs22">销售额</div>
                <div class="text-28 font-600 ml-8 num-font">
                  {{ isWhiteUser ? getNumberShow(item.amount) : item.amount_value }}
                </div>
              </div>
            </div>
            <div
              v-if="showVideo"
              class="flex-center min-w-102 flex-shrink-0 ml-24"
              @click.stop="onJumpDetail(item)"
            >
              <span class="text-primary text-24 font-500">视频x{{ item.report_awemes.length }}</span>
              <img src="@cdn?282cd5c647ce" class="ml-6 w-8 h-14" />
            </div>
          </div>
        </div>
        <div class="h-1 bg-#F2F3F5 mt-24 mb-24"></div>
        <div v-if="item.is_jx_product" class="flex-between pr-24">
          <div class="flex justify-content-end flex-1">
            <div
              v-if="!showCheckBox"
              class="flat-button flex align-items-center justify-content-center c666 fs28"
              @click.stop="onCollect(item)"
            >
              {{ is_fav ? '已收藏' : '收藏' }}
            </div>
            <div
              v-if="!showCheckBox"
              class="add-button flex align-items-center justify-content-center cfff ml20 fs28"
              @click.stop="addUser(item)"
            >
              加橱窗
            </div>
          </div>
        </div>
        <div v-else-if="similarGoods.length > 0" class="pr-24">
          <div class="flex justify-between items-center">
            <div class="text-28 text-#333 font-600">相似高佣</div>
            <div class="flex items-center" @click.stop="onClickMore(item)">
              <span class="text-#86909C text-26">更多</span>
              <img src="@cdn?44259899ba09" class="w-24 h-24" />
            </div>
          </div>
          <div class="grid gap-16 grid-cols-2 mt-24">
            <div
              v-for="(goods, i) in similarGoods"
              :key="i"
              class="bg-#FFF6F0 h-104 rounded-16 border-1 border-solid border-#FFDCCC p-16 flex box-sizing-border-box"
              @click.stop="onClickDetail(goods, similar_source_position)"
            >
              <img :src="goods.cover | cdnImgResize(100)" class="w-72 h-72 flex-shrink-0 rounded-6" />
              <div class="flex-1 ml-8">
                <div class="ellipsis-1 text-#1D2129 text-22">{{ goods.title }}</div>
                <div>
                  <span class="text-#111 text-24 font-500">带货佣金</span>
                  <span class="text-24 text-primary num-font ml-4 font-700">{{ goods.cos_ratio }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- <div v-else class="flex items-center justify-center" @click.stop="onOpenCode">
          <span class="text-#86909C text-24">找高佣商品，联系专属选品官</span>
          <img src="@cdn?f15359c98268" class="w-10 h-16 ml-8" />
        </div> -->
      </div>
    </div>
  </div>
</template>

<script>
import { filter, hasPath, map, take } from 'ramda'
import { getSimilarProducts } from '../../../services/module/product'
import Vue from 'vue'
import { formatNumber, getNumberShow, showToast, lastPageRoute } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import echartOption from '../../chart-config/home/line-chart-option'
import { addFav, delFav } from '@/services/module/collect'
import { reportWxEvent, trackEvent } from '../../../common/event'
import {
  SOURCE_POSITION_BRIEF_CARD_TO_DETAIL,
  SOURCE_POSITION_DYNAMIC_SIMILAR_HIGH_COMMISSION_TO_DETAIL
} from '@/utils/source-point/const'
import { FROM_INDEX_1117, FROM_INDEX_JIANBAO_ADDSHOWCASE } from '@/utils/const/from-index'
import { mapGetters } from 'vuex'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

const IntersectionObserverMap = new Map()
const CountIntersectionObserverMap = new Map()
const WAIT_SECONDS = 0.3 * 1000

export default {
  name: 'SellSimilarItem',
  components: {
    uniEcCanvas
  },
  props: {
    source_position: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      default: () => {}
    },
    showCheckBox: {
      type: Boolean,
      default: () => false
    },
    from_index: {
      type: String,
      default: () => ''
    },
    // 跳到商品详情页的fromIndex
    goodDetailFromIndex: {
      type: String,
      default: () => FROM_INDEX_1117
    },
    currentTab: {
      type: Number,
      default: () => 0
    },
    add_source: {
      type: [String, Number],
      default: () => ''
    }
  },
  data() {
    return {
      size: 5,
      pageInfo: null,
      isLoadingData: false,
      similarGoods: [],
      is_fav: this.item.is_fav,
      checkedList: [],
      obInstance: null,
      appear: false,
      appearTimer: null,
      disappearTimer: null,
      similar_source_position: SOURCE_POSITION_DYNAMIC_SIMILAR_HIGH_COMMISSION_TO_DETAIL
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice']),
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    },
    showVideo() {
      return this.item?.report_awemes?.length > 0
    },
    showMoreIcon() {
      return this.pageInfo?.total_count > this.size
    }
  },
  watch: {
    'item.is_fav': {
      handler(nv) {
        this.is_fav = nv
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.onClickSimilar(this.item)
      if (IntersectionObserverMap.has(this.item)) {
        return
      }
      const obInstance = this.createIntersectionObserver()
      IntersectionObserverMap.set(this.item, obInstance)
      obInstance
        .relativeToViewport({ bottom: 600, top: 600 })
        .observe(`#sell-similar-item${this.item.product_id}`, (res) => {
          if (res.intersectionRatio > 0) {
            trackEvent(
              this.currentTabs === 0
                ? 'BulletinDetailsLiveTab'
                : this.currentTabs === 1
                ? 'BulletinDetailsVideosTab'
                : 'BulletinDetailsProductsTab',
              'View',
              'Products',
              '',
              {
                product_id: this.item.product_id
              }
            )
            reportWxEvent(
              this.currentTabs === 0
                ? 'bulletindetailslivetab_view_products'
                : this.currentTabs === 1
                ? 'bulletindetailsvideostab_view_products'
                : 'bulletindetailsproductstab_view_products'
            )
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
    // this.appear = true
    // this.showCount = true
    // #endif
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    take,
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    async onClickSimilar({ product_id }) {
      trackEvent(
        this.currentTab === 0
          ? 'BulletinDetailsLiveTab'
          : this.currentTab === 1
          ? 'BulletinDetailsVideosTab'
          : 'BulletinDetailsProductsTab',
        'Click',
        'CheckHighCommission'
      )
      reportWxEvent(
        this.currentTab === 0
          ? 'bulletindetailslivetab_click_checkhighcommission'
          : this.currentTab === 1
          ? 'bulletindetailsvideostab_click_checkhighcommission'
          : 'bulletindetailsproductstab_click_checkhighcommission'
      )
      try {
        if (this.isLoadingData) return
        this.isLoadingData = true
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarProducts({
          product_id,
          size: this.size
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.pageInfo = data.page_info
        // this.similarGoods =
        //   data?.list
        //   |> map((i) => {
        //     i.checked = []
        //     return i
        //   })
        this.similarGoods = data?.list |> take(2)
      } catch (e) {
        console.log(e)
      } finally {
        this.isLoadingData = false
      }
    },
    getMoreList() {},
    onClickDetail(item, source_position = undefined) {
      trackEvent(
        this.currentTabs === 0
          ? 'BulletinDetailsLiveTab'
          : this.currentTabs === 1
          ? 'BulletinDetailsVideosTab'
          : 'BulletinDetailsProductsTab',
        'Click',
        'Products',
        '',
        {
          product_id: item.product_id
        }
      )
      reportWxEvent(
        this.currentTabs === 0
          ? 'bulletindetailslivetab_click_products'
          : this.currentTabs === 1
          ? 'bulletindetailsvideostab_click_products'
          : 'bulletindetailsproductstab_click_products'
      )
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.goodDetailFromIndex,
          source_position: source_position || SOURCE_POSITION_BRIEF_CARD_TO_DETAIL
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    addUser(item) {
      // SourcePositionAction('AddShowcase', this.source_position)
      trackEvent(
        'DynamicBriefing',
        'Click',
        'AddShowcase',
        JSON.stringify({
          refer_url: lastPageRoute(),
          resource: this.from_index ? this.from_index : FROM_INDEX_JIANBAO_ADDSHOWCASE,
          product_id: item.product_id
        })
      )
      trackEvent(
        this.currentTab === 0
          ? 'BulletinDetailsLiveTab'
          : this.currentTab === 1
          ? 'BulletinDetailsVideosTab'
          : 'BulletinDetailsProductsTab',
        'Click',
        'AddWindow'
      )
      reportWxEvent(
        this.currentTab === 0
          ? 'bulletindetailslivetab_click_addwindow'
          : this.currentTab === 1
          ? 'bulletindetailsvideostab_click_addwindow'
          : 'bulletindetailsproductstab_click_addwindow'
      )
      this.$emit('addUser', item)
    },
    async onCollect(item) {
      const { product_id } = item
      if (item.is_fav) {
        wx.showModal({
          content: '是否取消收藏',
          confirmColor: '#ff7752',
          success: async (res) => {
            if (res.confirm) {
              try {
                const {
                  data: { data, errCode, errMsg }
                } = await delFav({
                  product_id
                })
                if (errCode !== 0) {
                  uni.showToast({
                    title: errMsg,
                    icon: 'none'
                  })
                  return
                }
                uni.showToast({
                  title: '取消收藏成功',
                  icon: 'none'
                })
                this.$emit('changeFav', false)
              } catch (e) {
                console.log(e)
              }
            }
          }
        })
      } else {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await addFav({
            product_id
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: '收藏成功',
            icon: 'none'
          })
          trackEvent(
            this.currentTab === 0
              ? 'BulletinDetailsLiveTab'
              : this.currentTab === 1
              ? 'BulletinDetailsVideosTab'
              : 'BulletinDetailsProductsTab',
            'Click',
            'Collect'
          )
          reportWxEvent(
            this.currentTab === 0
              ? 'bulletindetailslivetab_click_collect'
              : this.currentTab === 1
              ? 'bulletindetailsvideostab_click_collect'
              : 'bulletindetailsproductstab_click_collect'
          )
          this.$emit('changeFav', true)
        } catch (e) {
          console.log(e)
        }
      }
    },
    onJumpDetail(item) {
      trackEvent('BulletinDetailsVideosTab', 'Click', 'AssociatedVideo')
      reportWxEvent('bulletindetailsvideostab_click_associatedvideo')
      uni.navigateTo({
        url: '/pagesC/talent/relatedVideo',
        success: (msg) => {
          // 通过eventChannel向被打开页面传送数据
          msg.eventChannel.emit('acceptDataFromOpenerPage', {
            item: item
          })
        }
      })
    },
    onJumpVolume(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.goodDetailFromIndex,
          isFromVolume: true,
          index: this.index
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    isShowVideo(item) {
      if (item?.aweme_video?.aweme_info?.aweme_title) {
        return true
      }
      return false
    },
    onChangeBox(e) {
      this.$nextTick(() => {
        const isEven = (n) => n.checked.length > 0
        this.$emit('onChangeBox', this.similarGoods |> filter(isEven))
      })
    },
    clearCheckedBox() {
      this.similarGoods = []
    },
    onClickMore(item) {
      const product_id = item?.product_id
      if (product_id) {
        uni.navigateTo({
          url: `/pagesA/goods/similar?product_id=${product_id}`
        })
      } else {
        showToast('暂无更多!')
      }
    },
    onOpenCode() {
      this.$emit('onOpenCode')
    }
  }
}
</script>

<style lang="scss" scoped>
.flat-button {
  width: 166rpx;
  height: 72rpx;
  border: 2rpx solid rgb(189 189 189 / 40%);
  border-radius: 36rpx;
}

.add-button {
  width: 166rpx;
  height: 72rpx;
  background: #ff5628;
  border-radius: 36rpx;
}

.item-label {
  color: #ff5628;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}

.aweme-bg {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  width: 82rpx;
  height: 82rpx;
  background: rgb(0 0 0 / 20%);
  border-radius: 16rpx;
}

.more-button {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 160rpx;
  background: #fff;
  background: linear-gradient(270deg, #fbfbfb 56.88%, rgb(254 254 254 / 0%) 125.68%);
}

.back-bg {
  position: absolute;
  top: 180rpx;
  left: 0;
  width: 240rpx;
  height: 60rpx;
  color: #ccc;
  background: linear-gradient(180deg, rgb(0 0 0 / 0.01%) 0%, #000 100%);
  border-radius: 20rpx;
  box-shadow: 0 10rpx 30rpx rgb(0 0 0 / 15%);
}

.more-box {
  word-break: keep-all;

  > img {
    width: 70rpx;
    height: 70rpx;
  }
}
</style>
