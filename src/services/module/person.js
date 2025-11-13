import request from '@/utils/request'

/*
  获取商品达人信息
 */
export function getIntelligentPerson(data) {
  return request('v1/product/detail/authors', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取近30天热门视频
 */
export function getHotVideo(data) {
  return request('v1/product/detail/awemes', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取推广echart数据
 */
export function getSpread(data) {
  return request(
    'v1/product/detail/promoteSummary',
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
获取TOP10热推直播间
*/
export function getHotLiveStreaming(data) {
  return request('v1/product/detail/rooms', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
我的选品方向
*/
export function getMyPreference() {
  return request('v1/preference', {
    method: 'GET'
  })
}

/*
保存偏好商品
*/
export function saveMyPreference(data) {
  return request('v1/preference/save', {
    method: 'POST',
    data
  })
}
/*
更新带货偏好信息的权重
*/
export function updateWeight(data) {
  return request('v1/preference/category/updateWeight', {
    method: 'POST',
    data
  })
}
/*
保存偏好分类
*/
export function saveMyPreferenceCategory(data) {
  return request('v1/preference/category/save', {
    method: 'POST',
    data
  })
}
/*
批量偏好分类
*/
export function batchSaveMyPreferenceCategory(data) {
  return request('v1/preference/category/batchSave', {
    method: 'POST',
    data
  })
}
/*
删除偏好分类
*/
export function deleteMyPreferenceCategory(data) {
  return request('v1/preference/category/delete', {
    method: 'POST',
    data
  })
}

/*
选品官用户评分收集
*/
export function getUserEvaluation(data) {
  return request('v1/user/evaluation', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
偏好分类价格区间修改
*/
export function updateMyPreferenceCategory(data) {
  return request('v1/preference/category/update', {
    method: 'POST',
    data
  })
}

/*
获取选品官信息
*/
export function getPreferenceOfficer(data) {
  return request('v1/preference/officer', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
 带货方向列表_新
*/
export function getPreferenceCategoryList(data) {
  return request('v2/preference/category/list', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
 带货方向列表_新
*/
export function savePreference(data) {
  return request('v2/preference/save', {
    method: 'POST',
    data
  })
}
/*
 删除
*/
export function deletedPreference(data) {
  return request('v1/preference/category/deleted', {
    method: 'POST',
    data
  })
}
/*
 获取推荐达人列表
*/
export function preferenceAuthorlist(params) {
  return request('v1/preference/authorlist', {
    method: 'GET',
    params
  })
}

/*
 推荐达人更新
*/
export function preferenceAuthorUpdate(data) {
  return request('v1/preference/authorUpdate', {
    method: 'POST',
    data
  })
}
