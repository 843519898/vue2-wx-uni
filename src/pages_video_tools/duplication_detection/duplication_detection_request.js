import request from '@/utils/request'

export function productDetial(data, requestInstance) {
  return request(
    'v1/repeatCheck/productDetial',
    {
      method: 'POST',
      data
    },
    { requestInstance }
  )
}
// 创建去重检测任务
export function createTask(data) {
  return request('v1/repeatCheck/createTask', {
    method: 'POST',
    data
  })
}

// 查询视频校验结果
export function getCheckResult(params) {
  return request('v1/repeatCheck/getCheckResult', {
    method: 'GET',
    params
  })
}

// 查询去重检测任务结果
export function getTaskInfo(params) {
  return request('v1/repeatCheck/getTaskInfo', {
    method: 'GET',
    params
  })
}
