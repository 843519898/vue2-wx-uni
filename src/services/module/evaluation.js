import request from '@/utils/request'

// 获取用户估值过的报告列表
export function getEvaluationLog(data, commonCheck = true) {
  return request(
    'v1/user/author/evaluationLog',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 对用户账号估值
export function getEvaluation(data) {
  return request('v1/user/author/evaluate', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 删除用户账号估值报告
export function deleteEvaluationLog(data) {
  return request('v1/user/author/deleteEvaluationLog', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取报告详情
export function getEvaluationDetail(data) {
  return request('v1/user/author/evaluationDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取可提升或累计优化的金额
export function estommission(data) {
  return request('v1/pallet/estommission', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 解锁报告
export function unlockReport(data) {
  return request('v1/user/author/unlockReport', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 或者二维码
export function getEvaluationQrCode(data) {
  return request('v1/user/author/evaluationQrCode', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
