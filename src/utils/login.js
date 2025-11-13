import { checkPhoneStatus } from '@/services/module/user'
import store from '@/store'
import { jumpSource } from '@/utils/sem'
import { trackEvent } from '@/common/event'
import { bindUser } from '@/pages_activity/dy-cid/service'
import { gls, rls, sls } from '@/utils/storage'
import { HOME_PAGE_URL } from '@/store/modules/platform'

export function loginAfter() {
  // 判断store中platform平台是否为kuaishou
  const url = HOME_PAGE_URL[store.state.platform.currentPlatform]
  if (!url) {
    return uni.showToast({ title: '暂无该平台相关页面', icon: 'none' })
  }
  const routeJumpFunc = url.includes('pages/') ? uni.switchTab : uni.redirectTo
  routeJumpFunc({
    url
  })
}

export function webLoginSuccess() {
  if (store.state.common.recordQiepianUrl) {
    store.dispatch('setQiepianUrl')
  }
}

export function onLoginSuccess() {
  semReport()
  uni.$emit('closeLoginPopup')
  const cidCode = gls('cidCode')
  if (cidCode) {
    bindCIDUser(cidCode)
  }
}

function semReport() {
  if (jumpSource.value) {
    trackEvent('LoginRegister', 'Register', 'LoginRegistration', '', {
      ParentPage: 'ChanmamaBD'
    })
  }
}

// 根据手机获取账号注册和微信绑定状态
export async function isWechatBindPhoneOk(phone, isBindNew = true) {
  try {
    const {
      data: { data, errCode, errMsg }
    } = await checkPhoneStatus({ phone })
    if (errCode != 0) {
      uni.showToast({ title: errMsg, icon: 'none' })
      return false
    } else {
      const { registration, bind_wechat } = data
      // 绑定已有账号
      if (!isBindNew) {
        if (!registration) {
          uni.showToast({ title: '该手机号未注册', icon: 'none', duration: 3000 })
          return false
        }
        if (bind_wechat) {
          uni.showToast({ title: '该手机号已经绑定了微信', icon: 'none', duration: 3000 })
          return false
        }
      } else {
        // 绑定新账号
        if (registration) {
          uni.showToast({ title: '该手机号已经注册', icon: 'none', duration: 3000 })
          return false
        }

        if (bind_wechat) {
          uni.showToast({ title: '该微信已绑定', icon: 'none', duration: 3000 })
          return false
        }
      }

      return true
    }
  } catch (e) {
    console.log(e)
    return false
  }
}

export async function bindCIDUser(cidCode) {
  try {
    const {
      data: { errCode }
    } = await bindUser({ enc: cidCode })
    if (errCode !== 0) {
      sls('cidCode', cidCode)
    } else {
      rls('cidCode')
    }
  } catch (e) {
    console.log(e)
  }
}
