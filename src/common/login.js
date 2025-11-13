import { signout, userInfo } from '@/services/module/user'
import store from '@/store'
import getEnv from '../../get-env'
import { HOME_PAGE_URL } from '@/store/modules/platform'

export async function gotoLogin({ callBackUrl = null } = {}) {
  let {
    data: { errCode, data, errMsg }
  } = await userInfo({}, false, true)
  if (errCode == 0) {
    store.dispatch('user/updateUserInfo', data)
  }
}

export async function exitLogin(params, isReLaunch = true, isToRegister = false) {
  try {
    signout({}, { commonCheck: false })
    console.log(store, 'store')
    store.dispatch('user/changeInstool', false)
    store.dispatch('user/clearToken', false)
    store.dispatch('user/clearUserInfo', false)
    store.dispatch('initQiepianUrl')
    if (!params) {
      params = ''
    }
    if (isToRegister) {
      const platform = store.state.platform.currentPlatform
      const fromPage = HOME_PAGE_URL[platform]
      uni.reLaunch({
        url: `/pagesA/common/login/register?fromPage=${fromPage}`
      })
      return
    }
    if (isReLaunch) {
      uni.reLaunch({
        url: `/pagesA/common/login/index${params}`
      })
    }
  } catch (e) {
    console.log(e)
  }
}
/*获取蝉选切片地址*/
export function getCXQiepianAddress() {
  const ENV = getEnv()
  if (ENV === 'dev') return 'https://cx-qiepian-test.cds8.cn'
  if (ENV === 'test') return 'https://cx-qiepian-test.cds8.cn'
  if (ENV === 'stage') return 'https://cx-qiepian-stage.cds8.cn'
  if (ENV === 'prod') return 'https://qiepian.chanxuan.com'
  return ''
}
/*获取蝉选地址*/
export function getCXAddress() {
  const ENV = getEnv()
  if (ENV === 'dev') return 'https://cmm-jingxuan-test.cds8.cn'
  if (ENV === 'test') return 'https://cmm-jingxuan-test.cds8.cn'
  if (ENV === 'stage') return 'https://cmm-jingxuan-stage.cds8.cn'
  if (ENV === 'prod') return 'https://chanxuan.com'
  return ''
}
