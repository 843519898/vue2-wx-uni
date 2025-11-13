import request from '@/utils/request'

/*
  生成货盘
 */
export function officerNameByAuthorId(params) {
  return request(
    'v1/preference/officerNameByAuthorId',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 0
    }
  )
}

//保存邀请达人记录

export function saveInvitationRecord(data) {
  return request(
    'v1/jx/author/invitationRecord/save',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 更新邀请用户的查看时间
export function authorLook(data) {
  return request(
    'v1/preference/officer/authorLook',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 0
    }
  )
}

// 根据邀请id 查询选品官详细信息
export function officerInvitation(params) {
  return request(
    'v1/preference/officer/invitation',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 0
    }
  )
}

// 生成精选海报
export function generatePoster(data) {
  return request(
    'v1/common/share/generatePoster',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 0,
      needPlatformCode: false
    }
  )
}
