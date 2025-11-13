import request from '@/utils/request'

/*
<<<<<<< HEAD
订阅达人列表
*/
export function getAuthorList(params) {
  return request('v1/subscribeAuthor/authorList', {
    method: 'GET',
    params
  })
}
/*
  冷启动达人列表
*/
export function getDefaultAuthorList(params) {
  return request('v1/subscribeAuthor/defaultAuthorList', {
    method: 'GET',
    params
  })
}
/*
获取和设置盯爆品通知
*/
export function getSetDingBlast(params, commonCheck) {
  return request(
    'v1/uswitch/getSetDingBlast',
    {
      method: 'GET',
      params
    },
    { commonCheck }
  )
}
/*
获取和设置动态简报通知
*/
export function getSetDynamicReport(params, commonCheck) {
  return request(
    'v1/uswitch/getSetDynamicReport',
    {
      method: 'GET',
      params
    },
    { commonCheck }
  )
}
/*
删除订阅达人
*/
export function deleteAuthor(data) {
  return request('v1/subscribeAuthor/deleteAuthor', {
    method: 'POST',
    data
  })
}

/*
订阅达人排序
*/
export function updateAuthorSort(data) {
  return request('v1/subscribeAuthor/updateAuthorSort', {
    method: 'POST',
    data
  })
}

/*
盯爆品商品销量设置
*/
export function blastSetting(data) {
  return request('v1/subscribeAuthor/blastSetting', {
    method: 'POST',
    data
  })
}
/*
  搜索达人
 */
export function searchAuthor(data) {
  return request('v1/subscribeAuthor/searchAuthor', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  订阅达人
*/
export function subscribeAuthor(data) {
  return request('v1/subscribeAuthor/subscribeAuthor', {
    method: 'POST',
    data
  })
}
/*
  相似达人
 */
export function similarAuthor(data) {
  return request('v1/subscribeAuthor/similarAuthor', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  推荐达人
 */
export function recommendAuthor(data) {
  return request('v1/subscribeAuthor/recommendAuthor', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  爆品动态
 */
export function subscribeAuthorList(data) {
  return request('v2/subscribeAuthor/authorHotProduct', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  订阅达人的动态简报概览
 */
export function getAuthorDynamicReport(data) {
  return request('v1/subscribeAuthor/authorDynamicReport', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  重新订阅达人
 */
export function reSubscribeAuthor(data) {
  return request('v1/subscribeAuthor/reSubscribe', {
    method: 'POST',
    data
  })
}
/*
  获取指定创作方向的top达人
 */
export function getDirectionTopList(data) {
  return request('v1/author/direction/topList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  用户-达人-创作方向保存
 */
export function saveDirection(data) {
  return request('v1/user/direction/save', {
    method: 'POST',
    data
  })
}
/*
  用户冷启动结束
 */
export function setBootComplete(data) {
  return request('v1/user/bootComplete', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  订阅达人的动态简报详情顶部数据
 */
export function getAuthorDynamicReportDetailHead(data) {
  return request('v1/subscribeAuthor/authorDynamicReportDetailHead', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  订阅达人的动态简报详情
 */
export function getAuthorDynamicReportDetail(data) {
  return request('v1/subscribeAuthor/authorDynamicReportDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  爆品商品详情（小程序）
 */
export function getHotProductDetailMap(data) {
  return request('v1/subscribeAuthor/hotProductDetailMap', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
 微信推送配置状态列表
 */
export function getQPConfigList(params, commonCheck) {
  return request(
    'v1/wxpublic/configList',
    {
      method: 'GET',
      params
    },
    { commonCheck }
  )
}

/*
 修改微信推送配置状态
 */
export function changeQPConfig(data, commonCheck) {
  return request(
    'v1/wxpublic/changeConfig',
    {
      method: 'POST',
      data
    },
    { commonCheck }
  )
}

// 订阅达人的动态简报批量信息
export function authorDynamicReportBatchInfo(data) {
  return request('v1/subscribeAuthor/authorDynamicReportBatchInfo', {
    method: 'POST',
    data
  })
}
