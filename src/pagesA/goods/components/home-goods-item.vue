<template>
  <div :id="`home-goods-item${index}`" class="relative" @click="onClickDetail(item)">
    <div class="goods pt20">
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
            :src="item.cover | cdnImgResize(140)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            style="min-width: 240rpx"
          ></u--image>
          <div class="ml24 flex flex-direction-column flex-1">
            <div>
              <div class="ellipsis-1">
                <div
                  v-if="item.high_ratio_group_info.original_ratio"
                  class="h-60 w-120 bg-gradient-to-r from-[#FFA086] to-[#FF5628] flex-center fs-24 cfff inline pt-3 pb-2 pl-6 pr-6 rounded-6 mr-8 font-weight-600"
                >
                  高佣团
                </div>
                <image
                  v-if="item.presell_type === 1"
                  :src="require('@cdn?e923e3bee9c9')"
                  style="width: 64rpx; height: 40rpx; margin-bottom: -8rpx"
                  class="mr8"
                ></image>
                <span class="fs32 font-weight-600 c333">{{ item.title }}</span>
              </div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ getNumberShow(item.price / 100) }}</span>
              </div>
            </div>
            <div
              v-if="item.high_ratio_group_info.original_ratio"
              class="h-46 rounded-8 bg-gradient-to-r from-[#FFE0D5] to-[#FBE8DB] mt-36 flex relative"
            >
              <div
                class="rounded-8 rounded-br-40 bg-gradient-to-r from-[#FF9183] to-[#FF5628] w-220 flex-shrink-0 cfff fs-24 pl-16 flex align-items-center"
              >
                参团高佣<span class="num-font font-weight-600 ml-4"
                  >{{ item.high_ratio_group_info.target_ratio }}%</span
                >
              </div>
              <img src="@cdn?5702a0d9790c" class="w-60 h-60 absolute -bottom-2 left-180" />
              <div
                class="flex flex-1 align-items-center justify-content-end text-[#EA4542] fs-24 text-decoration-line-through pr-36"
              >
                原佣金{{ item.high_ratio_group_info.original_ratio }}%
              </div>
            </div>
            <div v-else class="flex mt-36">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ item.activity_cos_ratio ? '蝉选高佣' : '公开佣金' }}
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >{{ item.activity_cos_ratio || item.cos_ratio }}%</span
                >
              </div>
              <div v-if="isRelease" class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                赚
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >¥{{ (item.activity_cos_fee || item.cos_fee) / 100 }}</span
                >
              </div>
            </div>
            <div
              class="flex align-items-center nowrap justify-content-space-between mt12"
              @click.stop="onJumpVolume(item)"
            >
              <span class="fs26 c666 mr8"
                >30日销量<span class="font-weight-600 c333 fs28 ml8">{{
                  item.day30_volume > 0 ? getNumberShow(item.day30_volume) : '-'
                }}</span></span
              >
              <uni-ec-canvas
                v-if="hasPath(['info30_list'], item)"
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas flex-shrink-0"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData(item)"
                style="width: 200rpx; height: 74rpx"
              />
            </div>
          </div>
        </div>

        <div v-if="isShowVideo(item)" class="hot-goods flex p16 mt24 relative" @click.stop="onJumpDetail(item)">
          <div
            v-if="item.jx_material_status === 2"
            class="w-82 flex-shrink-0 h-82 br16 bg-[#10BA82] cfff font-weight-600 fs22 flex-center text-align-center mr16"
          >
            免费<br />素材
          </div>
          <div class="w-82 h-82 relative">
            <u--image
              :src="
                hasPath(['aweme_video', 'aweme_info', 'aweme_cover'], item)
                  ? item.aweme_video.aweme_info.aweme_cover || ''
                  : ''
              "
              width="82rpx"
              height="82rpx"
              radius="16rpx"
              style="min-width: 82rpx"
            >
            </u--image>
            <div class="aweme-bg flex align-items-center justify-content-center">
              <u-icon name="play-right-fill" color="#ffffff" size="16"></u-icon>
            </div>
          </div>
          <div class="flex flex-direction-column justify-content-space-between ml12 flex-1">
            <div class="ellipsis-1 fs26 c000">
              {{
                hasPath(['aweme_video', 'aweme_info', 'aweme_title'], item)
                  ? item.aweme_video.aweme_info.aweme_title
                  : '-'
              }}
            </div>
            <div class="fs22 c999">
              <span
                >30天销量<span class="ml16">{{
                  hasPath(['aweme_video', 'aweme_info', 'volume'], item)
                    ? getNumberShow(item.aweme_video.aweme_info.volume)
                    : '-'
                }}</span></span
              >
            </div>
          </div>
          <div class="flex align-items-center justify-content-end" style="min-width: 64rpx">
            <u-icon name="arrow-right" class="c333 fs12"></u-icon>
          </div>
        </div>
        <div
          v-if="isShowMaterial(item)"
          class="hot-goods flex align-items-center p16 mt24 relative"
          @click.stop="onJumpDetail(item)"
        >
          <div
            class="w-112 flex-shrink-0 h-48 br16 bg-[#10BA82] cfff font-weight-600 fs22 flex-center text-align-center mr18"
          >
            免费素材
          </div>
          <div class="flex-1 c333 fs24">{{ materialInfo.video_count }}视频/{{ materialInfo.photo_count }}图片</div>
          <div class="flex align-items-center justify-content-end" style="min-width: 64rpx">
            <u-icon name="arrow-right" class="c333 fs12"></u-icon>
          </div>
        </div>
        <div v-if="!isStrictRelease">
          {{ item.match_id }}
          <div>7日销量:{{ item.day7_volume > 0 ? getNumberShow(item.day7_volume) : '-' }}</div>
          <div>评分:{{ item.score }}</div>
        </div>
        <div class="flex justify-content-end mt24">
          <div
            class="flat-button flex align-items-center justify-content-center c666 fs28 font-weight-600"
            @click.stop="onCollect(item)"
          >
            {{ is_fav ? '已收藏' : '收藏' }}
          </div>
          <div
            v-if="isShowStore(item)"
            class="add-button flex align-items-center justify-content-center cfff ml20 fs28 font-weight-600"
            @click.stop="addStore(item)"
          >
            换高佣
          </div>
          <div
            v-else
            class="add-button flex align-items-center justify-content-center cfff ml20 fs28 font-weight-600"
            @click.stop="addUser(item)"
          >
            加橱窗
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { reportWxEvent, trackEvent } from '@/common/event'
import { cmmRoutes } from '@/routes'
import { addFav, delFav } from '@/services/module/collect'
import { addRecStoreGoods } from '@/services/module/store'
import { FROMINDEX_HOME, FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY } from '@/utils/const/from-index'
import { isRelease, isStrictRelease } from '@/utils/env'
import { SourcePositionAction } from '@/utils/source-point/action'
import { SOURCE_POSITION_HOME_CARD, SOURCE_POSITION_HOME_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { formatNumber, getNumberShow } from '@/utils/tools'
import { hasPath } from 'ramda'
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'HomeGoodsItem',
  components: {
    uniEcCanvas
  },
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
    }
  },
  data() {
    return {
      is_fav: this.item.is_fav,
      isStrictRelease,
      isRelease,
      materialInfo: {}
    }
  },
  computed: {
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    onSetObj(obj) {
      this.materialInfo = obj
    },
    onClickDetail(item) {
      this.$emit('itemClickDetail')
      trackEvent('为你推荐', '点击', '查看商品详情', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: FROMINDEX_HOME,
          index: this.index,
          user_last_levl: item.user_last_levl
        }
      })
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_HOME,
          source_position: SOURCE_POSITION_HOME_CARD_TO_DETAIL,
          ab_test: item.layerid_expid
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    addUser(item) {
      reportWxEvent('recommend_add_window')
      SourcePositionAction('AddShowcase', SOURCE_POSITION_HOME_CARD)
      trackEvent('为你推荐', '点击', '添加橱窗', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid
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
                  index: this.index,
                  user_last_levl: item.user_last_levl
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
            index: this.index,
            user_last_levl: item.user_last_levl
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
          index: this.index,
          user_last_levl: item.user_last_levl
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
      trackEvent('为你推荐', '点击', '查看曲线', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: FROMINDEX_HOME,
          index: this.index,
          user_last_levl: item.user_last_levl
        }
      })
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_HOME,
          isFromVolume: true,
          index: this.index
        },
        {
          cover: item.cover ?? ''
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
    },
    isShowMaterial(item) {
      if (!item?.aweme_video?.aweme_info?.aweme_title && item.jx_material_status === 2) {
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
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  background: rgb(0 0 0 / 20%);
  border-radius: 16rpx;
}
</style>
