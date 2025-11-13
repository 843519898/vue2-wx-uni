import request from '@/utils/request'
// 收益概览

export function getOrderTeamOverview(data) {
  return request('v3/order/getOrderTeamOverview', {
    method: 'POST',
    data
  })
}
// 获取账号下拉列表
export function getAccountDropList(data) {
  return request('v3/order/getAccountDropList', {
    method: 'POST',
    data
  })
}
// 获取账号下拉列表
export function getOrderList(data) {
  return request('v3/order/getOrderList', {
    method: 'POST',
    data
  })
}
// 获取员工下拉列表
export function getUserDropList(data) {
  return request('v3/order/getUserDropList', {
    method: 'POST',
    data
  })
}
// 获取商品列表
export function getOrderTeamProductList(data) {
  return request('v3/order/getOrderTeamProductList', {
    method: 'POST',
    data
  })
}
// 获取店铺列表
export function getShopList(data) {
  return request('v3/order/getShopList', {
    method: 'POST',
    data
  })
}
// 获取店铺列表
export function getOrderTeamAuthorList(data) {
  return request('v3/order/getOrderTeamAuthorList', {
    method: 'POST',
    data
  })
}
// 获取员工列表
export function getTeamUserList(data) {
  return request('v3/order/getTeamUserList', {
    method: 'POST',
    data
  })
}
// 获取小组下拉列表
export function getGroupDropList(data) {
  return request('v3/order/getGroupDropList', {
    method: 'POST',
    data
  })
}
// 获取团队信息
export function teamInfo(data, commonCheck) {
  return request(
    'v3/matrix/number/team/info',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}
// 获取详情分析
export function getOrderTeamRevenueAnalysis(data) {
  return request('v3/order/getOrderTeamRevenueAnalysis', {
    method: 'POST',
    data
  })
}
// 查看战报详情
export function getReportDetail(data) {
  return request('v3/order/getReportDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 查看是否生成战报
export function checkTodayReport(data) {
  return request('v3/order/checkTodayReport', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
