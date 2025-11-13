import request from '@/utils/request'

// 收益概览
export function getOrderTeamOverview(data) {
  return request(
    'api/oms/order/team/overview',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 团队收益员工列表
export function getTeamUserList(data) {
  return request(
    'api/oms/order/team/user/list',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 团队收益小组列表
export function getTeamGroupList(data) {
  return request(
    'api/oms/order/team/group/list',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 团队收益订单列表
export function getOrderList(data) {
  return request(
    'api/oms/order/team/order/list',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 团队收益账号列表
export function getTeamAuthorList(data) {
  return request(
    'api/oms/order/team/authorList',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 团队收益商品列表
export function getOrderTeamProductList(data) {
  return request(
    'api/oms/order/team/product/list',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 团队收益店铺列表
export function getShopList(data) {
  return request(
    'api/oms/order/team/shop/list',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 获取团队信息
export function teamInfo(data, commonCheck) {
  return request(
    'api/oms/team/info',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck, serviceType: 6 }
  )
}

// 团队收益店铺列表
export function getOrderTeamRevenueAnalysis(data) {
  return request(
    'api/oms/order/team/analysis',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}
