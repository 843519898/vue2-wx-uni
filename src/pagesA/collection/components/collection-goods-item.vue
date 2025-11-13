<template>
  <div class="relative pl12 pr12 pb12" @click="onClickDetail(item)">
    <div class="goods pt12">
      <div class="pt4">
        <div class="flex">
          <div style="width: 240rpx" class="relative">
            <u--image :src="item.cover | cdnImgResize(90)" :width="120" :height="120" :radius="10"></u--image>
            <div
              v-if="item.promotion_status !== 2 && item.promotion_status !== 0"
              class="br8 z2 absolute flex align-items-center justify-content-center"
              style="top: 0; left: 0; width: 240rpx; height: 240rpx; background: rgb(0 0 0 / 20%)"
            >
              <image :src="require('@cdn?6015f56fefab')" style="width: 110rpx; height: 110rpx" />
            </div>
          </div>
          <div class="ml12 flex flex-direction-column flex-1">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.title }}</div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ item.price }}</span>
              </div>
            </div>
            <div class="flex mt18">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ item.is_jx_product ? '蝉选高佣' : '公开佣金' }}
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >{{ item.activity_cos_ratio || item.cos_ratio }}%</span
                >
              </div>
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']">¥{{ makeMoney }}</span>
              </div>
            </div>
            <div class="flex align-items-center nowrap justify-content-space-between mt12">
              <span class="fs26 c666"
                >近30天销量<span class="font-weight-600 c333 fs28 ml8">{{
                  item.volumn_info.day30_volume > 0 ? getNumberShow(item.volumn_info.day30_volume) : '-'
                }}</span>
              </span>
              <uni-ec-canvas
                v-if="hasPath(['volumn_info', 'info30_list'], item)"
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas flex-shrink-0"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData(item)"
                style="width: 180rpx; height: 74rpx"
              />
            </div>
          </div>
        </div>
        <div class="flex justify-content-end mt24">
          <div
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
import { FROMINDEX_HOME, FROMINDEX_MINIPROGRAM_COLLECT_GOOD } from '@/utils/const/from-index'
import { SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD } from '@/utils/const/add-source'
import { reportWxEvent, trackEvent } from '@/common/event'
import { isRelease } from '@/utils/env'
import { mapGetters } from 'vuex'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'CollectionGoodsItem',
  components: {
    uniEcCanvas
  },
  props: {
    item: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      isRelease,
      is_fav: this.item.is_fav
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser']),
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    },
    makeMoney() {
      if (!this.item.cos_ratio) return ''
      return ((this.item.cos_ratio * this.item.price) / 100).toFixed(2)
    }
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    setData({ volumn_info } = {}) {
      return echartOption(volumn_info?.info30_list)
    },
    onClickDetail(item) {
      if (item.promotion_status !== 2) {
        uni.showToast({
          title: '商品已过期',
          icon: 'none'
        })
        return
      }
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_MINIPROGRAM_COLLECT_GOOD
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    addUser(item) {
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
        trackEvent('为你推荐', '点击', '收藏', '', {
          product_info: {
            product_id: item.product_id,
            activity_id: item.activity_id,
            match_id: item.match_id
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
    onJumpDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_HOME,
          isFromVideo: true,
          add_source: SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    onJumpVolume(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_HOME,
          isFromVolume: true,
          add_source: SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD
        },
        {
          cover: item.cover ?? ''
        }
      )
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
