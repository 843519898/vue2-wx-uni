import request from '@/utils/request'

// 获取用户授权抖音号列表
export function getAuthListV2(params) {
  return request('v1/authormine/auth/listV2', {
    method: 'GET',
    params
  })
}

// 活动报名
export function signUp(data) {
  return request('v1/activity/promotion/signUp', {
    method: 'POST',
    data
  })
}

// 榜单+个人排名查询
export function getSummaryRankList(params) {
  return request('v1/activity/promotion/getSummaryRankList', {
    method: 'GET',
    params
  })
}

// 获取活动状态
export function getActivityStatus(params) {
  return request('v1/activity/promotion/getStatus', {
    method: 'GET',
    params
  })
}

// 获取倒计时时间
export function getCountDownTime(params) {
  return request('v1/activity/promotion/GetCountDownByPeriod', {
    method: 'GET',
    params
  })
}
