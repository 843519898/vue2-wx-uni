import request from '@/utils/request'

// 获取商店下的商品信息
export function getAShopGoodsList(data) {
  return request('v1/shop/getAShopGoodsList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取商店详细信息
export function getAShopBaseData(data) {
  return request('v1/shop/getAShopBaseData', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
