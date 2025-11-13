import request from '@/utils/request'

// 系统维护信息查询
export function checkSystemUpgrade(params) {
  return request(
    'api/system-upgrade',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 0,
      commonCheck: true
    }
  )
}

// 收益页面滚动公告
export function getAnnouncement(data) {
  return request('v1/announcement/tempNotice', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
