import request from '@/utils/request'

export function findForPublic(params) {
  return request('v1/imageSlice/findForPublic', {
    method: 'GET',
    params
  })
}
export function findByProductIdAndKolId(params) {
  return request('v1/imageSlice/findByProductIdAndKolId', {
    method: 'GET',
    params
  })
}

export function findDate(params) {
  return request('v1/imageSlice/findDate', {
    method: 'GET',
    params
  })
}

export function downloadImageSlice(data) {
  return request('v1/imageSlice/downloadImageSlice', {
    method: 'POST',
    data
  })
}
export function listByProductId(params) {
  return request(
    'v1/clip/clip/listByProductId',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 5
    }
  )
}
