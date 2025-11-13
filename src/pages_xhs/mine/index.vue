<template>
  <div class="pages fs28 c333">
    <view class="mine-info fs36 pt14 pl24 flex flex-direction-row" :style="{ 'padding-top': customBar }">
      <view class="flex ml24 mb48">
        <div>
          <u-avatar v-if="token" :size="60" :src="getAvatar" @longtap="openSwitchApi" />
          <img v-else src="@cdn?b345accc4c83" class="w-120 h120" @longtap="openSwitchApi" />
        </div>
        <view v-if="token" class="flex flex-direction-column justify-content-center ml16">
          <text class="flex mb16 ellipsis-1 nowrap">{{ hasPath(['nickname'], info) ? info.nickname : '--' }}</text>
          <view class="flex align-items-center">
            <text class="c999 fs24 flex white-space">蝉选，达人选品服务平台</text>
          </view>
        </view>
        <view v-else style="max-width: 60%" class="flex align-items-center ml16" @click="goLogin">
          <span class="mr14 c333 fs36">立即登录</span>
          <img src="@cdn?6d33eb4530e4" class="w10 h-20" />
        </view>
      </view>
    </view>
    <view class="flex justify-content-center">
      <switch-api ref="switchApi" />
    </view>
    <!--钱包模块-->
    <view class="money ml-24 mr-24 overflow-hidden">
      <view class="money-border pl30 pt24 pr24 relative pb30">
        <text class="fs28 c333 font-weight-600">用户钱包</text>
        <view class="flex mt24">
          <view class="flex-1">
            <view class="fs24 c333 opacity-80">可提现金额</view>
            <view class="mt8" style="line-height: 44rpx">
              <text class="c333 font-weight-bold mr5 fs24">¥</text>
              <text class="num-font fs40 c333">{{
                hasPath(['balance'], moneyInfo) ? moneyInfo.balance : '--'
              }}</text>
            </view>
          </view>
          <view class="flex-1">
            <view class="fs24 c333 opacity-80">待入账金额</view>
            <view class="mt8" style="line-height: 44rpx">
              <text class="c333 font-weight-bold mr5 fs24">¥</text>
              <text class="fs40 c333 num-font">{{
                hasPath(['to_be_recorded'], moneyInfo) ? moneyInfo.to_be_recorded : '--'
              }}</text>
            </view>
          </view>
        </view>
        <view class="absolute" style="right: 22rpx; bottom: 34rpx">
          <view class="flex-center bg-#ff5628 br30 w-130 h-60 c-#fff text-24 font-600" @click="onGoWallet">
            <text class="cfff fs24">去提现</text>
          </view>
        </view>
      </view>
    </view>

    <view class="column">
      <view class="column-1 flex align-items-center" @click="onNavigateTo(8)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?0612d1057683')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>小红书号管理</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
      <view class="column-1 flex align-items-center" @click="onNavigateTo(9)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?6b4d7640d103')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>收益分析</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
    </view>

    <view class="column flex align-items-center" @click="onOpenCustomerService">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?9cc93a2fcf8e')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>联系专属客服</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>

    <view class="column flex align-items-center" @click="onOpenConfig">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?bbec0e8141c6')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>系统设置</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>

    <div class="w-full" style="height: calc(60px + env(safe-area-inset-bottom))"></div>

    <u-tabbar
      :value="tabbarValue"
      fixed
      active-color="#FF5628"
      inactive-color="#242424"
      placeholder
      safe-area-inset-bottom
      z-index="99"
      @change="onTabbarChange"
    >
      <u-tabbar-item text="选品" :icon="homeIcon"></u-tabbar-item>
      <u-tabbar-item text="收益" :icon="earningsIcon"></u-tabbar-item>
      <u-tabbar-item text="我的" :icon="myIcon"></u-tabbar-item>
    </u-tabbar>

    <back-app></back-app>
    <login-popup
      ref="loginPopupRef"
      from-page="/pages_xhs/mine/index"
      @success="loginSuccess"
      @openKefu="openKefu"
    />
    <code-popup ref="codePopupRef"></code-popup>
  </div>
</template>

<script>
import { hasPath, path } from 'ramda'
import { userInfo } from '@/services/module/user'
import { mapActions, mapGetters } from 'vuex'
import Vue from 'vue'
import SwitchApi from '@/components/common/switch-api'
import { getWalletTotalData } from '@/services/module/douke'
import { cmmRoutes } from '@/routes'
import { gls } from '@/utils/storage'
import { exitLogin } from '../../common/login'
import { getCXAvatar } from '@/utils/tools'
import { getTotalIncCommission } from '../../services/module/store'
import CodePopup from '@/components/home/code-popup.vue'
import loginPopup from '@/components/login/login-popup.vue'
import { platformEnum } from '@/store/modules/platform'
import store from '@/store'
import { openServiceWeb, statusbarShow } from '@/utils/js-bridge'
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  components: {
    loginPopup,
    CodePopup,
    SwitchApi
  },
  data() {
    return {
      moneyInfo: {},
      customBar: Vue.prototype.customBar + Vue.prototype.statusBar - 1 + 'px',
      bannerList: [],
      douDetail: {},
      tabbarValue: 2
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    getAvatar() {
      return getCXAvatar(path(['avatar'], this.info))
    },
    homeIcon() {
      if (this.tabbarValue === 0) {
        return require('@cdn?067deb005057')
      }
      return require('@cdn?27fce5c21c04')
    },
    earningsIcon() {
      if (this.tabbarValue === 1) {
        return require('@cdn?3787cf53117f')
      }
      return require('@cdn?c60d67452f18')
    },
    myIcon() {
      if (this.tabbarValue === 2) {
        return require('@cdn?93962ce6217b')
      }
      return require('@cdn?5ecd8e86e405')
    }
  },
  async onShow() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
    store.commit('platform/setCurrentPlatform', platformEnum.XIAOHONGSHU)
    if (!this.token) {
      return
    }
    await this.getUserInfo()
    this.getDouList()
    this.getApiMoney()
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.needRefresh) {
      prePage.data.needRefresh = false
    }
  },
  async onPullDownRefresh() {
    await this.getUserInfo()
    await this.getDouList()
    uni.stopPullDownRefresh()
  },
  onHide() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  onUnload() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  methods: {
    ...mapActions('share', ['setHomeShareInfo']),
    path,
    hasPath,
    gls,
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    loginSuccess() {
      this.getUserInfo()
      this.getDouList()
      this.getApiMoney()
      this.toGetMyPreference()
    },
    onOpenCustomerService() {
      if (Vue.prototype.isInApp) {
        openServiceWeb('xhs_index')
      } else {
        // #ifdef MP-WEIXIN
        uni.navigateTo({
          url: '/pagesB/feedback/index?from=xhs_index'
        })
        // #endif
        // #ifdef H5
        window.location.href = `${getAppInlineH5Url()}/feedback/index?from=xhs_index&token=${this.token}`
        // #endif
      }
    },
    onOpenConfig() {
      if (this.isGoToLogin()) return
      uni.navigateTo({
        url: '/pagesA/config/index'
      })
    },
    openSwitchApi() {
      this.$refs.switchApi.onOpen()
    },
    onSignOut() {
      const that = this
      wx.showModal({
        content: '是否退出登录',
        confirmColor: '#ff7752',
        success(res) {
          if (res.confirm) {
            that.confirmOut()
            that.setHomeShareInfo({})
          }
        }
      })
      // this.showOut = true
    },
    async confirmOut() {
      await exitLogin()
    },
    onNavigateTo(type) {
      if (this.isGoToLogin()) return

      const urlMap = {
        8: '/pages_xhs/xhs/index',
        9: '/pages_earnings/earnings/index'
      }
      const navFunc = type === 9 ? uni.reLaunch : uni.navigateTo
      navFunc({
        url: urlMap[type]
      })
    },
    async getUserInfo() {
      try {
        let {
          data: { data, errCode }
        } = await userInfo({}, false, false)
        if (errCode != 0) {
          return
        }
        this.updateUserInfo(data)
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async getApiMoney() {
      const {
        data: { data }
      } = await getWalletTotalData()
      this.moneyInfo = data
    },
    onGoWallet() {
      if (this.isGoToLogin()) return
      cmmRoutes.nav2_mine_wallet()
    },
    goLogin() {
      // #ifdef H5
      cmmRoutes.nav2_login_register('/pages_xhs/home/index')
      // #endif
      // #ifndef H5
      this.$refs.loginPopupRef.onOpen()
      // #endif
    },
    isGoToLogin() {
      if (!this.token) {
        // #ifdef H5
        cmmRoutes.nav2_login_register('/pages_xhs/mine/index')
        // #endif
        // #ifndef H5
        this.$refs.loginPopupRef.onOpen()
        // #endif
        return true
      }
      return false
    },
    async getDouList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getTotalIncCommission()
        this.douDetail = data
      } catch (e) {
        console.log('err', e)
      }
    },
    onTabbarChange(value) {
      this.tabbarValue = value
      const urlMap = {
        0: '/pages_xhs/home/index',
        1: '/pages_earnings/earnings/index'
      }
      uni.reLaunch({
        url: urlMap[value]
      })
    }
  }
}
</script>

<style scoped lang="scss">
.pages {
  height: 100vh;
  background-color: #f5f5f5;
  background-image: url('~@cdn?c8dc5d26f38c');
  background-repeat: no-repeat;
  background-size: contain;

  .status_bar {
    width: 100%;
    height: var(--status-bar-height);
  }

  .bgc-img {
    width: 100%;
  }

  .money {
    padding: 2rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
    box-sizing: border-box;

    .money-border {
      background: linear-gradient(135deg, #fff 0%, #f7f7f7 100%);
      border-radius: 16rpx;

      .money-detail {
        background: #ffebe6;
        border-radius: 4rpx;
      }

      .money-image {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 161rpx;
        height: 115rpx;
      }
    }
  }

  .column {
    margin: 24rpx 24rpx 0;
    background-color: #fff;
    border-radius: 20rpx;
  }

  .column-1 {
    height: 110rpx;
  }

  .column-title {
    height: 80rpx;
    line-height: 80rpx;
  }

  .column-item {
    width: 100%;
    height: 110rpx;
    line-height: 56px;
  }

  .mine-info {
    .border-id {
      height: 40rpx;
      border: 1rpx solid #999;
      border-radius: 20rpx;
    }
  }

  .img-icon {
    width: 44rpx;
    height: 44rpx;
    margin: 0 16rpx 0 24rpx;
  }

  .img-icon2 {
    width: 14rpx;
    height: 24rpx;
    margin: auto 11px;
  }
}
</style>
