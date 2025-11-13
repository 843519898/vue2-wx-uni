import request from '@/utils/request'

/*
  达人列表
 */
export function getAuthorList(params) {
  return request(
    'v1/author/list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  达人联系方式
 */
export function getTalentContact(params) {
  return request(
    'v1/author/contact',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  带货偏好页面数据
 */
export function getAuthorCellGoodsPreferInfo(params) {
  return request(
    'v1/author/getAuthorCellGoodsPreferInfo',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  达人商品推荐
 */
export function getTalentRecommend(data) {
  return request(
    'v1/author/detail/recommend',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}
/*
  达人橱窗列表
 */
export function getStoreList(params) {
  return request(
    'v1/author/detail/storeList',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  达人跟进信息
 */
export function getTalentFollow(params) {
  return request(
    'v1/author/detail/follower',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  带货偏好页面所有相关接口
 */
export function getCellGoodsPreferOpt(data) {
  return request(
    'v1/author/cellGoodsPreferOpt',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}
