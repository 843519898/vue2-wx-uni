import request from '@/utils/request'

// 订单统计 --- 七项数据统计
export function getOrderStatistical(data) {
  return request(
    'v1/order/ostat',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true
    }
  )
}

// 商品排行
export function getOrderRank(data) {
  return request(
    'v1/order/prq',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true
    }
  )
}

// 商品统计详情 和 折线图
export function getOrderSummary(data) {
  return request(
    'v1/order/psq',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true
    }
  )
}

// 订单统计商品详情
export function getOrderOsq(data) {
  return request(
    'v1/order/osq',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true
    }
  )
}

// 商品框下拉列表
export function getGoodsSelect(data) {
  return request(
    'v1/order/pou',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true
    }
  )
}

//  商品分析
export function getProductDetail(data) {
  return request('v2/order/productDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

//  店铺分析
export function getShopDetail(data) {
  return request('/v2/order/shopDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  账号分析
export function getAuthorDetail(data) {
  return request('/v2/order/authorDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  头部数据概览
 */
export function getOrderOverview(data) {
  return request('v2/order/overview', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  商品榜
 */
export function getProductOutline(data) {
  return request('v2/order/productOutline', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  账号榜
 */
export function getAuthorOutline(data) {
  return request('v2/order/authorOutline', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  店铺榜
 */
export function getShopOutline(data) {
  return request('v2/order/shopOutline', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  订单明细
 */
export function getOrderDetail(data) {
  return request('v2/order/detail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  用户的授权达人列表【用于订单查询】
 */
export function getUserAuthorlist(data) {
  return request('v2/order/userAuthorlist', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
