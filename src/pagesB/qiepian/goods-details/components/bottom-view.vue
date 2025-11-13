<template>
  <view>
    <template v-if="fromPage == 'clip_video_goods'">
      <view class="clip-bottom-view safe-area-inset-bottom">
        <view class="copy-link flex flex-direction-column align-items-center" @click="onCopy">
          <image :src="require('@cdn?31229b4dc039')" style="width: 38rpx; height: 38rpx" />
          <view>复制链接</view>
        </view>
        <view class="flex-1"></view>
        <view class="bottom-button flex align-items-center justify-content-center" @click="addUser">
          添加橱窗</view
        >
      </view>
    </template>
    <template v-else>
      <view class="bottom-view flex align-items-center pt18 pb18 safe-area-inset-bottom">
        <view class="flex mb18" style="width: 326rpx">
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
        <view class="flex-1 flex pl24 pr24 mb18 relative">
          <view
            v-show="isInJx && !canSample && showTips"
            class="flex justify-content-center align-items-center absolute"
            style="top: -80rpx; right: 120rpx; width: 247rpx; height: 80rpx"
          >
            <image :src="require('@cdn?ca9de209d312')" class="absolute" style="width: 100%; height: 100%" />
            <view class="cfff fs24 z2 relative" style="top: -4rpx">{{
              dataInfo.free_sample_status !== 2 ? '该商品未开启领样' : '还没达到领样条件'
            }}</view>
          </view>

          <view
            v-if="isInJx"
            class="bottom-button-1 flex align-items-center justify-content-center"
            @click="takeSample"
            >{{ canSample ? '免费领样' : '成本购样' }}</view
          >
          <view
            class="bottom-button-2 flex align-items-center justify-content-center"
            :class="{ notJxGood: !isInJx }"
            @click="addUser"
          >
            添加橱窗</view
          >
        </view>
      </view>
    </template>
  </view>
</template>

<script>
import { myCache } from '@/utils/storage'
import { getCommonUc } from '@/services/module/product'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import { addFav, delFav } from '@/services/module/collect'
import { SOURCE_COPY_LINK, SOURCE_PC_VIDEO_CLIP_COPY_GOODS_DETAIL_NEW } from '@/utils/const/add-source'
import { getProductChain } from '@/services/module/instool/goods'
import { reportWxEvent, trackEvent } from '@/common/event'
import { recordVisited } from '@/common/behavior'
//提前引入防止图标抖动
const fav_true_icon = require('@cdn?16cbc1055407')
const fav_false_icon = require('@cdn?985244a97ecf')
export default {
  name: 'BottomView',
  props: {
    ab_test: {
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
    }
  },
  data() {
    return {
      list: [
        // {
        //   icon: require('@cdn?80d924de0206'),
        //   text: '复制口令',
        //   fn: this.onPushLink,
        //   show: true
        // },
        {
          icon: require('@cdn?31229b4dc039'),
          text: '复制链接',
          fn: this.onCopy,
          show: true
        },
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
        }, 3000)
      }
    },
    is_fav(newVal) {
      this.list[2].icon = newVal ? this.fav_true_icon : this.fav_false_icon
    },
    isInJx(v) {
      this.list[0].show = !!v
      this.list[2].show = !!v
    }
  },

  methods: {
    clickItem(index) {
      switch (index) {
        // case 0:
        //   reportWxEvent('share_link')
        //   trackEvent('商品详情', '点击', '分享赚', '', {
        //     resource: this.fromIndex,
        //     product_info: {
        //       product_id: this.dataInfo.product_id
        //     }
        //   })
        //   this.onPushLink()
        //   break
        case 0:
          reportWxEvent('copy_link')
          trackEvent('商品详情', '点击', '复制链接', '', {
            resource: this.fromIndex,
            product_info: {
              product_id: this.dataInfo.product_id,
              ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
            }
          })
          this.onCopy()
          break
        case 1:
          this.onCollect()
          break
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
        if (code === 0) {
          uni.setClipboardData({
            data,
            success: function () {
              uni.showToast({
                title: '复制成功',
                icon: 'none'
              })
            },
            fail: function () {
              uni.showToast({
                title: '复制失败',
                icon: 'none'
              })
            }
          })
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
    async onCopy() {
      if (this.from_instool) {
        await this.onCopyFromInStool()
        return
      }
      const obj = {
        product_url: this.dataInfo.detail_url,
        add_source:
          this.fromPage == 'clip_video_goods' ? SOURCE_PC_VIDEO_CLIP_COPY_GOODS_DETAIL_NEW : SOURCE_COPY_LINK,
        user_id: myCache('user_id') ? myCache('user_id') - 0 : '',
        from_index: this.fromIndex,
        match_id: this.dataInfo?.match_id
      }
      const {
        data: { data, errCode, errMsg }
      } = await getCommonUc(obj)
      if (errCode === 0) {
        try {
          uni.openEmbeddedMiniProgram({
            appId: 'wxbf43b4637ccc5574',
            path: 'pages/copy/index?link=' + encodeURIComponent(data?.product_url),
            envVersion: require('@/../get-version-env')()
          })
        } catch (e) {
          console.log(e)
        }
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
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none',
          duration: 3000
        })
      }
    },
    // onPushLink() {
    //   if (!this.dataInfo.can_share) {
    //     uni.showToast({
    //       title: '商品暂未开启分销',
    //       icon: 'none'
    //     })
    //     return
    //   }
    //   if (!this.info?.phone) {
    //     cmmRoutes.nav2_login()
    //     return
    //   }
    //   cmmRoutes.nav_copy(this.dataInfo)
    // },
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
              product_id: product_id,
              ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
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
    addUser() {
      trackEvent('商品详情', '点击', '添加橱窗', '', {
        resource: this.fromIndex,
        product_info: {
          product_id: this.dataInfo.product_id,
          ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
        }
      })
      this.$emit('addUser')
    },
    takeSample() {
      if (!this.canSample) {
        reportWxEvent('buy_sample')
        trackEvent('商品详情', '点击', '成本购样', {
          resource: this.fromIndex,
          product_info: {
            product_id: this.dataInfo.product_id,
            ab_test: this.ab_test.length > 0 ? this.ab_test : undefined
          }
        })
      }
      this.$emit('takeSample')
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
