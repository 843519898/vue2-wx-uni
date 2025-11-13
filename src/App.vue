<script>
import Vue from 'vue'
import { mapActions } from 'vuex'
import { myCache } from './utils/storage'
import store from '@/store'
import { userInfo } from '@/services/module/user'
import { trackEvent } from '@/common/event'
import { authBindTutorV2, materialReport } from '@/services/module/material'
import { gls, rls, sls } from '@/utils/storage'
import { checkSEM } from '@/utils/sem'
import { saveChannelId } from '@/utils/channel'
import { updateScore } from '@/pages_points/points'
import { has } from 'ramda'
import { platformEnum, PLATFORM_STORAGE_KEY, HOME_PAGE_URL } from '@/store/modules/platform'
import { isRelease } from '@/utils/env'
import { getToken } from '@/utils/js-bridge'
import { checkSystemUpgrade } from '@/services/module/system'
import { MICROURL, X_PLATFORM_ID } from '@/utils/request'
import { initDeviceFingerprint } from '@/utils/device-fingerprint'
import getEnv from '../get-env'

// 重写uni.switchTab方法 如果失败了走navigateTo
const originalSwitchTab = uni.switchTab
uni.switchTab = (options = {}) => {
  const { url, success, fail, complete } = options
  return originalSwitchTab({
    url,
    success: (res) => {
      success && success(res)
    },
    fail: (err) => {
      if (err.errMsg.includes('can not switch to no-tabBar page')) {
        uni.reLaunch({
          url,
          success: (res) => {
            success && success(res)
          },
          fail: (error) => {
            fail && fail(error)
          },
          complete
        })
        return
      }
      fail && fail(err)
    },
    complete
  })
}

export default {
  onLaunch: async function (option) {
    console.log(isRelease, 'isReleaseisRelease')
    if (!isRelease) {
      if (
        option.path !== 'pages/index/index' &&
        option.path !== 'pagesA/mine/index' &&
        option.path !== 'pagesB/mine/index' &&
        option.path !== 'pagesA/goods/detail' &&
        option.path !== 'pagesA/config/index'
      ) {
        uni.redirectTo({
          url: '/pages/index/index'
        })
        return
      }
    }
    // 初始化设备指纹
    initDeviceFingerprint()

    this.getRegionList()
    // gotoLogin()
    const e = uni.getSystemInfoSync()
    console.log(e, '设备信息')
    Vue.prototype.windowHeight = e.windowHeight
    Vue.prototype.platform = e.platform
    Vue.prototype.statusBar = e.statusBarHeight
    // #ifndef MP
    Vue.prototype.customBar = e.platform == 'ios' ? 44 : 48
    // #endif

    // #ifdef APP-PLUS || H5
    Vue.prototype.customBar = 44
    Vue.prototype.statusBar = 44
    // #endif

    // #ifdef MP-WEIXIN
    // ios不做返回app的能力
    if (e.platform !== 'ios') {
      const res = wx.getLaunchOptionsSync()
      if (res.scene === 1069) {
        this.upDateBackApp()
      } else {
        this.initDateApp()
      }
    }
    Vue.prototype.customBar = e.platform == 'ios' ? 44 : 48
    Vue.prototype.menuButtonBoundingClientRect = uni.getMenuButtonBoundingClientRect()
    // #ifndef H5
    // 胶囊距离状态栏的高度
    Vue.prototype.menuTop = Vue.prototype.menuButtonBoundingClientRect.top - Vue.prototype.statusBar
    // #endif

    // 胶囊高度
    Vue.prototype.menuHeight = Vue.prototype.menuButtonBoundingClientRect.height
    // 包含胶囊以及上下边距的高度
    Vue.prototype.menuLineHeight = Vue.prototype.menuTop * 2 + Vue.prototype.menuHeight
    // 胶囊宽度以及胶囊右边距
    Vue.prototype.menuWidthMargin = e.windowWidth - Vue.prototype.menuButtonBoundingClientRect.left

    // Vue.prototype.customBar = custom.bottom + custom.top - e.statusBarHeight
    // #endif

    // #ifdef MP-ALIPAY
    Vue.prototype.customBar = e.statusBarHeight + e.titleBarHeight
    // #endif
    // Promise.resolve().then(() => {
    //   UpdateManager.run()
    // })
    // try {
    //   uni.getPrivacySetting({
    //     success: (res) => {
    //       console.log(res, 'getPrivacySetting') // 返回结果为: res = { needAuthorization: true/false, privacyContractName: '《xxx隐私保护指引》' }
    //       if (res?.needAuthorization) {
    //         // 需要弹出隐私协议
    //         uni.navigateTo({
    //           url: '/pages/privacyPolicy/index'
    //         })
    //       }
    //     },
    //     fail: () => {},
    //     complete: () => {}
    //   })
    // } catch (e) {
    //   console.log(e)
    // }

    // Vue.prototype.isInMiniProgram = true

    // #ifdef H5
    const ua = navigator.userAgent.toLowerCase()
    Vue.prototype.isInMiniProgram =
      option.query.isInMiniProgram == '1' || /miniprogram/i.test(ua) || /micromessenger.*miniProgram/i.test(ua)

    if (option.query?.token) {
      store.dispatch('user/updateToken', option.query?.token)
    }
    const isInApp = option.query?.isInApp == '1' || localStorage.getItem('isInApp') == '1'
    Vue.prototype.isInAndroidWebView = e.platform === 'android' && isInApp

    if (isInApp) {
      Vue.prototype.isInApp = true
      const lt = await getToken()

      const { data, errCode } = lt
      const { token } = data
      if (errCode === 0) {
        store.dispatch('user/updateToken', token)
      }
      localStorage.setItem('isInApp', isInApp)
    }
    // #endif

    await this.handleCheckSystemUpgrade()

    // #ifndef H5
    const defaultPlatform = uni.getStorageSync(PLATFORM_STORAGE_KEY) || platformEnum.DOUYIN

    if (option.path) {
      this.setPlatformByRoute(option.path, defaultPlatform)
    }

    // 如果默认平台不是抖音 则重定向
    const homePageUrlList = Object.values(HOME_PAGE_URL)
    if (
      defaultPlatform &&
      defaultPlatform !== platformEnum.DOUYIN &&
      option.path &&
      homePageUrlList.includes(`/${option.path}`)
    ) {
      // 跳转到对应平台的首页
      uni.reLaunch({
        url: HOME_PAGE_URL[defaultPlatform]
      })
    }
    // #endif
    // await store.dispatch('platform/getPlatformConfigAction')
  },
  onShow: async function (option) {
    console.log(option, 'app---onShow----------')

    // 添加防抖，避免频繁触发认证检查
    if (this._authCheckTimer) {
      clearTimeout(this._authCheckTimer)
    }

    this._authCheckTimer = setTimeout(() => {
      if (option && option.referrerInfo && option.referrerInfo.extraData) {
        console.log('navigateBackMiniProgram extraData:', option.referrerInfo.extraData)
        const extraData = option.referrerInfo.extraData
        if (extraData.from_type === 'copy_good_link') {
          if (extraData.show_dy_auth) {
            uni.$emit('showAuthDouPopup')
            return
          }
          uni.$emit('showAuthExpiredPopup', [], false, true)
        }
      }
    }, 100) // 100ms防抖

    saveChannelId()
    checkSEM(option)
    sls('isDyLinkBoolean', true)
    uni.$emit('onClipboardAppShow')
    const token = option?.referrerInfo?.extraData?.formCxWxapp?.cx_token || option?.query?.cx_token
    if (token && token !== store.state.user.token) {
      await store.dispatch('user/clearToken', false)
      await store.dispatch('user/clearUserInfo', false)
      await this.updateToken(token)
      await updateScore()
    }
    if (store.state.user.token) {
      await getUserInfo()
    }
    // 判断是否有团长权限--有就存到缓存
    if (option.query?.isFlag == '1' && option.query?.user_id) {
      myCache('user_id', option.query.user_id, 60 * 30 * 2 * 24 * 3600)
    }
    if (has('user_id', option.query)) {
      trackEvent('AllPagesShare', 'Click', 'Share', option.path, {
        External_source: gls('info')?.id ?? '',
        user_id: option.query?.user_id ?? ''
      })
    }
    // #ifdef MP-WEIXIN
    uni.getSystemInfo({
      success: (e) => {
        // ios不做返回app的能力
        if (e.platform !== 'ios') {
          const res = wx.getEnterOptionsSync() //这是获取本次进入的，需要每次获取
          if (res.scene === 1069) {
            this.upDateBackApp()
          } else {
            this.initDateApp()
          }
        }
      }
    })
    // #endif
    if (option?.query?.scene) {
      materialReport({ id: option?.query?.scene })
      if (gls('info')?.id) {
        authBindTutorV2({ id: option?.query?.scene })
      } else {
        sls('partner_scene', option?.query?.scene)
      }
    }
  },
  onHide: function () {
    // this.initDateApp()
    rls('isValuationRegisterUser')
    console.log('App Hide')
  },
  onError(error) {
    // reportWxEvent('code_error', {
    //   source: 'APP.onError',
    //   error: JSON.stringify(error),
    //   build_time: dayjs(BUILD_TIME).format('YYYY-MM-DD HH:mm:ss'),
    //   user_info: JSON.stringify(gls('info'))
    // })
  },
  onUnhandledRejection(error) {
    // reportWxEvent('code_error', {
    //   source: 'APP.onUnhandledRejection',
    //   error: JSON.stringify(error),
    //   build_time: dayjs(BUILD_TIME).format('YYYY-MM-DD HH:mm:ss'),
    //   user_info: JSON.stringify(gls('info'))
    // })
  },
  methods: {
    ...mapActions(['upDateBackApp', 'initDateApp']),
    ...mapActions('region', ['getRegionList']),
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    // 监听分享卡片进入的页面 切换平台
    setPlatformByRoute(route, defaultPlatform) {
      // 根据路由前缀判断平台
      const platformMap = {
        'pages_kuaishou/': platformEnum.KUAISHOU
      }
      const platform =
        Object.entries(platformMap).find(([prefix]) => route.startsWith(prefix))?.[1] || defaultPlatform
      store.commit('platform/setCurrentPlatform', platform)
    },
    async handleCheckSystemUpgrade() {
      try {
        const { data } = await checkSystemUpgrade()
        const isNeedToUpgrade = data?.running && data?.upgrade
        if (isNeedToUpgrade) {
          const upgradeUrl = `${
            MICROURL[getEnv()]
          }/pc/maintenance?platform=${X_PLATFORM_ID}&isMini=1&maintenanceInfo=${encodeURIComponent(
            JSON.stringify(data)
          )}`

          uni.reLaunch({
            url: `/pages/goods/commont-more?url=${encodeURIComponent(upgradeUrl)}`
          })
        }
      } catch (error) {
        console.log('🚀 ~ handleCheckSystemUpgrade ~ error:', error)
      }
    }
  }
}

// async function checkClipboardData () {
//   try {
//     const { data } = await getClipboardData()
//     console.log('剪切板内容')
//     console.log(data)
//     if (data && data.includes('http') && gls('clipboardData') !== data) {
//       sls('clipboardData', data)
//       // uni.$emit('checkClipboardData', data)
//       setTimeout(() => { uni.$emit('checkClipboardData', data) }, 1500)
//     }
//   } catch (e) {
//     console.log(e)
//   }
// }

async function getUserInfo() {
  try {
    const {
      data: { data, errCode }
    } = await userInfo({}, false, false)
    if (errCode != 0) {
      return
    }
    await store.dispatch('user/updateUserInfo', data)
  } catch (e) {
    console.log(e)
  }
}
</script>

<style lang="scss">
/* 每个页面公共css */
@import 'style/base';
@import 'uview-ui/index.scss';

::-webkit-scrollbar {
  display: none;
  width: 0 !important;
  height: 0 !important;
  background: transparent;
  appearance: none;
}
</style>
