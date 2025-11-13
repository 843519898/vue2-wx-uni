import request from '@/utils/request'

// 素材包视频列表
export function getVideoList(params) {
  return request(
    'v1/auth/material/video/list',
    {
      method: 'GET',
      params
    },
    { serviceType: 4 }
  )
}
// 获取 AI 成片视频列表
export function getAiVideoList(params) {
  return request(
    'v1/auth/material/ai_video/list',
    {
      method: 'GET',
      params
    },
    { serviceType: 4 }
  )
}
