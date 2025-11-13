<template>
  <view>
    <template v-if="fromPage == 'clip_video_goods'">
      <view class="clip-bottom-view safe-area-padding">
        <view class="copy-link flex flex-direction-column align-items-center" @click="onCopy">
          <image :src="require('@cdn?31229b4dc039')" style="width: 38rpx; height: 38rpx" />
          <view>复制链接</view>
        </view>
        <view class="flex-1"></view>
        <view class="bottom-button flex align-items-center justify-content-center" @click="() => addUser()">
          添加橱窗
        </view>
      </view>
    </template>
    <template v-else>
      <view class="bottom-view flex align-items-center pt-18 safe-area-padding">
        <view class="flex mb-8 box-sizing-border-box justify-between w-280 flex-shrink-0 nowrap pl-20">
          <template v-for="(item, index) in list">
            <view
              v-if="item.show"
              :key="index"
              class="left-box flex-1 flex flex-direction-column justify-content-center align-items-center"
              :class="{ notJxGood: !isInJx }"
              @click="clickItem(index)"
            >
              <image :src="item.icon" style="width: 38rpx; height: 38rpx" />
              <view class="mt4 c666 fs20">{{ item.text }}</view>
            </view>
          </template>
        </view>
        <view v-if="isRelease" class="flex-1 flex pl24 pr24 mb-8 relative">
          <view
            v-show="dataInfo.has_store_special && showTips"
            class="flex justify-center flex-col pl-24 box-border bg-[rgba(0,0,0,0.7)] w-408 h-124 rounded-16 cfff fs24 absolute bottom-112 right-32"
          >
            <img src="@cdn?080b305880f7" class="w-18 h-11 absolute -bottom-11 right-70" />
            <view>该商品属于指定达人推广商品</view>
            <view class="mt-12">请选择符合条件的抖音号进行添加</view>
          </view>

          <view
            v-if="isInJx"
            class="bottom-button-1 flex align-items-center justify-content-center"
            @click="takeSample"
          >
            {{ canSample ? '免费领样' : '免费领样' }}
          </view>
          <template v-if="highCommissionInfo.join_group_count">
            <div
              v-if="highCommissionInfo.join_status === 0 || highCommissionInfo.join_status === 3"
              class="bottom-button-2 flex align-items-center justify-content-center"
              :class="{ notJxGood: !isInJx }"
              @click="() => addUser(true)"
            >
              参团加橱窗
            </div>
            <div v-else-if="highCommissionInfo.focus_step === 2 && highCommissionInfo.join_status === 1">
              <u-button
                type="primary"
                disabled
                color="#FF5628"
                :custom-style="{
                  width: '190rpx',
                  height: '84rpx',
                  fontSize: '28rpx',
                  fontWeight: 600,
                  borderRadius: '0 40rpx 40rpx 0'
                }"
                >参团成功
              </u-button>
            </div>
            <div
              v-else-if="highCommissionInfo.join_status === 1"
              class="bottom-button-2 flex align-items-center justify-content-center"
              :class="{ notJxGood: !isInJx }"
              @click.stop="goAdd"
            >
              开团提醒
            </div>
            <div
              v-else
              class="bottom-button-2 flex align-items-center justify-content-center"
              :class="{ notJxGood: !isInJx }"
              @click="() => addUser()"
            >
              添加橱窗
            </div>
          </template>
          <view
            v-else
            class="bottom-button-2 flex align-items-center justify-content-center"
            :class="{ notJxGood: !isInJx }"
            @click="() => addUser()"
          >
            添加橱窗
          </view>
        </view>
      </view>
    </template>
    <share-link-popup v-if="isRelease" ref="shareLinkPopupRef"></share-link-popup>
    <copy-Link-popup ref="copyLinkPopupRef"></copy-Link-popup>
    <auto-high-popup ref="autoHighPopupRef"></auto-high-popup>
  </view>
</template>

<script>
import { myCache, gls } from '@/utils/storage'
import { getCommonUc } from '@/services/module/product'
import { mapGetters } from 'vuex'
import { addFav, delFav } from '@/services/module/collect'
import {
  SOURCE_COPY_LINK,
  SOURCE_PC_VIDEO_CLIP_COPY,
  SOURCE_HIGH_COMMISSION_GROUP_TO_COPY
} from '@/utils/const/add-source'
import { getProductChain } from '@/services/module/instool/goods'
import { reportWxEvent, trackEvent } from '../../../common/event'
import { recordVisited } from '@/common/behavior'
import { report } from '@/services/module/config'
import { showToast } from '@/utils/tools'
import { doukeSharelink } from '@/services/module/douke'
import { getLoginErrCodes } from '@/utils/request'
import ShareLinkPopup from './popup/share-link-popup.vue'
import CopyLinkPopup from '@/components/dy-link/copy-link-popup.vue'
import AutoHighPopup from '../../../components/common/auto-high-popup.vue'
import { isRelease } from '@/utils/env'
import { DIALOG_TYPE_COPY_LINK } from '@/components/common/const'

//提前引入防止图标抖动
const fav_true_icon = require('@cdn?16cbc1055407')
const fav_false_icon = require('@cdn?985244a97ecf')
export default {
  name: 'BottomView',
  components: { AutoHighPopup, CopyLinkPopup, ShareLinkPopup },
  props: {
    ab_test: {
      type: String,
      default: ''
    },
    source_position: {
      type: String,
      default: ''
    },
    fromPage: {
      type: String,
      default: ''
    },
    issuing_position: {
      type: String,
      default: ''
    },
    from_instool: {
      type: Boolean,
      default: false
    },
    fromIndex: {
      type: String,
      default: 'index'
    },
    dataInfo: {
      type: Object,
      default() {
        return {}
      }
    },
    canSample: {
      type: Boolean,
      default() {
        return false
      }
    },
    request_id: {
      type: String,
      default() {
        return ''
      }
    },
    reportKeyword: {
      type: String,
      default() {
        return ''
      }
    },
    media_user_id: {
      type: [Number, String],
      default: 0
    },
    pallet_id: {
      type: [Number, String],
      default: 0
    },
    isRequestVisted: {
      type: Boolean,
      default() {
        return true
      }
    },
    isInJx: {
      type: Boolean,
      default: () => true
    },
    highCommissionInfo: {
      type: Object,
      default: () => {}
    },
    authType: {
      type: Number,
      default: 3
    }
  },
  data() {
    return {
      isRelease,
      list: [
        ...(isRelease
          ? [
              {
                icon: require('@cdn?80d924de0206'),
                text: '抖客分享',
                fn: this.onPushLink,
                show: true
              }
            ]
          : []),
        ...(isRelease
          ? [
              {
                icon: require('@cdn?31229b4dc039'),
                text: '复制链接',
                fn: this.onCopy,
                show: true
              }
            ]
          : []),
        {
          icon: require('@cdn?985244a97ecf'),
          text: '收藏',
          fn: this.onCollect,
          show: true
        }
      ],
      showTips: true,
      //提前引入防止图标抖动
      fav_true_icon,
      fav_false_icon
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    // 判断收藏
    is_fav() {
      if (!this.dataInfo) return
      return this.dataInfo.is_fav
    }
  },
  watch: {
    canSample(newVal) {
      if (!newVal) {
        setTimeout(() => {
          this.showTips = false
        }, 2000)
      }
    },
    is_fav(newVal) {
      if (this.list[2]) {
        this.list[2].icon = newVal ? this.fav_true_icon : this.fav_false_icon
      }
    },
    isInJx(v) {
      this.list[0].show = !!v
      this.list[2].show = !!v
    }
  },

  methods: {
    clickItem(index) {
      if (isRelease) {
        switch (index) {
          case 0:
            this.onPushLink()
            break
          case 1:
            this.onCopy()
            break
          case 2:
            this.onCollect()
            break
        }
      } else {
        this.onCollect()
      }
    },
    async onCopyFromInStool() {
      try {
        const {
          data: { data, code, errMsg }
        } = await getProductChain({
          product_id: this.dataInfo.product_id,
          from_index: this.fromIndex,
          issuing_position: this.issuing_position
        })
        uni.hideLoading()
        if (code === 0) {
          this.$refs.copyLinkPopupRef.onOpen(data)
          // uni.setClipboardData({
          //   data,
          //   success: function () {
          //     uni.showToast({
          //       title: '复制成功',
          //       icon: 'none'
          //     })
          //   },
          //   fail: function () {
          //     uni.showToast({
          //       title: '复制失败',
          //       icon: 'none'
          //     })
          //   }
          // })
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      }
    },
    reportData(location) {
      try {
        if (this.request_id) {
          report({
            location,
            request_id: this.request_id,
            keyword: decodeURIComponent(this.reportKeyword),
            result_array: [this.dataInfo.product_id]
          })
        }
      } catch (e) {
        console.log(e)
      }
    },
    async canShare() {
      try {
        const {
          data: { errMsg, errCode }
        } = await doukeSharelink(
          {
            product_url: this.dataInfo.detail_url,
            type: 0
          },
          false
        )
        if (errCode !== 0 && !getLoginErrCodes().includes(errCode)) {
          showToast(errMsg)
          return false
        }
        return true
      } catch (e) {
        console.log(e)
        showToast('分享赚出错')
        return false
      }
    },
    async onCopy(addSource) {
      if (!this.token) {
        uni.showToast({
          title: '复制失败',
          icon: 'none'
        })
        return
      }
      uni.showLoading()
      this.$emit('trackFour', 'CopyLink')
      reportWxEvent('copy_link')
      this.reportData('detail_copy_link')
      // SourcePositionAction('CopyLink', this.source_position)
      trackEvent('商品详情', '点击', '复制链接', '', {
        resource: this.fromIndex,
        product_info: {
          product_id: this.dataInfo.product_id,
          ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
        }
      })

      if (this.from_instool) {
        await this.onCopyFromInStool()
        return
      }
      const obj = {
        product_url: this.dataInfo.detail_url,
        add_source: addSource
          ? addSource
          : this.fromPage == 'clip_video_goods'
          ? SOURCE_PC_VIDEO_CLIP_COPY
          : this.highCommissionInfo.join_group_count
          ? SOURCE_HIGH_COMMISSION_GROUP_TO_COPY
          : SOURCE_COPY_LINK,
        user_id: myCache('user_id') ? myCache('user_id') - 0 : gls('info')?.id ?? '',
        from_index: this.fromIndex,
        request_id: this.request_id,
        match_id: this.dataInfo.match_id
      }
      const {
        data: { data, errCode, errMsg }
      } = await getCommonUc(obj)
      if (errCode !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      if (errCode === 0) {
        if (this.isRequestVisted) {
          recordVisited({
            related_type: 1,
            action: 3,
            author_id: '',
            related_id: this.dataInfo.product_id.toString(),
            related_help_id: this.pallet_id.toString(),
            media_user_id: Number(this.media_user_id)
          })
        }
        // copyToClipboard(data?.product_url)
        try {
          if (this.authType !== 3) {
            reportWxEvent('CopyLinkNoneAuthPopup')
            trackEvent(
              'CopyLinkNoneAuthPopup',
              'View',
              '',
              JSON.stringify({
                popup_type: this.authType,
                url: 'pagesA/goods/detail'
              })
            )
          }

          const env = require('@/../get-version-env')()
          const path = `pages/copy/index?from_type=copy_good_link&auth_type=${
            this.authType
          }&link=${encodeURIComponent(data?.product_url)}`

          console.log(env, path, 'env, path')

          uni.openEmbeddedMiniProgram({
            appId: 'wxbf43b4637ccc5574',
            path,
            envVersion: env,
            complete: () => {
              uni.hideLoading()
            },
            success: (res) => {
              // 打开小程序成功的回调函数
              console.log('打开小程序成功', res)
            },
            fail: (res) => {
              // 打开小程序失败的回调函数
              console.error('打开小程序失败', res)
            }
          })
        } catch (e) {
          console.log(e)
        }
        if (this.token) {
          const isOpenDialog = await this.$refs.autoHighPopupRef.onOpen('复制链接成功', DIALOG_TYPE_COPY_LINK)
          if (isOpenDialog) {
            uni.hideLoading()
          }
        }
        // this.$refs.copyLinkPopupRef.onOpen(data?.product_url)
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none',
          duration: 3000
        })
      }
    },
    async onPushLink() {
      this.reportData('detail_share_earn')
      reportWxEvent('share_link')
      // SourcePositionAction('ShareEarn', this.source_position)
      this.$emit('trackFour', 'ShareEarn')
      trackEvent('商品详情', '点击', '分享赚', '', {
        resource: this.fromIndex,
        product_info: {
          product_id: this.dataInfo.product_id,
          ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
        }
      })
      if (!this?.dataInfo?.can_share) {
        showToast('商品暂未开启分销')
        return
      }
      const canShare = await this.canShare()
      if (!canShare) {
        console.log(canShare, 'canShare')
        return
      }
      this.$refs.shareLinkPopupRef.onOpen(this.dataInfo)
      // cmmRoutes.nav_copy(this.dataInfo)
    },
    async onCollect() {
      const { is_fav, product_id } = this.dataInfo
      if (is_fav) {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await delFav({
            product_id
          })
          trackEvent('商品详情', '点击', '取消收藏', '', {
            resource: this.fromIndex,
            product_info: { product_id: product_id }
          })
          if (errCode == 0) {
            uni.showToast({
              title: '取消收藏成功',
              icon: 'none'
            })
            // eslint-disable-next-line vue/no-mutating-props
            this.dataInfo.is_fav = false
          }
        } catch (e) {
          console.log(e)
        }
      } else {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await addFav({
            product_id
          })
          reportWxEvent('collection')
          trackEvent('商品详情', '点击', '收藏', {
            resource: this.fromIndex,
            product_info: {
              product_id: product_id
            }
          })
          if (errCode == 0) {
            uni.showToast({
              title: '收藏成功',
              icon: 'none'
            })
            // eslint-disable-next-line vue/no-mutating-props
            this.dataInfo.is_fav = true
            if (this.isRequestVisted) {
              recordVisited({
                related_type: 1,
                action: 5,
                author_id: '',
                related_id: this.dataInfo.product_id.toString(),
                related_help_id: this.pallet_id.toString(),
                media_user_id: Number(this.media_user_id)
              })
            }
          }
        } catch (e) {
          console.log(e)
        }
      }
    },
    addUser(isFromHigh = false) {
      if (!this.dataInfo?.product_id) {
        return
      }
      this.reportData('detail_add_showcase')
      // SourcePositionAction('AddShowcase', this.source_position)
      trackEvent('商品详情', '点击', '添加橱窗', '', {
        resource: this.fromIndex,
        product_info: {
          product_id: this.dataInfo.product_id,
          ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
        },
        request_id: this.request_id
      })
      console.log(isFromHigh, 'isFromHighisFromHighisFromHighisFromHighisFromHighisFromHigh')
      this.$emit('addUser', isFromHigh)
    },
    takeSample() {
      // SourcePositionAction('ReceiveSample', this.source_position)
      this.reportData('detail_receive_goods')
      if (!this.canSample) {
        reportWxEvent('buy_sample')
        trackEvent('商品详情', '点击', '成本购样', '', {
          resource: this.fromIndex,
          product_info: {
            product_id: this.dataInfo.product_id,
            ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
          }
        })
      }
      this.$emit('takeSample')
    },
    goAdd() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.bottom-view {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1200;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .left-box {
    &.notJxGood {
      flex: unset;
      margin-left: 20rpx;
    }
  }

  .bottom-button-1 {
    height: 85rpx;
    font-size: 30rpx;
    // background: rgba(255, 135, 85, 0.24);
    font-weight: 600;
    color: #ff5628;
    background: linear-gradient(90deg, rgb(255 136 85 / 25%) 0%, rgb(255 177 100 / 25%) 100%);
    border-radius: 50rpx 0 0 50rpx;
    flex: 1;
  }

  .bottom-button-2 {
    height: 85rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #fff;
    background: #ff5628;
    border-radius: 0 50rpx 50rpx 0;
    flex: 1;

    &.notJxGood {
      border-radius: 50rpx;
    }
  }

  .is-disable {
    color: #ffd0c0;
    background: linear-gradient(90deg, #ffaa8c 0%, #ff9f7e 100%);
  }
}

.clip-bottom-view {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10080;
  display: flex;
  padding: 16rpx 24rpx;
  background: #fff;
  box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%);
  align-items: center;
  justify-content: flex-end;

  .copy-link {
    font-size: 20rpx;
    font-weight: 400;
    line-height: 28rpx;
    color: #333;
  }

  .bottom-button {
    padding: 22rpx 40rpx;
    font-size: 30rpx;
    font-weight: 600;
    color: #fff;
    background: #ff5628;
    border-radius: 25px;
    border-radius: 9999rpx;
  }
}
</style>
