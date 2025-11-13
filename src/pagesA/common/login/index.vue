<template>
  <view class="page relative flex full justify-content-center align-items-center flex-direction-column">
    <view class="bg flex flex-direction-column align-items-center justify-content-center">
      <view class="flex-2"></view>
      <view class="icon" @longtap="openSwitchApi"></view>
      <switch-api ref="switchApi" />
      <view class="text fs32 c333 mt32 font-weight-300" @longtap="openDebugWx">达人选品服务平台</view>
      <view class="flex-1"></view>
    </view>
    <view class="flex-1"></view>
    <view class="btn-box">
      <view class="pl60 pr60">
        <view>
          <button
            :loading="loading.wxLogin"
            open-type="getUserInfo"
            size="default"
            class="wechat-btn flex justify-content-center align-items-center"
            type="default"
            @getuserinfo="onWechatLogin"
          >
            快捷登录/注册
          </button>
        </view>
        <div v-if="!notShowSmsLogin" class="mt32 flex justify-content-space-between">
          <u-button
            type="primary"
            plain
            color="#ff5628"
            :custom-style="{
              width: '300rpx',
              height: '90rpx',
              borderRadius: '16rpx',
              fontSize: '28rpx',
              border: '2rpx solid #FFB09B',
              marginLeft: 0
            }"
            @click="onLogin()"
            >其他方式登录
          </u-button>
          <u-button
            type="primary"
            plain
            color="#666666"
            :custom-style="{
              width: '300rpx',
              height: '90rpx',
              borderRadius: '16rpx',
              fontSize: '28rpx',
              border: '2rpx solid #CCCCCC',
              marginRight: 0
            }"
            @click="onNotLogin()"
            >暂不登录
          </u-button>
        </div>
        <!--        <div class="mt-50 text-center">-->
        <!--          仅蝉选合作业务人员使用，非特定用户无法登录,请<span class="text-primary" @click="openKefu">联系客服</span-->
        <!--          >了解详情-->
        <!--        </div>-->
      </view>
    </view>

    <view class="flex-1"></view>
    <div class="fixed flex align-items-center justify-content-center left-0 bottom-0 right-0 safe-area-padding">
      <div class="pb60">
        <agree-login v-model="checked"></agree-login>
      </div>
    </div>
    <back-app></back-app>
    <code-popup ref="codePopupRef"></code-popup>
    <login-popup ref="loginPopupRef" @success="quickSuccess" @openKefu="openKefu" />
  </view>
</template>

<script>
import { login } from '@/utils/weixin'
import { userInfo, wechatCodeLogin } from '@/services/module/user'
import { mapActions, mapGetters } from 'vuex'
import { loginAfter, onLoginSuccess, webLoginSuccess } from '@/utils/login'
import { cmmRoutes } from '@/routes'
import SwitchApi from '@/components/common/switch-api'
import { IS_JUMPING_LOGIN_PAGE } from '@/utils/request'
import store from '@/store'
import { isDirectionFunc } from '@/common/is-direction'
import { sls } from '@/utils/storage'
import { isStrictRelease } from '@/utils/env'
import lottery from '@/mixins/lottery'
import { authBindTutor } from '@/pagesA/common/authBindTutor'
import AgreeLogin from './components/agree-login'
import { forEach, init } from 'ramda'
import CodePopup from '@/components/home/code-popup'
import loginPopup from '@/components/login/login-popup.vue'
import { HOME_PAGE_URL } from '@/store/modules/platform.js'

export default {
  name: 'Login',
  components: {
    loginPopup,
    AgreeLogin,
    SwitchApi,
    CodePopup
  },
  mixins: [lottery],
  data() {
    return {
      loading: {
        wxLogin: false
      },
      fromPage: '',
      debugWx: null,
      notShowSmsLogin: false,
      checked: []
    }
  },
  onLoad(option) {
    this.fromPage = option.fromPage ?? ''
    this.fromWebSrc = option.fromWebSrc ?? ''
    if (this.fromWebSrc) {
      store.dispatch('setRecordQiepianUrl', decodeURIComponent(this.fromWebSrc))
    }
    this.notShowSmsLogin = option.notShowSmsLogin ?? false
  },
  onShow(options) {
    console.log('login onLoad', IS_JUMPING_LOGIN_PAGE.v)
  },
  onUnload() {
    IS_JUMPING_LOGIN_PAGE.v = false
  },
  computed: {
    ...mapGetters('share', ['homeShareInfo'])
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),
    openSwitchApi() {
      this.$refs.switchApi.onOpen()
    },
    openDebugWx() {
      if (isStrictRelease) {
        return
      }
      this.showToast('debug微信登录开启')
      this.debugWx = true
    },
    showToast(error) {
      uni.showToast({ title: error, icon: 'none' })
    },
    async onWechatLogin() {
      try {
        if (this.checked.length === 0) {
          uni.showToast({
            title: '请阅读并同意用户协议及隐私政策',
            icon: 'none'
          })
          return
        }
        this.loading.wxLogin = true
        const { errMsg, code } = await login()
        if (errMsg != 'login:ok') {
          this.showToast('获取code失败')
          return
        }
        console.log('获取code', code)
        await this.codeLogin(code)
        console.log('loginOk' + this.homeShareInfo.invitation_record_id)
        if (this.homeShareInfo.invitation_record_id) {
          store.commit('home/setLoginFlag', true)
        }
        authBindTutor()
        // uni.$emit('loginOk' + this.homeShareInfo.invitation_record_id)
      } catch (e) {
        console.log(e)
        this.showToast('网络错误')
      } finally {
        this.loading.wxLogin = false
      }
    },
    async codeLogin(code) {
      const {
        data: { errMsg, errCode, data }
      } = await wechatCodeLogin({
        code,
        debug: this.debugWx
      })
      if (errCode === 50009) {
        const unionId = data
        sls('BIND_UER_UNION_ID', unionId)
        this.$refs.loginPopupRef.onOpen({ quickNumber: true })
        // cmmRoutes.nav2_login_select(unionId)
        return
      }
      // 不让用户注册
      if (errCode === 50014) {
        const result = await uni.showModal({
          title: '登录失败',
          confirmColor: '#ff7752',
          confirmText: '联系客服',
          cancelText: '取消登录',
          content: '仅蝉选合作业务人员使用，非特定用户无法登录，请联系客服了解详情'
        })
        if (result[0]) {
          // 报错
          return
        } else {
          const { confirm } = result[1]
          if (confirm) {
            this.openKefu()
          }
        }
        return
      }
      if (errCode !== 0) {
        this.showToast(errMsg)
        return
      }
      const { token } = data
      await this.updateToken(token)
      await this.getUserInfo()
      onLoginSuccess()
    },
    quickSuccess() {
      const pages = getCurrentPages()
      if (pages?.length > 1) {
        uni.$emit('onSuccessLoginEvent') // tabbar页面需要事件触发
        // #ifdef MP-WEIXIN
        pages
          |> init()
          |> forEach((x) => {
            x.setData({
              backSuccessInfo: true
            })
          })
        // #endif
        uni.navigateBack() // 登入成功后返回原先的界面
      } else if (this.fromPage) {
        if (this.fromPage.includes('pagesB/ding/index')) {
          uni.reLaunch({ url: '/pagesB/ding/index' })
          return
        }
        if (this.fromPage.indexOf('pages/') === -1) {
          uni.reLaunch({
            url: '/pages/index/index'
          })
        } else {
          uni.reLaunch({
            url: this.fromPage
          })
        }
      } else {
        loginAfter()
      }
    },
    async getUserInfo() {
      let {
        data: { errCode, data, errMsg }
      } = await userInfo({}, false)
      if (errCode != 0) {
        this.showToast(errMsg)
        return
      }

      /*手机号不存在，说明是微信新用户*/
      if (!data?.phone) {
        this.$refs.loginPopupRef.onOpen({ quickNumber: true })
        // cmmRoutes.nav2_login_select()
        return
      }

      this.updateUserInfo({
        ...data
      })

      const direction = await isDirectionFunc()
      if (!direction) return

      const pages = getCurrentPages()
      if (pages?.length > 1) {
        uni.$emit('onSuccessLoginEvent') // tabbar页面需要事件触发
        // #ifdef MP-WEIXIN
        pages
          |> init()
          |> forEach((x) => {
            x.setData({
              backSuccessInfo: true
            })
          })
        // #endif
        const lastPage = pages[pages.length - 2]
        let delta = 2
        if (pages.length === 2 && pages[0]?.route === 'pagesA/common/login/index') {
          const url = HOME_PAGE_URL[store.state.platform.currentPlatform]
          uni.reLaunch({ url })
          return
        }
        if (lastPage?.route !== 'pagesA/common/login/index') {
          delta = 1
        }
        uni.navigateBack({ delta }) // 登入成功后返回原先的界面
      } else if (this.fromPage) {
        if (this.fromPage.includes('pagesB/ding/index')) {
          uni.reLaunch({ url: '/pagesB/ding/index' })
          return
        }
        if (this.fromPage.indexOf('pages/') === -1) {
          uni.reLaunch({
            url: '/pages/index/index'
          })
        } else {
          uni.reLaunch({
            url: this.fromPage
          })
        }
      } else {
        loginAfter()
      }
      //uni.navigateBack() // 登入成功后返回原先的界面
      webLoginSuccess()
    },
    onLogin() {
      cmmRoutes.nav2_login_register(this.fromPage)
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    onNotLogin() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        const platform = store.state.platform.currentPlatform
        uni.reLaunch({
          url: HOME_PAGE_URL[platform]
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: url('~@cdn?d193b1cac3db') no-repeat;
  background-size: 100vw auto;

  .bg {
    width: 100%;
    height: 593rpx;

    .icon {
      width: 150rpx;
      height: 230rpx;
      background: url('~@cdn?6b4d026e061a') no-repeat;
      background-size: 100% 100%;
    }
  }

  .btn-box {
    width: 100%;

    .wechat-btn {
      height: 90rpx;
      font-size: 28rpx;
      line-height: 90rpx;
      color: #fff;
      background: #ff5628;
      box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
    }

    .btn-1 {
      height: 90rpx;
      font-size: 28rpx;
      line-height: 90rpx;
      color: #ff5628;
      background: transparent;
      border: 0rpx solid transparent;
    }
  }
}
</style>
