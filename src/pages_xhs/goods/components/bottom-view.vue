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
        <!-- #endif -->
        <div class="mr-40 mt-4" @click="() => onCopy()">
          <div class="flex flex-direction-column justify-content-center align-items-center w-60">
            <img src="@cdn?88040e8af30c" style="width: 38rpx; height: 38rpx" />
            <view class="mt4 c333 fs20">复制链接</view>
          </div>
        </div>
        <view class="flex pl24 pr24 mb-8 relative">
          <view
            class="box-sizing-border-box flex align-items-center justify-content-center bg-#fff border-1 border-#FF5628 border-solid px-40 py-20 rounded-48 cFF5628 fs28 ml-20"
            @click="() => addUser('selection')"
          >
            加入选品
          </view>
          <view
            class="flex align-items-center justify-content-center bg-#FF5628 px-40 py-20 rounded-48 cfff fs28 ml-20"
            @click="() => addUser('shelf')"
          >
            加入小清单
          </view>
        </view>
      </view>
    </view>
    <login-popup ref="loginPopupRef" :from-page="fromPage" />
  </view>
</template>

<script>
import Vue from 'vue'
import { mapGetters } from 'vuex'
import { trackEvent, reportWxEvent } from '@/common/event'
import { throttle } from '@/utils/tools'
import { copy2Clipboard, webShareClick } from '@/utils/js-bridge'
import { cmmRoutes } from '@/routes'
import loginPopup from '@/components/login/login-popup.vue'
import { getAppInlineH5Url } from '@/utils/tools'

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
    onCopy: throttle(async function (addSource) {
      if (!this.token) {
        cmmRoutes.nav2_login_register(this.fromPage)
        return
      }
      if (this.loading) return
      this.loading = true
      reportWxEvent('copylink')
      trackEvent('GoodsDetail', 'Click', 'CopyLink', JSON.stringify({ product_id: this.dataInfo?.product_id }))
      uni.showLoading()

      const productUrl = `${getAppInlineH5Url()}/mini-selection/pages_xhs/goods/detail?product_id=${
        this.dataInfo.product_id
      }&from_index=${this.fromIndex}`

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
      this.loading = false
    }, 1000),
    addUser(type) {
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
      reportWxEvent(type === 'selection' ? 'addselection' : 'addshowcase')
      trackEvent(
        'GoodsDetail',
        'Click',
        type === 'selection' ? 'AddSelection' : 'AddShowcase',
        JSON.stringify({ product_id: this.dataInfo?.product_id })
      )
      this.$emit('addUser', type)
    },
    onClickShare: throttle(function () {
      webShareClick()
    }, 1000)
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
