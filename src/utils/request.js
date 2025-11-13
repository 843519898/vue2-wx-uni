import store from '@/store/index'
import { getNum } from './tools'
import { gls, sls } from './storage'
import { cmmRoutes } from '@/routes'
import { aesDecrypt, aesEncrypt } from '@/utils/aes'
import { platformEnum } from '@/store/modules/platform'
import { getDeviceId } from './device-fingerprint'

// 使用新的设备指纹生成逻辑
export let fingerprint = getDeviceId()

const getEnv = require('../../get-env')
// const getEnv = () => 'stage'

const CMMURL = {
  dev: 'https://sv-api-test.cds8.cn',
  test: 'https://sv-api-test.cds8.cn',
  stage: 'https://sv-api-stage.cds8.cn',
  prod: 'https://api-service.chanmama.com'
}

const JXURL = {
  dev: 'https://cmm-jx-test-api.cds8.cn',
  test: 'https://cmm-jx-test-api.cds8.cn',
  stage: 'https://cmm-jingxuan-stage-api.cds8.cn',
  prod: 'https://api-service.chanxuan.com'
}

const TZURL = {
  dev: 'https://cmm-instool-api-test.cds8.cn',
  test: 'https://cmm-instool-api-test.cds8.cn',
  stage: 'https://cmm-instool-api-stage.cds8.cn',
  prod: 'https://tz-api.chanmama.com'
}

export const CASURL = {
  dev: 'https://cmm-cas-test.cds8.cn',
  test: 'https://cmm-cas-test.cds8.cn',
  stage: 'https://cmm-cas-stage.cds8.cn',
  prod: 'https://passport.chanmama.com'
}

// 微服务接口
export const MICROURL = {
  dev: 'https://cmm-jingxuan-test.cds8.cn',
  test: 'https://cmm-jingxuan-test.cds8.cn',
  stage: 'https://cmm-jingxuan-stage.cds8.cn',
  prod: 'https://www.chanxuan.com'
}

export const SCURL = {
  dev: 'https://cz-zc-api-test.cds8.cn',
  test: 'https://cz-zc-api-test.cds8.cn',
  stage: 'https://api-service.chanxuan.com/zc',
  prod: 'https://api-service.chanxuan.com/zc'
}
const CJURL = {
  dev: 'https://ck-clip-api-test.cds8.cn',
  test: 'https://ck-clip-api-test.cds8.cn',
  stage: 'https://ck-clip-api-stage.cds8.cn',
  prod: 'https://api-service.chanjian.cc'
}
const serviceArr = {
  0: JXURL,
  1: CMMURL,
  2: TZURL,
  3: CASURL,
  4: SCURL,
  5: CJURL,
  6: MICROURL
}

export const X_PLATFORM_ID = 10007

export function getBaseUrl(serviceType) {
  return serviceArr[serviceType][getEnv()]
}

// 登入错误码
export function getLoginErrCodes() {
  return [40004, 40005, 40006, 40007, 42014, 40015, 40001, 40002, 40003]
}

// 维护错误码
export function getMaintainErrCodes() {
  return [10000]
}

// 用户没有同意隐私错误码
export function getErrorPrivacyCode() {
  return [40008]
}
export const IS_JUMPING_LOGIN_PAGE = { v: false }
async function checkStatus(response, encrypt = false) {
  let {
    data: { errCode, code, errMsg, message }
  } = response
  // 团长API兼容
  if (typeof errCode === 'undefined') {
    errCode = code
    response.errCode = code
  }
  if (typeof errMsg === 'undefined') {
    response.errMsg = message
  }
  const loginErrCodes = getLoginErrCodes()
  const maintainErrCodes = getMaintainErrCodes()
  const errorPrivacyCode = getErrorPrivacyCode()
  if (errorPrivacyCode.includes(errCode)) {
    uni.$emit('onAgreePrivacyPopup')
    return null
  }
  if (loginErrCodes.includes(errCode)) {
    await store.dispatch('user/clearToken', false)
    await store.dispatch('user/clearUserInfo', false)
    let routes = getCurrentPages()
    switch (routes[routes.length - 1].route) {
      case 'pages/index/index':
        cmmRoutes.reLaunch_login('/pages/index/index')
        break
      case 'pages/order/index':
        cmmRoutes.reLaunch_login('/pages/order/index')
        break
      case 'pagesB/mine/index':
      case 'pages/mine/index':
        cmmRoutes.reLaunch_login('/pages/mine/index')
        break
      case 'pagesA/singleBlasting/index':
        cmmRoutes.reLaunch_login('/pagesA/singleBlasting/index')
        break
      // case 'pagesA/material/detail':
      //   cmmRoutes.reLaunch_login('/pagesC/material/detail')
      //   break
      default:
        if (!IS_JUMPING_LOGIN_PAGE.v) {
          IS_JUMPING_LOGIN_PAGE.v = true
          cmmRoutes.nav2_login()
        }
    }
    return null
  }
  if (maintainErrCodes.includes(errCode)) {
    cmmRoutes.nav2_maintain()
    return null
  }
  return response
}

function formatOptions(options) {
  let result = options
  if (options.method === 'GET') {
    result = {
      method: options.method,
      data: options.params
    }
  }
  return result
}

export default async function request(
  reqUrl,
  options = { method: 'GET' },
  { serviceType = 0, commonCheck = true, encrypt = false, requestInstance, needPlatformCode = true } = {}
) {
  const Authorization = getAuthorization(serviceType)
  if (encrypt) {
    options = await checkEncrypt(options)
  }
  const requestPromise = new Promise((resolve, reject) => {
    // 转换成大写
    const platformCodeKey = store.state.platform.currentPlatform.toUpperCase()
    const platformCode = platformEnum[platformCodeKey] || platformEnum.DOUYIN
    const header = {
      [Authorization]: store.state.user.token ?? '',
      'X-Client-Id': fingerprint,
      'x-platform-id': X_PLATFORM_ID // 来源的标记10007表示来源小程序
      // 'Cookie': gls('cookie')
    }
    if (serviceType === 0 || serviceType === 6) {
      header['x-business-code'] = 'jingxuan'
      needPlatformCode && (header['x-platform-code'] = platformCode)
    }
    const requestTask = uni.request({
      url: `${getBaseUrl(serviceType)}/${reqUrl}`,
      ...formatOptions(options),
      header,
      success: resolve,
      fail: (e) => {
        if (e.errMsg === 'request:fail abort') {
          //主动取消的请求不做处理
        } else {
          // TODO
        }
      }
    })
    if (requestInstance) {
      requestInstance.value = requestTask
    }
  })
  const res = await requestPromise
  if (res?.header) {
    const cookie = await setCookie(res.header['Set-Cookie'])
    cookie && sls('cookie', cookie)
  }
  // console.log('=============cookie=======')
  // console.log(res.header['Set-Cookie'])
  // console.log(cookie)

  let newResponse = res
  if (newResponse.data?.data && encrypt) {
    newResponse.data.data = await decryptData(newResponse.data.data)
  }
  if (commonCheck) {
    newResponse = await checkStatus(res)
  }

  if (newResponse && (newResponse.data?.data?.score_tip || newResponse.data?.extraData?.score_tip)) {
    const score_tip = newResponse.data?.data?.score_tip || newResponse.data?.extraData?.score_tip
    if (score_tip.type !== 0) {
      store.dispatch('points/setPromise')
    }
    const extraData = {}
    if (reqUrl.includes('addMoreStoreWithMoreAuthorV2')) {
      extraData.isAddStore = true
    }
    store.dispatch('points/openToast', {
      ...score_tip,
      ...extraData
    })
  }
  if (newResponse) {
    console.log(reqUrl, '   ', newResponse?.data)
    return newResponse
  }
}

function getAuthorization(serviceType) {
  const xAuthorizationHeader = [0, 2, 4, 6]
  return xAuthorizationHeader.includes(serviceType) ? 'X-Authorization-Cx' : 'Authorization'
}

async function setCookie(cookie) {
  try {
    if (cookie && !gls('CMM_A_C_ID')) {
      const [error, res] = await uni.request({
        url: 'https://analysis.chanmama.com/v1/jsonp'
      })
      const CMM_A_C_ID = res.data.slice(2, -3)
      sls('CMM_A_C_ID', CMM_A_C_ID)
    }
    if (!cookie) {
      cookie = ''
    }
    cookie += `; CMM_A_C_ID=${gls('CMM_A_C_ID')}`

    return cookie
  } catch (e) {
    console.log(e)
  }
}

async function checkEncrypt(option) {
  for (const dataKey of ['data', 'params']) {
    const params = option[dataKey]
    if (params) {
      const keys = Object.keys(params)
        .map((key) => key + '=' + params[key])
        .join('&')
      const encryptParams = await aesEncrypt(keys)
      // const encodeParams = Base64.encode(encryptParams)
      option[dataKey] = { encode: encryptParams, encrypt: 1 }
    }
  }
  return option
}

async function decryptData(data) {
  const decode = await aesDecrypt(data)
  const res = JSON.parse(decode)
  return res
}
