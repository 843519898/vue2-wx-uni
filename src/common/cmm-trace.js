import Qs from 'qs'
import store from '../store/index'
import { isRelease } from '@/utils/env'
import { takeLast } from 'ramda'
import { fingerprint } from '@/utils/request'

const getEnv = require('../../get-env')

export function getCommonParams(isPost = false) {
  const pages = getCurrentPages()
  const last2Pages = pages |> takeLast(2)
  const lastPage = last2Pages?.pop()
  let cxPlatformId = {
    pages_kuaishou: 10053,
    pages_xhs: 10057
  }
  // #ifdef H5
  cxPlatformId.pages_xhs = 10059
  // #endif
  let platform = 10007 // 蝉选抖音模块的平台id
  for (let key in cxPlatformId) {
    if (lastPage && lastPage.route.includes(key)) {
      platform = cxPlatformId[key]
    }
  }
  return {
    [isPost ? 'token' : 't']: store?.state?.user?.token,
    [isPost ? 'site_id' : 'si']: 'cmm_jx',
    [isPost ? 'client_id' : 'ci']: fingerprint |> String,
    [isPost ? 'platform' : 'p']: platform,
    [isPost ? 'refer' : 'r']: lastPage?.route
  }
}

export function pushEvent(action, params = {}) {
  try {
    const body = {
      ...getCommonParams(),
      a: action.toString(),
      js: JSON.stringify(params)
    }
    const host = 'https://analysis.chanmama.com/rt.gif'
    const par = Qs.stringify(body)
    const url = `${host}?${par}`
    // const img = new Image()
    // img.src = url
    if (!isRelease) {
      console.warn('测试环境不发送埋点信息-gif')
      console.warn(body)
      console.warn(url)
      console.warn(par)
      return
    }
    uni.getImageInfo({
      src: url
    })
  } catch (e) {
    console.log(e)
  }
}

function getReportDomain() {
  switch (getEnv()) {
    case 'dev':
    case 'test':
      return 'https://cmm-analysis-test.cds8.cn'
    case 'stage':
    case 'prod':
      return 'https://analysis.chanmama.com'
  }
}

export async function postEvent(action, params = {}) {
  try {
    const body = {
      ...getCommonParams(true),
      action: action.toString(),
      attributes: params
    }
    const host = `${getReportDomain()}/v1/report`
    const option = {
      url: host,
      method: 'POST',
      data: JSON.stringify(body)
    }
    if (!isRelease) {
      console.warn('测试环境不发送埋点信息')
      console.warn(JSON.parse(option.data))
      console.warn(option)
      return
    }
    const [error, res] = await uni.request(option)
    if (error) {
      return Promise.reject(error)
    } else {
      return Promise.resolve(res)
    }
  } catch (e) {
    console.log(e)
    return Promise.reject(e)
  }
}
