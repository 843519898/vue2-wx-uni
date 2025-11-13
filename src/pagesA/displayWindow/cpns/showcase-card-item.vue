<template>
  <div
    :id="`showcase-card-item-${item.id}`"
    class="mb-24 bg-f br24 overflow-hidden box-sizing-border-box"
    :class="[isCardType]"
  >
    <template v-if="appear">
      <fui-swipeaction-group>
        <fui-swipe-action :show="show">
          <div class="flex pr-28" @click="goDetail(false)">
            <div class="pl-24 pr-24 pt-150" @click.stop="onCheckBox">
              <cx-a-checkbox
                ref="cxACheckboxRef"
                :list="isCheckValue"
                :check-id="item.id"
                :width="34"
                :height="34"
                :border-line="4"
                background-color="#FF3433"
              ></cx-a-checkbox>
            </div>
            <div class="pt-32 flex-1">
              <div v-if="currentDouInfo.info.nickname === '全部抖音号'" class="flex align-items-center">
                <div
                  v-for="(t, i) in authorsList"
                  :key="i"
                  class="w-32 h-32 bg-f rounded-full flex-center"
                  :style="{
                    transform: `translateX(-${i * 10}rpx)`
                  }"
                >
                  <img :src="t.avatar" class="w-28 h-28 rounded-full" />
                </div>
                <span class="text-[#AAAABA] fs20 ml-12">共{{ item.authors.length }}个抖音号带货</span>
              </div>
              <div class="flex mt-20 w100p">
                <div
                  class="w-168 h-168 flex-shrink-0 relative"
                  @touchstart="handleTouchStart"
                  @touchmove="handleTouchMove"
                  @touchend="handleTouchEnd"
                >
                  <div
                    v-if="item.is_targeted_cos"
                    class="w-32 h-32 absolute left-0 top-0 flex items-center justify-center z-100"
                  >
                    <img src="@cdn?1e4b186a2d99" class="w-32 h-32" />
                    <div
                      v-if="isShowToolTip"
                      class="absolute w-356 left-60 -top-0 text-center pt-8 pb-8 pl-24 pr-24 text-28 text-#FFF rounded-12 z-101"
                      style="background: rgb(0 0 0 / 80%)"
                    >
                      该商品为定向链接 自动换高佣时不会被替换
                      <img src="@cdn?cd062e1d38aa" class="absolute -left-10 top-40 w-10 h-20" />
                    </div>
                  </div>
                  <img
                    :src="solveCdnImgUrlResize(168, item.cover)"
                    class="w-168 h-168 br12 flex-shrink-0 relative z-80"
                  />
                </div>
                <div class="ml-16 flex-1">
                  <div class="flex items-start">
                    <div class="ellipsis-2 text-[#111111] fs24">
                      <span>{{ item.title }}</span>
                    </div>
                    <cx-tooltip
                      v-if="isHideContent(item)"
                      placement="top"
                      :content="isHideContent(item) + '橱窗里该商品隐藏'"
                    >
                      <img src="@cdn?0a3bb7936644" class="relative -top-6 ml-4 h-30 w-30" />
                    </cx-tooltip>
                  </div>
                  <div class="flex justify-content-space-between mt-8">
                    <div class="fs24 c000 font-weight-600">
                      ¥<span class="num-font c333 fs28 font-weight-600 ml-4"> {{ item.price / 100 }}</span>
                    </div>
                    <div class="flex-center text-[#AAAABA] fs22" @click.stop="onClickOrder">
                      30天销量<span class="ml-6">{{ getNumberShow(item.day30_volume) }}</span
                      ><img src="@cdn?92d0883cab19" class="w-24 h-24" />
                    </div>
                  </div>
                  <div
                    v-if="item.msg_type === 1"
                    class="flex-shrink-0 mt-10 flex justify-between items-center"
                    @click.stop="onClickType(item)"
                  >
                    <div class="h-40 flex-center w-152 br4 bg-cx-cox">
                      <span class="text-[#FF5628] fs20">蝉选高佣</span>
                      <span class="text-[#FF5628] fs20 ml-12">{{ item.new_cos_ratio }}%</span>
                    </div>
                    <div class="flex items-center">
                      <img src="@cdn?4c40f5837622" class="w-28 h-28" />
                      <span class="text-primary text-22 ml-4">商品调佣</span>
                    </div>
                  </div>
                  <div
                    v-else-if="
                      item.msg_type === 3 || item.msg_type === 4 || item.msg_type === 5 || item.msg_type === 6
                    "
                    class="flex-shrink-0 mt-10 flex justify-between items-center"
                    @click.stop="onClickType(item)"
                  >
                    <div class="h-40 flex-center w-152 br4 bg-cx-cox">
                      <span class="text-[#FF5628] fs20">蝉选高佣--</span>
                    </div>
                    <div class="flex items-center">
                      <img src="@cdn?c0aa95dd6d88" class="w-28 h-28" />
                      <span class="text-primary text-22 ml-4">商品掉链</span>
                    </div>
                  </div>
                  <div v-else class="flex-shrink-0 mt-10">
                    <div
                      class="h-40 flex-center w-152 br4"
                      :class="[item.is_cx_activity ? 'bg-cx-cox' : 'bg-[#F5F5F5]']"
                    >
                      <template v-if="item.is_cx_activity">
                        <span class="text-[#FF5628] fs20">蝉选高佣</span>
                        <span class="text-[#FF5628] fs20 ml-12">{{ item.cos_ratio }}%</span>
                      </template>
                      <template v-else>
                        <span class="text-[#111111] fs20">当前佣金</span>
                        <span class="text-[#111111] fs20 ml-12">{{ item.cos_ratio }}%</span>
                      </template>
                    </div>
                  </div>
                </div>
              </div>
              <div class="h-1 bg-[#F1F1F5] mt-20"></div>
              <div
                v-if="!item.cx_activity_url && !item.is_cx_activity"
                class="flex justify-content-end pt-34 pb-34"
              >
                <div @click.stop="onHighCommission">
                  <u-button
                    type="primary"
                    shape="circle"
                    color="#ffffff"
                    :custom-style="{
                      width: '190rpx',
                      height: '56rpx',
                      color: '#333333',
                      border: '2rpx solid #BDBDBD',
                      fontSize: '24rpx',
                      fontWeight: 600
                    }"
                    >谈高佣</u-button
                  >
                </div>
                <div @click.stop="onFuncButton()">
                  <u-button
                    type="primary"
                    shape="circle"
                    color="#ffffff"
                    :custom-style="{
                      width: '190rpx',
                      height: '56rpx',
                      color: '#FF5628',
                      border: '2rpx solid #FF5628',
                      fontSize: '24rpx',
                      marginLeft: '16rpx',
                      fontWeight: 600
                    }"
                    >找相似高佣
                  </u-button>
                </div>
              </div>
              <div
                v-if="item.cx_activity_url"
                class="pt-34 pb-34 flex justify-content-space-between align-items-center"
              >
                <div class="flex bg-[#FFEDE9] w-312 h-46 align-items-center nowrap" style="border-radius: 24rpx 0">
                  <div
                    class="w-148 h-46 cfff flex-center"
                    style="
                      background: linear-gradient(84.99deg, #ff5628 -10.27%, #ffabaa 98.77%);
                      border-radius: 24rpx 0;
                    "
                  >
                    <span class="fs20 mr-4">蝉选高佣</span
                    ><span class="num-font fs20 font-weight-600 nowrap">{{ item.activity_cos_ratio }}%</span>
                  </div>
                  <span v-if="!item.more_income" class="c999 fs20 ml-16">更多商品保障</span>
                  <template v-else>
                    <span class="num-font text-[#FF5628] fs20 ml-10">¥{{ item.more_income }}</span>
                    <span class="text-[#111111] fs20 ml-8">/单</span>
                  </template>
                </div>
                <div @click.stop="onChangeStore">
                  <u-button
                    type="primary"
                    shape="circle"
                    color="#ffffff"
                    :throttle-time="500"
                    :custom-style="{
                      width: '136rpx',
                      height: '56rpx',
                      color: '#FF5628',
                      border: '2rpx solid #FF5628',
                      fontSize: '24rpx',
                      marginLeft: '16rpx',
                      fontWeight: 600
                    }"
                    >换高佣
                  </u-button>
                </div>
              </div>
            </div>
          </div>
          <template #buttons>
            <div class="flex">
              <div
                class="w-136 flex-shrink-0 bg-[#F2AC30] flex-center flex-direction-column"
                @click.stop="goDetail(true)"
              >
                <img src="@cdn?acff03e48e34" class="w-48 h-48" />
                <span class="cfff fs24 mt-24">创意素材</span>
              </div>
              <div
                v-if="!item.cx_activity_url && item.is_cx_activity"
                class="w-136 flex-shrink-0 bg-[#F79333] flex-center flex-direction-column"
                @click.stop="onHighCommission"
              >
                <img src="@cdn?500177f219f2" class="w-48 h-48" />
                <span class="cfff fs24 mt-24">谈高佣</span>
              </div>
              <div
                class="w-136 flex-shrink-0 bg-[#F79333] flex-center flex-direction-column"
                @click.stop="goHandCard(item)"
              >
                <img src="@cdn?517f3830e015" class="w-48 h-48" />
                <span class="cfff fs24 mt-24">直播手卡</span>
              </div>
              <div class="w-136 flex-shrink-0 bg-[#F97230] flex-center flex-direction-column" @click.stop="goTop">
                <img src="@cdn?811cc9a87c3d" class="w-48 h-48" />
                <span class="cfff fs24 mt-24">置顶</span>
              </div>
              <div
                class="w-136 flex-shrink-0 bg-[#F14642] flex-center flex-direction-column"
                @click.stop="onDelete"
              >
                <img src="@cdn?903a5b1ebeac" class="w-48 h-48" />
                <span class="cfff fs24 mt-24">删除</span>
              </div>
            </div>
          </template>
        </fui-swipe-action>
      </fui-swipeaction-group>
    </template>
    <template v-else></template>
  </div>
</template>
<script>
import CxACheckbox from './cxA-checkbox.vue'
import { getNumberShow, lastPageRoute, solveCdnImgUrlResize } from '../../../utils/tools'
import { findIndex, pluck, propEq, remove, take, filter, join } from 'ramda'
import { cmmRoutes } from '@/routes'
import { addStoreChangeAuthorV3, delStoreGoods, onStoreTop } from '../../../services/module/store'
import FuiSwipeactionGroup from './fui-swipeaction-group/fui-swipeaction-group.vue'
import FuiSwipeAction from './fui-swipe-action/fui-swipe-action.vue'
import { gls, myCache, sls } from '@/utils/storage'
import { SOURCE_MINIPROGRAM_SHOWCASE_REPLACE, SOURCE_MINIPROGRAM_SHOWCASE_TOP } from '@/utils/const/add-source'
import { reportWxEvent, trackEvent } from '@/common/event'
import CxTooltip from '../../../components/common/cx-tooltip.vue'
const IntersectionObserverMap = new Map()
const CountIntersectionObserverMap = new Map()
const WAIT_SECONDS = 0.3 * 1000
import { lastNDay } from '@/utils/date'
import { mapGetters } from 'vuex'
export default {
  name: 'ShowcaseCardItem',
  components: { CxTooltip, CxACheckbox, FuiSwipeactionGroup, FuiSwipeAction },
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    queryAddSource: {
      type: Number,
      require: false
    },
    fromIndex: {
      type: String,
      require: false
    },
    value: {
      type: Array,
      default: () => []
    },
    index: {
      type: Number,
      default: () => 0
    },
    currentDouInfo: {
      type: Object,
      default: () => {}
    },
    isCheckAll: {
      type: Array,
      default: () => []
    },
    noSelectList: {
      type: Array,
      default: () => []
    },
    isClickAllCheckBox: {
      type: Number,
      default: () => 1
    },
    isFromPage: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      show: false,
      obInstance: null,
      appear: false,
      appearTimer: null,
      disappearTimer: null,
      isShowToolTip: false,
      touchTimer: null
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser']),
    authorsList() {
      return this.item?.authors |> take(3)
    },
    isXiaojin() {
      return this.queryAddSource == 96
    },
    isCardType() {
      if (this.currentDouInfo.info.nickname === '全部抖音号') {
        return (!this.item.cx_activity_url && !this.item.is_cx_activity) || this.item.cx_activity_url
          ? 'h-400'
          : 'h-274'
      } else {
        return (!this.item.cx_activity_url && !this.item.is_cx_activity) || this.item.cx_activity_url
          ? 'h-366'
          : 'h-242'
      }
    },
    isCheckValue() {
      const idx = this.noSelectList |> pluck('id')
      if (this.isClickAllCheckBox === 1) {
        const idxSelect = this.value |> pluck('id')
        if (idxSelect.indexOf(this.item.id) !== -1) {
          return [
            {
              id: this.item.id,
              product_id: this.item.product_id
            }
          ]
        }
        return []
      }
      if (this.isClickAllCheckBox === 2) {
        return [
          {
            id: this.item.id,
            product_id: this.item.product_id
          }
        ]
      } else if (idx.indexOf(this.item.id) === -1) {
        return [
          {
            id: this.item.id,
            product_id: this.item.product_id
          }
        ]
      } else {
        return []
      }
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (!gls('isShowShowCaseCardSwipeAction') && this.index === 0 && this.isFromPage === 'mine') {
        this.show = true
        sls('isShowShowCaseCardSwipeAction', true)
      }
      if (IntersectionObserverMap.has(this.item)) {
        return
      }
      const obInstance = this.createIntersectionObserver()
      IntersectionObserverMap.set(this.item, obInstance)
      obInstance
        .relativeToViewport({ bottom: 600, top: 600 })
        .observe(`#showcase-card-item-${this.item.id}`, (res) => {
          if (res.intersectionRatio > 0) {
            if (this.disappearTimer) {
              clearTimeout(this.disappearTimer)
            }
            if (!this.appear) {
              this.appear = true
              // 等卡片停留在视口一定的时间后再渲染，有助于提升快速滑动时的性能
              // this.appearTimer = setTimeout(() => {
              //   this.appear = true
              //   // this.observeCount()
              // }, WAIT_SECONDS)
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
    // #endif
  },
  methods: {
    getNumberShow,
    solveCdnImgUrlResize,
    onClickType({ snapshot_id }) {
      uni.navigateTo({
        url: `/pagesB/notice/index?id=${snapshot_id}&title_type=1`
      })
    },
    onFuncButton() {
      trackEvent('showcase', 'Click', 'ProductCardCheckSimilarHighcommission')
      reportWxEvent('showcase_click_productcardchecksimilarhighcommission')
      uni.navigateTo({
        url: `/pagesA/goods/similar?product_id=${this.item.product_id}`
      })
    },
    // 创意素材
    goDetail(isFromVideo = false) {
      if (isFromVideo) {
        trackEvent('showcase', 'Click', 'ProductCardCreativeMaterials')
        reportWxEvent('showcase_click_productcardcreativematerials')
      } else {
        trackEvent('showcase', 'Click', 'Viewproductdetails')
        reportWxEvent('showcase_click_viewproductdetails')
      }
      const params = {
        product_id: this.item.product_id,
        isFromVideo: isFromVideo ? true : ''
      }
      if (this.fromIndex) {
        params['from_index'] = this.fromIndex
      }
      cmmRoutes.nav2_goods_detail(params, {
        cover: ''
      })
    },
    // 置顶
    async goTop() {
      try {
        const {
          data: { data, errCode, msg }
        } = await onStoreTop({
          products: [
            {
              product_id: this.item.product_id,
              access_ids: this.item.authors |> pluck('access_id')
            }
          ],
          add_source: this.queryAddSource || SOURCE_MINIPROGRAM_SHOWCASE_TOP
        })
        if (errCode !== 0) {
          uni.showToast({
            title: msg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '置顶成功',
          icon: 'none'
        })
        this.$emit('onReset', false, true)
        trackEvent('showcase', 'Click', 'ProductCardTop')
        reportWxEvent('showcase_click_productcardtop')
      } catch (e) {
        console.log(e)
      }
    },
    // 删除
    async onDelete() {
      try {
        const {
          data: { data, errCode, msg }
        } = await delStoreGoods({
          products: [
            {
              product_id: this.item.product_id,
              access_ids: this.item.authors |> pluck('access_id'),
              promotion_id: this.item?.promotion_id
            }
          ]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: msg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '删除成功',
          icon: 'none'
        })
        this.$emit('onReset')
        trackEvent('showcase', 'Click', 'ProductCardDelete')
        reportWxEvent('showcase_click_productcarddelete')
      } catch (e) {
        console.log(e)
      }
    },
    // 谈高佣
    onHighCommission() {
      trackEvent('showcase', 'Click', 'ProductCardTalkingaboutHighcommission')
      reportWxEvent('showcase_click_productcardtalkingabouthighcommission')
      this.$emit('onHighCommission')
    },
    goHandCard(item) {
      uni.navigateToMiniProgram({
        appId: 'wxca3e78e4d63ef5f4',
        path: `package-tools/card/detail?product_id=${item.product_id}&cards_range=3`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: gls('token') ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    async onChangeStore() {
      try {
        if (this.isXiaojin) {
          trackEvent('xiaojin', 'Click', 'ChangeHigh')
          reportWxEvent('xiaojin_click_changehigh')
        }
        trackEvent(
          'WindowManage',
          'Click',
          'AddShowcase',
          JSON.stringify({
            refer_url: lastPageRoute(),
            match_id: this.item?.match_ids,
            product_id: this.item?.product_id,
            product_label: this.item?.tag_list ?? [] |> pluck('name')
          })
        )
        uni.showLoading({
          title: '替换中'
        })
        let params = {
          products: [
            {
              product_id: this.item.product_id,
              activity_url: this.item.cx_activity_url,
              access_ids: this.item.authors |> pluck('access_id'),
              authors: this.item.authors
            }
          ],
          // 如果页面参数有queryAddSource 就用这个
          add_source: this.queryAddSource || SOURCE_MINIPROGRAM_SHOWCASE_REPLACE,
          from_index: this.fromIndex
        }
        const {
          data: { data, errCode, msg }
        } = await addStoreChangeAuthorV3({
          check_type: 1,
          can_async: 1,
          ...params
        })
        if (errCode === 41005) {
          this.$emit('openComfirePopup', data?.targeted_cos_num, false, params)
          uni.hideLoading()
          return
        }
        if (errCode !== 0) {
          uni.showToast({
            title: msg,
            icon: 'none'
          })
          uni.hideLoading()
          return
        }
        uni.showToast({
          title: data?.add_fail_v2.length > 0 ? `${data?.add_fail_v2.length}个商品失败` : '替换成功',
          icon: 'none'
        })
        this.$emit('onDelGoods', this.item)
        trackEvent('showcase', 'Click', 'ProductCardExchangeforHighcommission')
        reportWxEvent('showcase_click_productcardexchangeforhighcommission')
      } catch (e) {
        console.log(e)
      }
    },
    onCheckBox() {
      if (this.isCheckValue.length > 0) {
        if (this.isClickAllCheckBox === 1) {
          const idx = this.value |> findIndex(propEq('id', this.item.id))
          this.$emit('input', this.value |> remove(idx, 1))
        } else if (this.isClickAllCheckBox === 3 || this.isClickAllCheckBox === 2) {
          this.$emit('onNoSelectGoods', this.item)
          this.$emit('onChangeIsClickAllCheckBox', 3)
        }
      } else {
        // 要勾选上
        if (this.isClickAllCheckBox === 1) {
          this.$emit('input', [...this.value, this.item])
        } else if (this.isClickAllCheckBox === 3) {
          this.$emit('onNoDelSelectGoods', this.item)
          this.$emit('onChangeIsClickAllCheckBox', 3)
        }
      }
      // this.$emit('onChangeIsClickAllCheckBox', 3)
      // if (this.isCheckAll.length > 0) {}
      // if (this.$refs.cxACheckboxRef?.isCheck) {
      //   const idx = this.value |> findIndex(propEq('product_id', this.item.product_id))
      //   this.$emit('input', this.value |> remove(idx, 1))
      // } else {
      //   this.$emit('input', [...this.value, this.item])
      // }
    },
    onClickOrder() {
      trackEvent('showcase', 'Click', 'ProductCardRevenue')
      reportWxEvent('showcase_click_productcardrevenue')
      const access_id =
        this.currentDouInfo.info.nickname === '全部抖音号' ? '' : `&access_id=${this.currentDouInfo.access_id}`
      // 获取近三十天的起始时间,起始实际包含今天
      const start_date = lastNDay(30, true, false)[0]
      // 获取近三十天的结束时间
      const end_date = lastNDay(30, true, false)[1]
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?id=${this.item?.product_id}&detailtype=order&start_date=${start_date}&end_date=${end_date}`
      })
    },
    handleTouchStart() {
      this.touchTimer = setTimeout(() => {
        this.isShowToolTip = true
      }, 500)
    },
    handleTouchMove() {
      this.isShowToolTip = false
      clearTimeout(this.touchTimer)
    },
    handleTouchEnd() {
      this.isShowToolTip = false
      clearTimeout(this.touchTimer)
    },
    isHideContent({ authors }) {
      const str = authors |> filter((n) => n?.hide_status !== 0) |> pluck('author_name') |> join('、')
      return str ?? ''
    }
  }
}
</script>

<style scoped lang="scss">
.bg-cx-cox {
  background: linear-gradient(-90deg, rgb(255 247 241), rgb(255 217 204 / 50%));
  border: 1rpx solid #ffd9cc;
}
</style>
