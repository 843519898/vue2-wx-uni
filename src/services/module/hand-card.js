import request from '@/utils/request'

export function handCards(data) {
  return request('v1/handcard/handCards', {
    method: 'POST',
    data
  })
}
