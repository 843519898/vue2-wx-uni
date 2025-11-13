<template>
  <u-popup
    :show="show"
    :safe-area-inset-bottom="false"
    mode="bottom"
    round="16rpx"
    @open="onOpen"
    @close="show = false"
  >
    <div class="pt24 pr24 pl24">
      <div class="flex align-items-center justify-content-space-between mb32">
        <div class="flex align-items-center">
          <div class="c333 font-weight-500 fs32 mr16" @click="onPushConfig">
            {{ pushConfigItem.id === '-1' ? '推荐货盘' : pushConfigItem.title }}
          </div>
          <img src="@cdn?3c08bcd6e8d8" alt="" style="width: 12rpx; height: 6rpx" />
        </div>
        <img src="@cdn?557d8e9e0d83" alt="" style="width: 32rpx; height: 32rpx" @click="show = false" />
      </div>
    </div>
    <div class="pr24 pl24 mb70" style="white-space: pre-line">{{ shareParagraph }}</div>
    <div class="pr24 mb32 flex align-items-center justify-content-space-between">
      <div>
        <button class="flex align-items-center shareBtn" open-type="share">
          <img src="@cdn?43057f455cd1" style="width: 32rpx; height: 32rpx" />
          <span class="ml10 fs24 c666">分享小程序</span>
        </button>
      </div>
      <div class="flex align-items-center">
        <div v-if="showFav" class="favBtn" @click="judgeFav">{{ isFav ? '取消收藏' : '收藏' }}</div>
        <view class="copyBtn ml24" @click="copyContent">一键复制</view>
      </div>
    </div>
    <copy-link-popup ref="copyLinkPopupRef"></copy-link-popup>
  </u-popup>
</template>

<script>
import { cancelPalletFav, PalletFav } from '@/services/module/instool/pallet'
import { showToast } from '@/utils/tools'
import { mapMutations, mapState } from 'vuex'
import CopyLinkPopup from '@/components/dy-link/copy-link-popup.vue'

export default {
  name: 'InstoolGoodsPalletPopup',
  components: { CopyLinkPopup },
  props: {
    shareWord: {
      type: String,
      default: ''
    },
    shareParagraph: {
      type: String,
      default: ''
    },
    // eslint-disable-next-line vue/prop-name-casing
    pallet_id: {
      type: String,
      default: ''
    },
    showFav: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      show: false,
      isFav: false
    }
  },
  computed: {
    ...mapState('pallet', ['pushConfigItem'])
  },
  methods: {
    ...mapMutations('pallet', ['SET_PUSH_CONFIG_ITEM']),
    onPushConfig() {
      uni.navigateTo({
        url: '/pages_instool/instool/goods/pushConfig'
      })
    },
    onOpen() {
      this.SET_PUSH_CONFIG_ITEM({
        id: '-1'
      })
      this.isFav = false
    },
    async judgeFav() {
      if (!this.isFav) {
        await this.favPallet()
      } else {
        await this.cancelFav()
      }
      this.$emit('judgeFav')
    },
    async cancelFav() {
      try {
        const {
          data: { data, code, message }
        } = await cancelPalletFav({
          pallet_id: +this.pallet_id
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        this.isFav = false
        showToast('取消收藏成功')
      } catch (e) {
        showToast('网络错误')
      }
    },
    async favPallet() {
      try {
        const {
          data: { data, code, message }
        } = await PalletFav({
          pallet_id: +this.pallet_id
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        this.isFav = true
        showToast('收藏成功')
      } catch (e) {
        showToast('网络错误')
      }
    },
    copyContent() {
      // 判断是否是企业微信环境
      const systemInfo = uni.getSystemInfoSync()
      const isWxWork = systemInfo.environment === 'wxwork'
      console.log('🚀 ~ copyContent ~ isWxWork:', isWxWork)

      if (isWxWork) {
        // 企业微信环境，直接使用 setClipboardData
        uni.setClipboardData({
          data: this.shareWord,
          success: function () {
            uni.showToast({
              title: '已带您的专属信息，放心去分享吧',
              icon: 'none'
            })
          },
          fail: (res) => {
            this.$refs.copyLinkPopupRef.onOpen(this.shareWord)
          }
        })
      } else {
        // 非企业微信环境，使用 openEmbeddedMiniProgram
        const env = require('@/../get-version-env')()
        const path = `pages/copy/index?link=${encodeURIComponent(this.shareWord)}`
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path,
          envVersion: env,
          success: (res) => {
            // 打开小程序成功的回调函数
            uni.showToast({
              title: '已带您的专属信息，放心去分享吧',
              icon: 'none'
            })
          },
          fail: (res) => {
            // 打开小程序失败的回调函数
            console.error('打开小程序失败', res)
            this.$refs.copyLinkPopupRef.onOpen(this.shareWord)
          }
        })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.shareBtn {
  background: #fff;
}

.copyBtn {
  width: 200rpx;
  height: 82rpx;
  line-height: 82rpx;
  color: #ff5628;
  text-align: center;
  background: #fff;
  border: 2rpx solid #ff5628;
  border-radius: 50rpx;
}

.favBtn {
  width: 200rpx;
  height: 82rpx;
  line-height: 82rpx;
  color: #333;
  text-align: center;
  background: #fff;
  border: 1rpx solid #999;
  border-radius: 50rpx;
}

.shareBtn::after {
  border: none;
}
</style>
