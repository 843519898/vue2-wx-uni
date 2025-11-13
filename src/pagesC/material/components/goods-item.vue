<template>
  <div class="relative" @click="onClickDetail(item)">
    <template v-if="!isRelease">
      {{ item.product_range === 1 }}
    </template>
    <div class="pt20">
      <div class="pt4">
        <div class="flex relative">
          <u--image
            :src="item.cover | cdnImgResize(180)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            class="flex-shrink-0"
          ></u--image>
          <div
            v-if="item.promotion_status !== 2"
            class="br8 z2 absolute flex align-items-center justify-content-center"
            style="top: 0; left: 0; width: 240rpx; height: 240rpx; background: rgb(0 0 0 / 20%)"
          >
            <image :src="require('@cdn?6015f56fefab')" style="width: 110rpx; height: 110rpx" />
          </div>
          <div class="ml24 flex flex-direction-column flex-1">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.title }}</div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ isShowSensitivePrice ? item.price / 100 : '??.?' }}</span>
              </div>
            </div>
            <div class="flex mt36">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ item.is_jx_product ? '蝉选高佣' : '公开佣金' }}
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >{{ item.activity_cos_ratio || item.cos_ratio }}%</span
                >
              </div>
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >¥{{ Math.floor(item.activity_cos_fee || item.cos_fee) / 100 }}</span
                >
              </div>
            </div>
            <div class="flex align-items-center nowrap justify-content-space-between mt12">
              <span class="fs26 c666"
                >近30天销量
                <span v-if="isWhiteUser" class="font-weight-600 c333 fs28 ml8">
                  {{ item.day30_volume > 0 ? getNumberShow(item.day30_volume) : '-' }}</span
                >
                <span v-else class="font-weight-600 c333 fs28 ml8">{{
                  item.day30_volume_value ? item.day30_volume_value : '-'
                }}</span>
              </span>
              <uni-ec-canvas
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData(item)"
                style="width: 220rpx; height: 74rpx"
              ></uni-ec-canvas>
            </div>
          </div>
        </div>
        <div class="flex justify-content-end mt24">
          <div
            v-if="item.is_jx_product"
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
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option'
import { formatNumber, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { addFav, delFav } from '@/services/module/collect'
import { hasPath } from 'ramda'
import { addRecStoreGoods } from '@/services/module/store'
import { FROMINDEX_MINIPROGRAM_HOME_CHOICE_LIBRARY } from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import { isRelease } from '@/utils/env'
import { SourcePositionAction } from '@/utils/source-point/action'
import { SOURCE_POSITION_INSPIRATION_CARD_TO_INSPIRATION_DETAIL } from '@/utils/source-point/const'
import { mapGetters } from 'vuex'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'GoodsItem',
  components: {
    uniEcCanvas
  },
  props: {
    from_index: {
      type: String,
      default: () => ''
    },
    item: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      is_fav: this.item.is_fav,
      isRelease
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
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    setData({ info30_list }) {
      return echartOption(info30_list)
    },
    onClickDetail(item) {
      // console.log('item', item)
      // if (item.product_range !== 1) {
      //   const path = '/pages/promotion/detail?id=' + item.promotion_id
      //   console.log('path', path)
      //   uni.navigateToMiniProgram({
      //     appId: 'wxad655dcf180ba09b',
      //     path,
      //     envVersion: require('@/../get-version-env')(),
      //     success: (res) => {
      //       // 打开成功
      //       console.log('打开成功', res)
      //     },
      //     fail: (err) => {
      //       console.log(err)
      //     }
      //   })
      //   return
      // }
      // if (item.promotion_status !== 2) {
      //   uni.showToast({
      //     title: '该商品已下架',
      //     icon: 'none'
      //   })
      //   return
      // }
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.from_index
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    addUser(item) {
      SourcePositionAction('AddShowcase', SOURCE_POSITION_INSPIRATION_CARD_TO_INSPIRATION_DETAIL)
      reportWxEvent('recommend_add_window')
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
                  match_id: item.match_id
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
