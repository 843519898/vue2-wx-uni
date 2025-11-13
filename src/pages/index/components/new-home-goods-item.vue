<template>
  <div :id="`home-goods-item${index}`" class="relative" @click="onClickDetail(item)">
    <div class="goods pt20">
      <div class="pt4 pl24 pr24 pb24">
        <div class="flex">
          <div class="flex-shrink-0 w-220 h-220">
            <div class="custom-image-container">
              <div v-if="imageLoading" class="image-loading">
                <div class="css-loading"></div>
              </div>
              <img
                :src="item.cover | cdnImgResize(140)"
                :class="['custom-image', { 'image-loaded': !imageLoading }]"
                @load="onImageLoad"
                @error="onImageError"
              />
            </div>
          </div>
          <div class="ml-16 flex flex-direction-column justify-content-space-between flex-1">
            <div class="relative -top-12">
              <div class="ellipsis-1">
                <span class="text-24 text-#333 font-500">{{ item.title }}</span>
              </div>
              <div v-if="isRelease" class="flex">
                <rich-text :nodes="nodesImgList"></rich-text>
              </div>
              <div
                v-if="item.recommend_reason && isRelease"
                class="text-20 pt-2 pb-2 pl-4 pr-4 bg-#FDF4E8 rounded-4 ellipsis flex-shrink-0 text-#AF7635 nowrap in-block"
              >
                {{ item.recommend_reason }}
              </div>
            </div>
            <div class="flex justify-content-space-between">
              <div class="flex-1">
                <div class="flex align-items-center nowrap relative bottom-4" @click.stop="onJumpVolume(item)">
                  <div v-if="isShowSensitivePrice" class="fs22 text-[#111111]">
                    ¥<span class="ml-4 num-font-light fs-24">{{ getNumberShow(item.price / 100) }}</span>
                  </div>
                  <span class="fs20 mr-8 ml-16 text-#AAAABA"
                    >{{ sellName
                    }}<span v-if="isWhiteUser" class="ml-4 num-font">{{
                      item.volume > 0 ? getNumberShow(item.volume) : '-'
                    }}</span
                    ><span v-else class="ml-4 num-font">{{
                      item.volume_value ? item.volume_value : '-'
                    }}</span></span
                  >
                  <uni-ec-canvas
                    v-if="hasPath(['info30_list'], item)"
                    ref="uni-ec-canvas"
                    :force-use-old-canvas="forceUseOldCanvas"
                    class="uni-ec-canvas flex-shrink-0"
                    :canvas-id="'uni-ec-canvas'"
                    :ec="setData(item)"
                    style="width: 180rpx; height: 40rpx"
                  />
                </div>
                <div class="flex justify-between items-center nowrap">
                  <div
                    v-if="item.activity_cos_ratio"
                    class="flex bg-#FF5628 h-40 rounded-4 relative pt-2 pr-2 pb-2"
                  >
                    <img src="@cdn?8f532140b756" class="w-24 h-16 absolute -top-8 left-32" />
                    <div class="flex-center h-40 pl-6 pr-6 rounded-4">
                      <span class="fs-20 text-#fff">带货佣金</span>
                      <span class="fs-24 text-#fff font-weight-600 ml-4"
                        >{{ item.score_status === 1 ? item.score_cos_ratio : item.activity_cos_ratio }}%</span
                      >
                    </div>
                    <!-- <div class="flex-center pl-6 pr-6 rounded-4 ml-6 bg-#FFF">
                      <span class="fs-20 text-#FF5628 mr-4 relative -bottom-1">赚</span>
                      <span class="text-[#FF5628] fs-20 relative -bottom-1 num-font">¥</span>
                      <span class="text-[#FF5628] font-weight-600 fs-24 num-font">{{
                        getNumberFloorShow(item.activity_cos_fee / 100)
                      }}</span>
                    </div> -->
                  </div>
                  <div v-else class="flex bg-#F6F6F6 h-40 rounded-4 relative pt-2 pr-2 pb-2">
                    <img src="@cdn?4d385d567a48" class="w-24 h-16 absolute -top-8 left-32" />
                    <div class="flex-center h-40 pl-6 pr-6 rounded-4">
                      <span class="fs-20 text-#333">公开佣金</span>
                      <span class="fs-24 text-#333 font-weight-600 ml-4">{{ item.cos_ratio }}%</span>
                    </div>
                    <!-- <div class="flex-center pl-6 pr-6 rounded-4 ml-6 bg-#FF5628">
                      <span class="fs-20 text-#FFF mr-4 relative -bottom-1">赚</span>
                      <span class="text-[#FFF] fs-20 relative -bottom-1 num-font">¥</span>
                      <span class="text-[#FFF] font-weight-600 fs-24 num-font">{{
                        getNumberFloorShow(item.cos_fee / 100)
                      }}</span>
                    </div> -->
                  </div>
                  <div v-if="isRelease" class="flex align-items-end nowrap">
                    <div class="relative -bottom-2" @click.stop="addUser(item)">
                      <u-button
                        type="primary"
                        color="#FFFFFF"
                        shape="circle"
                        :custom-style="{
                          width: '120rpx',
                          height: '56rpx',
                          fontSize: '24rpx',
                          fontWeight: 600,
                          color: '#FF5628',
                          border: '2rpx solid #FF5628'
                        }"
                        >加橱窗
                      </u-button>
                    </div>
                  </div>
                </div>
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
import echartOption from '@/chart-config/home/line-chart-option'
import { formatNumber, getImageInfo, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { hasPath, take, takeLast } from 'ramda'
import { reportWxEvent, trackEvent } from '@/common/event'
import { SourcePositionAction } from '@/utils/source-point/action'
import { SOURCE_POSITION_HOME_CARD, SOURCE_POSITION_HOME_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { FROM_INDEX_NEW_HOME, FROMINDEX_HOME } from '../../../utils/const/from-index'
import { TrackExposure } from '@/utils/trackExposure'
import { getNumberFloorShow } from '../../../utils/tools'
import { mapGetters } from 'vuex'
import { isRelease } from '@/utils/env'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'NewHomeGoodsItem',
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
    },
    isCurrentPalletIndex: {
      type: Number,
      default: () => 0
    },
    indexInList: {
      type: Number,
      default: () => 0
    },
    sellName: {
      type: String,
      default: () => '7日售'
    }
  },
  data() {
    return {
      is_fav: this.item.is_fav,
      trackExposureInstance: null,
      materialInfo: {},
      nodesImgList: [],
      isRelease,
      imageLoading: true
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice']),
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
    },
    reasonHeight() {
      if (this.item.author_count && this.item.jx_material_status === 2) {
        return 'max-w-160'
      }
      if (this.item.author_count || this.item.jx_material_status === 2) {
        return 'max-w-300'
      }
      return 'max-w-400'
    }
  },
  mounted() {
    this.trackExposure()
    this.nodesImg()
  },
  beforeDestroy() {
    this?.trackExposureInstance?.dispose?.()
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    take,
    takeLast,
    getNumberFloorShow,
    onImageLoad() {
      this.imageLoading = false
    },
    onImageError() {
      this.imageLoading = false
    },
    trackExposure() {
      const observerInstance = this.createIntersectionObserver()
      const opt = {
        observerInstance: observerInstance,
        observerTarget: `#home-goods-item${this.index}`,
        keyItem: this.item,
        trackEvent: (list) => {
          // TODO list 合并上报
          this.$emit('goodsExposure', { item: this.item, index: this.index })
          this.trackExposureInstance?.disconnect()
        },
        visibleRatio: 0.7,
        stayTime: 1500,
        debugOption: {
          onlySuccess: true
        }
      }

      this.trackExposureInstance = new TrackExposure(opt)
      this.trackExposureInstance.track()
    },
    setData({ info30_list } = {}) {
      return echartOption(info30_list |> takeLast(7))
    },
    onSetObj(obj) {
      this.materialInfo = obj
    },
    onClickDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.isCurrentPalletIndex ? FROM_INDEX_NEW_HOME : FROMINDEX_HOME,
          source_position: SOURCE_POSITION_HOME_CARD_TO_DETAIL,
          ab_test: item.layerid_expid,
          index_in_list: this.indexInList
        },
        {
          cover: item.cover ?? ''
        }
      )
      this.$emit('itemClickDetail', item)
      trackEvent('为你推荐', '点击', '查看商品详情', '', {
        product_info: {
          product_id: item.product_id,
          activity_id: item.activity_id,
          match_id: item.match_id,
          ab_test: item.layerid_expid,
          from_index: this.isCurrentPalletIndex ? FROM_INDEX_NEW_HOME : FROMINDEX_HOME,
          index: this.index,
          user_last_levl: item.user_last_levl,
          dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(',')
        }
      })
      if (this.isCurrentPalletIndex === 0) {
        reportWxEvent('comprehensivelist_click_clickonproductdetails')
        trackEvent('ComprehensiveList', 'Click', 'Clickonproductdetails')
      } else {
        reportWxEvent('listofpallets_click_clickonproductdetails')
        trackEvent('Listofpallets', 'Click', 'Clickonproductdetails')
      }
    },
    addUser(item) {
      if (this.isCurrentPalletIndex === 0) {
        reportWxEvent('comprehensivelist_click_addshowcase')
        trackEvent('ComprehensiveList', 'Click', 'Addshowcase', '', {
          ab_test: item.layerid_expid
        })
      } else {
        reportWxEvent('listofpallets_click_addshowcase')
        trackEvent('Listofpallets', 'Click', 'Addshowcase', '', {
          ab_test: item.layerid_expid
        })
      }
      SourcePositionAction('AddShowcase', SOURCE_POSITION_HOME_CARD)
      this.$emit('addUser', item)
    },
    onJumpVolume(item) {
      if (this.isCurrentPalletIndex === 0) {
        reportWxEvent('comprehensivelist_click_clickonproductdetails')
        trackEvent('ComprehensiveList', 'Click', 'Clickonproductdetails')
      } else {
        reportWxEvent('listofpallets_click_clickonproductdetails')
        trackEvent('Listofpallets', 'Click', 'Clickonproductdetails')
      }
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.isCurrentPalletIndex ? FROM_INDEX_NEW_HOME : FROMINDEX_HOME,
          isFromVolume: true
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    async nodesImg() {
      const list = this.item.tag_list |> take(3)
      for (const item of list) {
        const link = item.is_link ? item.link_img : item.img
        const { width, height } = await getImageInfo(link)
        const x = (width * 14) / height
        this.nodesImgList.push({
          name: 'img',
          attrs: {
            src: item.img,
            style: `width: ${x}px;height: 14px;margin-right: 4px`
          }
        })
      }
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

.item-no-label {
  color: #666;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}

.css-loading {
  width: 40rpx;
  height: 40rpx;
  border: 4rpx solid rgb(255 86 40 / 20%);
  border-top: 4rpx solid #ff5628;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.custom-image-container {
  position: relative;
  width: 220rpx;
  height: 220rpx;
  overflow: hidden;
  background-color: #f5f5f5;
  border-radius: 12rpx;
}

.image-loading {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: flex;
  width: 100%;
  height: 100%;
  background-color: #f5f5f5;
  align-items: center;
  justify-content: center;
}

.custom-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12rpx;
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.custom-image.image-loaded {
  opacity: 1;
}
</style>
