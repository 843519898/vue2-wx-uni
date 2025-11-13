import request from '@/utils/request'

// 麻雀小程序跳转获取token
export function sparrowRegister(data) {
  return request('v2/sparrow/register', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 素材库页面
export function imageSliceFindByProduct(data) {
  return request('v1/imageSlice/findByProduct', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 获取素材达人详细信息
export function getOneById(data) {
  return request('v1/audit/getOneById', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 获取用户授权切片达人数
export function getQpAuthorCount(data) {
  return request('v1/user/qpAuthorCount', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
