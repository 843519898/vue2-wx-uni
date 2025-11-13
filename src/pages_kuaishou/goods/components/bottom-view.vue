<template>
  <view>
    <view class="bottom-view flex align-items-center pt-18 safe-area-padding">
      <view class="flex mb-8 box-sizing-border-box justify-between w-full flex-shrink-0 nowrap pl-40">
        <!-- #ifdef H5 -->
        <u-button
          v-if="isInApp"
          id="shareBtn"
          :custom-style="{
            border: 'none',
            display: 'flex',
            justifyContent: 'flex-start',
            marginLeft: '-30rpx',
            width: ' min-content'
          }"
          @click="onClickShare"
        >
          <div class="flex flex-direction-column justify-content-center align-items-center w-60">
            <img
              src="https://cdn-static.chanmama.com/sub-module/static-file/3/2/50b04ad5c0"
              style="width: 38rpx; height: 38rpx"
            />
            <view class="mt4 c333 fs20">分享</view>
          </div>
        </u-button>
        <view class="flex flex-1 pl24 pr24 mb-8 relative justify-between">
          <view
            v-if="dataInfo.identity === 2"
            class="flex align-items-center justify-content-center bg-#fff px-40 py-18 border-1 border-#C9CDD4 border-solid rounded-48 c4E5969 fs28 flex-1"
            @click="() => onCopy()"
          >
            复制链接
          </view>
          <view
            class="flex align-items-center justify-content-center bg-#FF5628 px-40 py-20 rounded-48 cfff fs28 ml-20 flex-1"
            @click="() => addUser()"
          >
            加入货架
          </view>
        </view>
        <!-- #endif -->
        <!-- #ifdef MP-WEIXIN -->
        <u-button
          id="shareBtn"
          open-type="share"
          :custom-style="{
            border: 'none',
            display: 'flex',
            justifyContent: 'flex-start',
            marginLeft: '-30rpx',
            width: ' min-content'
          }"
        >
          <div class="flex flex-direction-column justify-content-center align-items-center w-60">
            <img
              src="https://cdn-static.chanmama.com/sub-module/static-file/3/2/50b04ad5c0"
              style="width: 38rpx; height: 38rpx"
            />
            <view class="mt4 c333 fs20">分享</view>
          </div>
        </u-button>
        <view class="flex pl24 pr24 mb-8 relative">
          <view
            v-if="dataInfo.identity === 2"
            class="flex align-items-center justify-content-center bg-#fff px-40 py-18 border-1 border-#C9CDD4 border-solid rounded-48 c4E5969 fs28"
            @click="() => onCopy()"
          >
            复制链接
          </view>
          <view
            class="flex align-items-center justify-content-center bg-#FF5628 px-40 py-20 rounded-48 cfff fs28 ml-20"
            @click="() => addUser()"
          >
            加入货架
          </view>
        </view>
        <!-- #endif -->
      </view>
    </view>
    <login-popup ref="loginPopupRef" :from-page="fromPage" />
  </view>
</template>

<script>
import Vue from 'vue'
import { copyLink } from '@/services/module/kuaishou'
import { mapGetters } from 'vuex'
import { SOURCE_KUAISHOU_COPY_LINK } from '@/pages_kuaishou/const/add-source.js'
import { trackEvent, reportWxEvent } from '@/common/event'
import { throttle } from '@/utils/tools'
import { copy2Clipboard, webShareClick } from '@/utils/js-bridge'
import loginPopup from '@/components/login/login-popup.vue'
import { cmmRoutes } from '@/routes'

export default {
  name: 'BottomView',
  components: { loginPopup },
  props: {
    fromIndex: {
      type: String,
      default: ''
    },
    dataInfo: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {
      fromPage: '',
      isInApp: Vue.prototype.isInApp
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  mounted() {
    let pages = getCurrentPages() // 获取当前页面栈
    let currentPage = pages[pages.length - 1] // 获取当前页面
    this.fromPage = currentPage.route
  },
  methods: {
    onClickShare: throttle(function () {
      webShareClick()
    }, 1000),
    onCopy: throttle(async function (addSource) {
      if (!this.token) {
        // #ifdef H5
        cmmRoutes.nav2_login_register(this.fromPage)
        // #endif
        // #ifndef H5
        this.$refs.loginPopupRef.onOpen()
        // #endif
        return
      }
      if (this.loading) return
      this.loading = true
      reportWxEvent('goodsdetail_click_copylink')
      trackEvent('GoodsDetail', 'Click', 'CopyLink', JSON.stringify({ product_id: this.dataInfo?.product_id }))
      uni.showLoading()

      const { product_id, pre_activity_id, activity_id, product_url, detail_url } = this.dataInfo

      const params = {
        product: [
          {
            product_id,
            pre_activity_id,
            activity_id,
            product_url: detail_url || ''
          }
        ],
        transfer: {
          add_source: SOURCE_KUAISHOU_COPY_LINK,
          from_index: this.fromIndex,
          channel_id: ''
        }
      }
      const {
        data: { data, errCode, errMsg }
      } = await copyLink(params)

      this.loading = false

      if (errCode !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        uni.hideLoading()
        return
      }

      const productUrl = data?.list[0]?.product_url

      if (!productUrl) {
        uni.showToast({
          title: '复制失败，商品合作状态变化已不支持复制链接，请尝试加入货架',
          icon: 'none'
        })
        return
      }

      try {
        // #ifdef H5
        copy2Clipboard(productUrl, this.isInApp)
        // #endif
        // #ifndef H5
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(productUrl),
          envVersion: require('@/../get-version-env')(),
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
        // #endif
      } catch (e) {
        console.log(e)
        uni.hideLoading()
      }
    }, 1000),
    addUser(isFromHigh = false) {
      if (!this.token) {
        // #ifdef H5
        cmmRoutes.nav2_login_register(this.fromPage)
        // #endif
        // #ifndef H5
        this.$refs.loginPopupRef.onOpen()
        // #endif
        return
      }
      if (!this.dataInfo?.product_id) {
        return
      }
      reportWxEvent('addshowcase')
      trackEvent('GoodsDetail', 'Click', 'AddShowcase', JSON.stringify({ product_id: this.dataInfo?.product_id }))
      this.$emit('addUser', isFromHigh)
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
}
</style>
