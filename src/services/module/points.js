import request from '@/utils/request'

// 签到领积分列表
export function checkInList(data) {
  return request('v1/score/checkInList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 签到接口
export function checkInScore(data) {
  return request('v1/score/checkIn', {
    method: 'POST',
    data
  })
}
// 销售额达人积分列表
export function getGmvScoreList(data) {
  return request('v1/score/getGmvScoreList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 领取积分
export function receiveScore(data) {
  return request('v1/score/receiveScore', {
    method: 'POST',
    data
  })
}
// 新人任务 - 首次授权抖音号查询接口
export function authorAuthInfo(data) {
  return request('v1/score/authorAuthInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 新人任务 - 关注公众号接口
export function weChatSubscribeInfo(data) {
  return request('v1/score/openNotifyInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 每日任务积分列表
export function dailyTaskInfo(data) {
  return request('v1/score/dailyTaskInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 分享领取积分
export function shareHomeRecord(data) {
  return request('v1/score/shareHomeRecord', {
    method: 'POST',
    data
  })
}
// 积分商城奖品列表
export function prizeList(data, commonCheck = true) {
  return request(
    'v1/score/prizeList',
    {
      method: 'POST',
      data
    },
    { commonCheck }
  )
}
// 兑换
export function exchangePrize(data) {
  return request('v1/score/exchangePrize', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 积分兑换现金
export function convertYuanToScore(data) {
  return request('v1/score/convertYuanToScore', {
    method: 'post',
    data: { ...data }
  })
}
// 积分明细列表
export function getScoreList(data) {
  return request('v1/score/getScoreList', {
    method: 'POST',
    data
  })
}
// 积分预估列表
export function getEstimatedIncomeList(data) {
  return request('v1/score/estimated_income_list', {
    method: 'POST',
    data: { ...data }
  })
}
// 积分类型列表
export function getScoreSourceTypeList(data) {
  return request('v1/score/source_type_list', {
    method: 'GET',
    params: { ...data }
  })
}
// 获取积分商城奖品兑换详情
export function prizeOrderDetail(data) {
  return request('v1/score/prizeOrderDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 达人待领取积分
export function waitingGetScore(data) {
  return request('v1/score/waitingGetScore', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 新人任务汇总
export function newAccountTaskInfo(data) {
  return request('v1/score/newAccountTaskInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 获取邀请码
export function getPointInviteCode(data) {
  return request('v1/score/getInviteCode', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 积分及排名
export function getPointAndRank(data, commonCheck = true) {
  return request(
    'v1/score/scoreInfo',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}
