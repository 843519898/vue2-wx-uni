import request from '@/utils/request'
/*
  查高佣
 */
export function higherCommission(data) {
  return request(
    'v1/home/higherCommission',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { encrypt: true }
  )
}
/*
  查相似高佣商品
 */
export function simialrHigherCommission(data) {
  return request('v1/home/simialrHigherCommission', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  用户公众号相关信息
 */
export function getWxStatus(data) {
  return request('v1/user/wx/status', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  用户开启佣金&掉链通知
 */
export function setWxConfigOn(data) {
  return request('v1/user/config/on', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  高佣团可参团商品列表
 */
export function getGoodsGroupList(data) {
  return request('v1/product/group/list', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  高佣团历史商品列表
 */
export function getGoodsGroupHistoryList(data) {
  return request('v1/product/group/historyList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 高佣团报名参团
export function addGoodsGroupJoin(data) {
  return request('v1/product/group/join', {
    method: 'POST',
    data
  })
}
/*
  高佣团信息
 */
export function getHighRatioGroup(data) {
  return request('v1/product/detail/highRatioGroup', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 订阅商品
export function searchProductMonitor(data) {
  return request('v1/searchProductMonitor/monitor', {
    method: 'POST',
    data
  })
}
// 取消订阅商品
export function searchProductMonitorCancel(data) {
  return request('v1/searchProductMonitor/cancel', {
    method: 'POST',
    data
  })
}
// 批量查高佣
export function batchSearchHighRatio(data) {
  return request('v1/batchSearchHighRatio/search', {
    method: 'POST',
    data
  })
}
// 批量查高佣-获取新会话
export function getBatchSearchHighRatioSession(data) {
  return request('v1/batchSearchHighRatio/getSession', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 批量查高佣-获取高佣列表
export function batchSearchHighRatioList(data) {
  return request('v1/batchSearchHighRatio/list', {
    method: 'POST',
    data
  })
}
//批量查高佣-复制商品链接
export function copyURL(data) {
  return request('v1/batchSearchHighRatio/copyURL', {
    method: 'POST',
    data
  })
}
