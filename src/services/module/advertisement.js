import request from '@/utils/request'

/*
  获取头部广告信息数据
 */
export function getAd() {
  return request('v1/home/index', {
    method: 'GET'
  })
}

/*
  小程序首页重要活动
 */
export function getMainMiniActivity() {
  return request('v1/home/mainMini', {
    method: 'GET'
  })
}

/*
  活动中心
 */
export function getActivityCenter(data) {
  return request('v1/home/activityCenter', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
