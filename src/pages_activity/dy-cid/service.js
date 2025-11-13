import request from '@/utils/request'

export function bindUser(params) {
  return request(
    'v1/cid/bindUser',
    {
      method: 'GET',
      params
    },
    { commonCheck: false }
  )
}
