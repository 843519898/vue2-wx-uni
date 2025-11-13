import request from '@/utils/request'

// 达人日志-媒介维度统计信息
export function getVideoList(params) {
  return request('v1/video/list', {
    method: 'GET',
    params
  })
}

// 素材库列表
export function getQueryList(params) {
  return request('v1/video/vList', {
    method: 'GET',
    params
  })
}

// 相似素材库列表
export function getSimilarList(params) {
  return request('v1/video/similarList', {
    method: 'GET',
    params
  })
}

// 素材包列表
export function getMaterialList(params) {
  return request(
    'v1/material/list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 4
    }
  )
}

// 素材推广信息
export function getMaterialBaseInfo(params) {
  return request(
    'v1/auth/material/base_info',
    {
      method: 'GET',
      params
    },
    { serviceType: 4 }
  )
}

// 更新用户素材包订阅设置
export function setMasterialSubscribe(data) {
  return request('v1/origin-material/subscribe', {
    method: 'POST',
    data
  })
}

// 预发布的素材包个数
export function getGoodMaterialStatus(params) {
  return request('v1/material/product/status', {
    method: 'GET',
    params
  })
}

// 获取用户领取状态
export function getUserMaterialStatus(params) {
  return request('v1/material/user/status', {
    method: 'GET',
    params
  })
}

export function setMaterialSubscribe(data) {
  return request('v1/material/product/subscribe/update', {
    method: 'POST',
    data
  })
}

// 用户绑定合作机构导师
export function authBindTutorV2(data) {
  return request('v1/jx/auth/bindTutorV2', {
    method: 'POST',
    data
  })
}

// 记录机构导师用户查看物料
export function materialReport(data) {
  return request('v1/material/report', {
    method: 'POST',
    data
  })
}

// 获取商品相关素材包简略信息
export function getProductMaterialBrief(params) {
  return request(
    'v1/material/productMaterialBrief',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 4
    }
  )
}

//查询用户是否有该素材的去水印记录
export function checkOneAwemeNoWatermark(params, commonCheck = true) {
  return request(
    'v1/video/tool/checkOneAwemeNoWatermark',
    {
      method: 'GET',
      params
    },
    { commonCheck }
  )
}
