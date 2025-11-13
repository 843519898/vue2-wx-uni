import request from '@/utils/request'

// 小程序我的推广
export function appletMyBanners(data) {
  return request(
    'v1/home/appletMyBanners',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0
    }
  )
}

// 商品事件上报
export function report(data) {
  return request('v1/report', {
    method: 'POST',
    data
  })
}

/*
  蝉选小程序短链
 */
export function generateCxMiniScheme(data) {
  return request('v1/jx/cmmjx/generatescheme', {
    method: 'POST',
    data
  })
}

// 获取平台配置
export function getPlatformConfig(commonCheck = true) {
  return request(
    'api/platforms',
    {
      method: 'GET',
      params: {}
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}
