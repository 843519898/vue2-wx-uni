<template>
  <div class="mb24 bg-f br24 p24 flex" @click.stop="onClickItem(item)">
    <div class="relative">
      <u--image
        :src="item.video_cover_url | cdnImgResize(200)"
        width="200rpx"
        height="320rpx"
        radius="24rpx"
        class="flex-shrink-0"
      ></u--image>
      <div class="image-bottom cfff flex align-items-center pl16 fs20">
        {{ item.video_count > 0 ? `${item.video_count}个视频 ` : ''
        }}{{ item.photo_count > 0 ? `${item.photo_count}张图片 ` : '' }}
      </div>
      <div v-if="item.download_permission !== 1" class="image-top cfff flex align-items-center pl16 fs20">
        {{ formatTime(item.download_start_time, 'MM.DD') }}发布
      </div>
      <template v-if="isHasMaterialBelong">
        <div
          :class="[
            'absolute right-0 top-0 w-44 h-60 flex-center text-align-center',
            item.material_belong === 1 ? 'bg-[#FF5628]' : 'bg-[#00C6A5]'
          ]"
          style="z-index: 10; line-height: 24rpx; border-radius: 0 16rpx"
        >
          <span class="fs18 font-weight-500 cfff">{{ item.material_belong === 1 ? '蝉选原创' : '商家自制' }}</span>
        </div>
      </template>
    </div>
    <div class="flex flex-direction-column justify-content-space-between ml24 flex-1">
      <div @click.stop="onClickGoods(item)">
        <div class="flex">
          <u--image
            :src="
              hasPath(['product_info', 'cover'], item) ? solveCdnImgUrlResize(84, item.product_info.cover) : ''
            "
            width="84rpx"
            height="84rpx"
            radius="8rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="flex flex-direction-column justify-content-space-between ml10">
            <div class="ellipsis-1 c333 fs24">
              {{
                hasPath(['product_info', 'title'], item) ? solveCdnImgUrlResize(84, item.product_info.title) : '--'
              }}
            </div>
            <div class="font-weight-600 num-font fs28 c333">
              ¥<span>{{
                isShowSensitivePrice
                  ? hasPath(['product_info', 'price'], item)
                    ? item.product_info.jx_status === 2
                      ? item.product_info.activity_price / 100
                      : item.product_info.price / 100
                    : '--'
                  : '??.?'
              }}</span>
            </div>
          </div>
        </div>
        <div class="flex mt30">
          <div class="pt8 pb6 pl11 pr11 br8 cff5628 fs24" style="background: rgb(255 95 95 / 8%)">
            {{ item.product_info.jx_status === 2 ? '带货佣金' : '公开佣金'
            }}<span class="ml6 font-weight-600"
              >{{
                item.product_info.jx_status === 2
                  ? item.product_info.activity_cos_ratio
                  : item.product_info.cos_ratio
              }}%</span
            >
          </div>
          <div class="pt8 pb6 pl11 pr11 br8 cff5628 fs24 ml8" style="background: rgb(255 95 95 / 8%)">
            佣金
            <span class="ml6 font-weight-600"
              >¥{{
                item.product_info.jx_status === 2
                  ? item.product_info.activity_cos_fee / 100
                  : item.product_info.cos_fee / 100
              }}</span
            >
          </div>
        </div>
      </div>
      <div>
        <div
          v-if="item.download_permission === 1 || item.download_permission === 4"
          style="height: 80rpx; background: #fff2f2"
          class="br16 flex align-items-center pl24 justify-content-space-between overflow-hidden"
        >
          <div class="fs24 flex ui-count-down align-items-center">
            <u-count-down
              :time="forMartTime(item)"
              format="HH:mm:ss"
              class="fs24 num-font font-semibold"
              @finish="onFinishTime"
            ></u-count-down>
            <span class="ml8 fs20 c333">后开放领取</span>
          </div>
          <div
            style="width: 120rpx; height: 80rpx; background: #00c6a5"
            class="flex-shrink-0 cfff font-weight-600 fs24 flex align-items-center justify-content-center"
          >
            {{ item.subscribe_status === 1 ? '已订阅' : '订阅' }}
          </div>
        </div>
        <div v-else class="flex w100p justify-content-space-between items-center">
          <div class="flex flex-col">
            <div style="min-width: 20rpx" class="flex align-items-end">
              <div
                v-for="(itemImg, index) in item.lingqu_authors"
                :key="index"
                class="flex align-items-center justify-content-center bg-f relative br40"
                :style="{
                  transform: `translateX(${-index * 20}rpx)`,
                  zIndex: 100 - index,
                  width: '50rpx',
                  height: '50rpx'
                }"
              >
                <u--image
                  :src="itemImg.avatar | cdnImgResize(40)"
                  width="40rpx"
                  height="40rpx"
                  radius="50%"
                ></u--image>
              </div>
            </div>
            <span v-if="item.lingqu_authors.length !== 0" class="fs20 c333 relative nowrap"
              >{{ item.lingqu_author_count }}个达人已下载</span
            >
          </div>
          <div v-if="item.lingqu_status === 2" class="flex items-center">
            <div
              style="width: 70rpx; height: 70rpx"
              class="bg-#f3f5f7 br16 flex align-items-center justify-content-center relative mr-12"
            >
              <img src="@cdn?555fce388421" class="w-24 h-24" />
              <!-- <div class="absolute upload-button cfff font-weight-600 fs16">免费</div> -->
            </div>
            <div
              class="bg-#FF5628 br16 flex align-items-center justify-content-center fs20 cfff font-weight-500 h-70 px-20"
              @click.stop="onClickOneKey"
            >
              一键成片
            </div>
          </div>

          <div
            v-if="item.lingqu_status === 1"
            style="width: 120rpx; height: 80rpx"
            class="bg-FF5628 br16 flex align-items-center justify-content-center fs24 cfff font-weight-600"
          >
            <span>已下载</span>
          </div>
          <div
            v-if="item.lingqu_status === 3"
            style="width: 120rpx; height: 80rpx"
            class="bg-FF5628 br16 flex align-items-center justify-content-center fs24 cfff font-weight-600 relative"
          >
            <span>不可下载</span>
            <div style="top: 0; right: 0; bottom: 0; left: 0; opacity: 0.5" class="absolute bg-f"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { hasPath } from 'ramda'
import { cmmRoutes } from '@/routes'
import { myCache } from '@/utils/storage'
import { formatTime, solveCdnImgUrlResize } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { CX_MASTERIAL_LIST_GOODS } from '@/utils/const/from-index'
import { getHasSubscribe } from '@/services/module/user.js'
import { exitLogin } from '@/common/login'
import { setMasterialSubscribe } from '@/services/module/material'
import { reportWxEvent, trackEvent } from '@/common/event'
import {
  SOURCE_POSITION_MATERIAL_CARD_RELATE_TO_DETAIL,
  SOURCE_POSITION_MATERIAL_CARD_TO_MATERIAL_APL_DETAIL
} from '@/utils/source-point/const'

export default {
  name: 'OriginalMaterialItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    isHasWxStatus: {
      type: Boolean,
      default: () => true
    },
    isHasMaterialBelong: {
      type: Boolean,
      default: () => true
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isShowSensitivePrice']),
    miniProgramClickCacheKey() {
      return `matteria_visited_ids_${this.token}`
    }
  },
  methods: {
    onClickOneKey() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    },
    hasPath,
    solveCdnImgUrlResize,
    formatTime,
    forMartTime({ download_start_time }) {
      if (download_start_time) {
        const timestamp = Date.parse(new Date())
        const startTime = Date.parse(new Date(download_start_time))
        return startTime - timestamp
      }
    },
    onSubscribe({ subscribe_status, tg_id, product_id, material_id }) {
      if (subscribe_status === 1) {
        uni.showModal({
          title: '订阅通知',
          content: '是否取消订阅消息',
          confirmColor: '#FF5628',
          success: async (res) => {
            if (res.confirm) {
              try {
                const {
                  data: { data, errCode, errMsg }
                } = await setMasterialSubscribe({
                  tg_id,
                  wx_status: 2
                })
                if (errCode !== 0) {
                  uni.showToast({
                    title: errMsg,
                    icon: 'none'
                  })
                  return
                }
                uni.showToast({
                  title: '取消订阅成功',
                  icon: 'none'
                })
                this.$emit('onResetPage')
              } catch (e) {
                console.log(e)
              }
            }
          }
        })
      } else {
        uni.showModal({
          title: '订阅通知',
          content: '订阅后，您将第一时间收到推送视频开放下载消息',
          confirmColor: '#FF5628',
          success: async (res) => {
            if (res.confirm) {
              const {
                data: { data, errMsg, errCode }
              } = await getHasSubscribe()
              if (!errCode) {
                if (data.hasUnionId === false) {
                  wx.showModal({
                    content: '你还未进行微信授权登录，请先退出登录使用微信授权登录',
                    confirmColor: '#ff7752',
                    confirmText: '去登录',
                    success: (res) => {
                      if (res.confirm) {
                        this.confirmOut()
                      }
                    }
                  })
                  return
                } else if (data.step == 1) {
                  this.$emit('onOpenPopup')
                  return
                }
              }
              try {
                const {
                  data: { data, errCode, errMsg }
                } = await setMasterialSubscribe({
                  tg_id,
                  wx_status: 1
                })
                if (errCode !== 0) {
                  uni.showToast({
                    title: errMsg,
                    icon: 'none'
                  })
                  return
                }
                uni.showToast({
                  title: '订阅成功',
                  icon: 'none'
                })
                this.$emit('onResetPage')
                trackEvent('MaterialOriginal', 'Click', 'Subscription', '', {
                  product_id: product_id,
                  material_id: material_id
                })
                reportWxEvent('materialoriginal_cick_subscription', {
                  product_id: product_id,
                  material_id: material_id
                })
              } catch (e) {
                console.log(e)
              }
            }
          }
        })
      }
    },
    checkMiniProgramClickLimit(materialId) {
      const visitedIds = uni.getStorageSync(this.miniProgramClickCacheKey) || []
      return !visitedIds.includes(materialId) && visitedIds.length < 3
    },
    addVisitedMaterialId(materialId) {
      const visitedIds = uni.getStorageSync(this.miniProgramClickCacheKey) || []
      if (!visitedIds.includes(materialId)) {
        visitedIds.push(materialId)
        uni.setStorageSync(this.miniProgramClickCacheKey, visitedIds)
      }
      return visitedIds.length
    },
    getRemainingMaterialCount() {
      const visitedIds = uni.getStorageSync(this.miniProgramClickCacheKey) || []
      return Math.max(0, 3 - visitedIds.length)
    },
    async onClickItem(item) {
      if (!this.token) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        })
        return
      }

      // const materialId = item.material_id
      // if (!this.checkMiniProgramClickLimit(materialId)) {
      //   this.$emit('onClickDetail')
      //   return
      // }

      trackEvent('MaterialLibrary', 'Click', 'GoodsDetail')
      trackEvent('MaterialOriginal', 'Click', 'MaterialDetailCard', '', {
        product_id: item.product_id,
        material_id: item.material_id
      })
      reportWxEvent('materialoriginal_cick_materialdetailcard', {
        product_id: item.product_id,
        material_id: item.material_id
      })
      try {
        // this.addVisitedMaterialId(materialId)

        uni.navigateToMiniProgram({
          appId: 'wx4aab871ac22c1b87',
          path: `pages/exploreMaterial/index?material_tg_id=${item.tg_id}&material_type=${item.material_type}&source_position=${SOURCE_POSITION_MATERIAL_CARD_TO_MATERIAL_APL_DETAIL}`,
          envVersion: require('@/../get-version-env')(),
          extraData: {
            formCxWxapp: {
              cx_token: this.token ?? '',
              user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
            }
          },
          success(res) {
            console.log('跳转小程序成功', res)
          },
          fail(err) {
            console.log('跳转小程序失败', err)
          }
        })
      } catch (e) {
        console.log(e)
      }
    },
    onClickGoods({ material_id, product_id, product_info: { cover } }) {
      trackEvent('MaterialOriginal', 'Click', 'CommodityCardDetails', '', {
        product_id: product_id,
        material_id: material_id
      })
      reportWxEvent('materialoriginal_cick_commoditycarddetails', {
        product_id: product_id,
        material_id: material_id
      })
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: CX_MASTERIAL_LIST_GOODS,
          source_position: SOURCE_POSITION_MATERIAL_CARD_RELATE_TO_DETAIL
        },
        {
          cover: cover ?? ''
        }
      )
    },
    onFinishTime() {
      this.$emit('onFinishTime', this.item)
    },
    async confirmOut() {
      await exitLogin()
    }
  }
}
</script>

<style lang="scss" scoped>
.upload-button {
  top: -14rpx;
  right: -14rpx;
  display: flex;
  width: 60rpx;
  height: 32rpx;
  background: url('~@cdn?2e44d37abb99') no-repeat;
  background-size: 100% 100%;
  align-items: center;
  justify-content: center;
}

.image-bottom {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  height: 76rpx;
  background: linear-gradient(180deg, rgb(0 0 0 / 0%) 0%, #000 100%);
  border-radius: 16rpx;
  opacity: 0.8;
}

.image-top {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  z-index: 10;
  height: 76rpx;
  background: linear-gradient(0deg, rgb(0 0 0 / 0%) 0%, #000 100%);
  border-radius: 16rpx;
  opacity: 0.8;
}
</style>
