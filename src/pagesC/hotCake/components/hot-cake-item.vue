<template>
  <div :id="`good-item-${index}`" class="relative mb24 flex items-center w-full" @click="onClickDetail(item)">
    <div
      v-if="showEdit && isEditStatus"
      class="w-56 h-200 box-border mr-20 flex items-center"
      @click.stop="selectChangeItem"
    >
      <img v-if="item.is_select" class="w-36 h-36" src="@cdn?d096184e5e25" alt="" />
      <img v-else class="w-36 h-36" src="@cdn?113b26cc9b7e" alt="" />
    </div>
    <div class="goods pt20 relative" :style="{ width: goodWidth }">
      <img
        v-if="index === 0"
        :src="require('@cdn?2f480de69686')"
        class="absolute"
        style="top: 0; left: 24rpx; z-index: 1; width: 42rpx; height: 48rpx"
      />
      <img
        v-if="index === 1"
        :src="require('@cdn?7333195bbf3e')"
        class="absolute"
        style="top: 0; left: 24rpx; z-index: 1; width: 42rpx; height: 48rpx"
      />
      <img
        v-if="index === 2"
        :src="require('@cdn?305f01dfa1f2')"
        class="absolute"
        style="top: 0; left: 24rpx; z-index: 1; width: 42rpx; height: 48rpx"
      />
      <div
        v-if="item.recommend_reason"
        class="type-top pl24 pr24 flex align-items-center ml24 mr24 mb20 pt10 pb10"
      >
        <img src="@cdn?f899801e4347" style="width: 44rpx; height: 44rpx" />
        <div class="fs24 ml16" style="color: #584532">{{ item.recommend_reason }}</div>
      </div>
      <div class="pt4 pl24 pr24 pb24">
        <div class="flex">
          <u--image
            :src="item.product_url | cdnImgResize(120)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="ml24 flex flex-direction-column flex-1" style="max-width: 390rpx">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.title }}</div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ isShowSensitivePrice ? getNumberShow(item.price) : '??.?' }}</span>
              </div>
            </div>
            <div class="flex mt36">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ item.is_jx_product ? '带货佣金' : '公开佣金' }}
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']">
                  {{
                    (item.score_status === 1 ? item.score_cos_ratio : item.activity_cos_ratio) || item.cos_ratio
                  }}%
                </span>
              </div>
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                佣金
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >¥{{ item.activity_cos_fee || item.cos_fee }}</span
                >
              </div>
            </div>
            <div class="flex align-items-center nowrap mt12" @click.stop="onJumpVolume(item)">
              <span class="fs26 c666 mr8"
                >{{ itemText }}
                <span v-if="isWhiteUser" class="font-weight-600 c333 fs28 ml8">
                  {{ item.volume > 0 ? getNumberShow(item.volume) : '-' }}
                </span>
                <span v-else class="font-weight-600 c333 fs28 ml8">
                  {{ item.volume_value ? item.volume_value : '-' }}
                </span>
              </span>
              <div :style="{ width: chartWidth, height: '74rpx', transform: 'scale(0.7)' }">
                <uni-ec-canvas
                  v-if="hasPath(['info30_list'], item)"
                  ref="uni-ec-canvas"
                  :key="index"
                  :force-use-old-canvas="forceUseOldCanvas"
                  class="uni-ec-canvas flex-1"
                  :canvas-id="'uni-ec-canvas'"
                  :ec="setData(item)"
                  style="height: 74rpx"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option.js'
import { formatNumber, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { addFav, delFav } from '@/services/module/collect'
import { hasPath } from 'ramda'
import { addRecStoreGoods } from '@/services/module/store'
import { reportWxEvent, trackEvent } from '@/common/event'
import { isRelease, isStrictRelease } from '@/utils/env'
import {
  FROMINDEX_HOME,
  FROMINDEX_MINIPROGRAM_BOMB_LIST,
  FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
  FROMINDEX_MINIPROGRAM_IMAGE_SEVEN_DAY,
  FROMINDEX_MINIPROGRAM_IMAGE_THREE_DAY,
  FROMINDEX_MINIPROGRAM_IMAGE_TWO_HOURS
} from '@/utils/const/from-index'
import { SOURCE_POSITION_RANK_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { mapGetters } from 'vuex'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'HotCakeItem',
  components: {
    uniEcCanvas
  },
  inject: ['selectChange'],
  props: {
    item: {
      type: Object,
      default: () => {
        return {}
      }
    },
    index: {
      type: Number,
      default: () => 0
    },
    current: {
      type: Number,
      default: () => 0
    },
    itemText: {
      type: String,
      default: () => ''
    },
    currentTabs: {
      type: Number,
      default: () => 0
    },
    showEdit: {
      type: Boolean,
      default: () => false
    },
    isEditStatus: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      is_fav: this.item.is_fav,
      isStrictRelease,
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isWhiteUser', 'isShowSensitivePrice']),
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    },
    goodWidth() {
      // #ifdef H5
      return this.showEdit && this.isEditStatus ? '92%' : '100%'
      // #endif
      return '-webkit-fill-available'
    },
    chartWidth() {
      return this.showEdit && this.isEditStatus ? '160rpx' : '140rpx'
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    selectChangeItem() {
      this.selectChange(this.item)
    },
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    onClickDetail({ product_id, product_url }) {
      this.$emit('itemClickDetail')
      trackEvent('爆品榜', '点击', '商品', product_id)
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: do {
            if (this.currentTabs !== 2) {
              FROMINDEX_MINIPROGRAM_BOMB_LIST
            } else {
              const j = {
                0: FROMINDEX_MINIPROGRAM_IMAGE_TWO_HOURS,
                1: FROMINDEX_MINIPROGRAM_IMAGE_THREE_DAY,
                2: FROMINDEX_MINIPROGRAM_IMAGE_SEVEN_DAY
              }
              j[this.current]
            }
          },
          source_position: SOURCE_POSITION_RANK_CARD_TO_DETAIL
        },
        {
          cover: product_url ?? ''
        }
      )
    },
    addUser(item) {
      reportWxEvent('recommend_add_window')
      trackEvent('为你推荐', '点击', '添加橱窗', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id
        }
      })
      this.$emit('addUser', item)
    },
    async onCollect(item) {
      const { product_id } = item
      if (this.is_fav) {
        wx.showModal({
          content: '是否取消收藏',
          confirmColor: '#ff7752',
          success: async (res) => {
            if (res.confirm) {
              trackEvent('为你推荐', '点击', '取消收藏', '', {
                product_info: {
                  product_id: item.product_id,
                  activity_id: item.activity_id,
                  match_id: item.match_id,
                  ab_test: item.layerid_expid,
                  from_index: FROMINDEX_HOME,
                  index: this.index
                }
              })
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
                this.is_fav = false
              } catch (e) {
                console.log(e)
              }
            }
          }
        })
      } else {
        reportWxEvent('recommend_collection')
        trackEvent('为你推荐', '点击', '收藏', '', {
          product_info: {
            product_id: item.product_id,
            activity_id: item.activity_id,
            match_id: item.match_id,
            ab_test: item.layerid_expid,
            from_index: FROMINDEX_HOME,
            index: this.index
          }
        })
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
          this.is_fav = true
        } catch (e) {
          console.log(e)
        }
      }
    },
    // 换高佣
    async addStore(item) {
      try {
        const heightCosRatio = item?.tag?.heightCosRatio
        const {
          data: { errMsg, errCode }
        } = await addRecStoreGoods({
          access_id: heightCosRatio?.access_id - 0,
          add_source: FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY,
          products: [
            {
              product_id: item?.product_id_str,
              activity_url: heightCosRatio?.activity_url
            }
          ]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '替换成功',
          icon: 'none'
        })
      } catch (e) {
        console.log(e)
      }
    },
    onJumpDetail(item) {
      trackEvent('为你推荐', '点击', '查看素材', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: FROMINDEX_HOME,
          index: this.index
        }
      })
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_HOME,
          isFromVideo: true
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    onJumpVolume(item) {
      trackEvent('爆品榜', '点击', '商品', item.product_id)
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: do {
            if (this.currentTabs !== 2) {
              FROMINDEX_MINIPROGRAM_BOMB_LIST
            } else {
              const j = {
                0: FROMINDEX_MINIPROGRAM_IMAGE_TWO_HOURS,
                1: FROMINDEX_MINIPROGRAM_IMAGE_THREE_DAY,
                2: FROMINDEX_MINIPROGRAM_IMAGE_SEVEN_DAY
              }
              j[this.current]
            }
          },
          isFromVolume: true,
          index: this.index
        },
        {
          cover: item.product_url ?? ''
        }
      )
    },
    isShowStore(item) {
      if (item?.tag?.heightCosRatio?.access_id) {
        return true
      } else {
        return false
      }
    },
    isShowVideo(item) {
      if (item?.aweme_video?.aweme_info?.aweme_title) {
        return true
      }
      return false
    }
  }
}
</script>

<style lang="scss" scoped>
.type-top {
  background: rgb(254 182 125 / 10%);
  border-radius: 12rpx;
}

.goods {
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.hot-goods {
  background: rgb(216 216 216 / 10%);
  border-radius: 16rpx;
}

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

.item-no-label {
  color: #666;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}

.aweme-bg {
  position: absolute;
  top: 16rpx;
  bottom: 16rpx;
  left: 16rpx;
  z-index: 100;
  width: 82rpx;
  height: 82rpx;
  background: rgb(0 0 0 / 20%);
  border-radius: 16rpx;
}
</style>
