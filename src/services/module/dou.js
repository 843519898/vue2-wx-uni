import request from '@/utils/request'
import { TASK_REPORT_ACTION_SHOUQUAN } from '@/utils/const/lottery-activity'
import { showToast } from '@/utils/tools'
import { gls, rls } from '@/utils/storage'

export function authList(data, commonCheck = true) {
  return request(
    'v1/authormine/auth/listV2',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0,
      commonCheck
    }
  )
}

export function authDelete(data) {
  return request(
    'v1/auth/delete',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0,
      commonCheck: true
    }
  )
}

// 获取抖音授权二维码
export function openConnect(data) {
  return request(
    'v1/dy/open/connect',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0,
      commonCheck: true
    }
  )
}

// 获取抖音授权轮询check
export function douOpenCheck(
  data,
  cb = () => {
    showToast('任务完成')
  }
) {
  let reqUrl = 'v1/dy/open/check'
  // TODO
  const lotteryTaskStatus = gls('taskStatus')
  if (+lotteryTaskStatus === TASK_REPORT_ACTION_SHOUQUAN) {
    reqUrl = 'v1/lottery/dy/open/check'
  }
  const result = request(
    reqUrl,
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0,
      commonCheck: true
    }
  )
  result.then((e) => {
    if (+lotteryTaskStatus === TASK_REPORT_ACTION_SHOUQUAN && e.data.data === 'true') {
      cb()
      rls('taskStatus')
    }
  })
  return result
}

export function checkJxGrowPlanActivity() {
  return request(
    'v1/activity/checkJxGrowPlanActivity',
    {
      method: 'GET'
    },
    {
      serviceType: 0,
      commonCheck: true
    }
  )
}

// 用户账号下授权达人信息
export function getUserAuthor() {
  return request('v1/user/author', {
    method: 'GET'
  })
}

// 查询达人
export function getSearchAuthor(data) {
  return request('v1/author/search', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 删除临时授权的达人
export function temporaryDelete(data) {
  return request('v1/user/author/temporaryDelete', {
    method: 'POST',
    data
  })
}

// 保存临时授权的达人
export function temporarySave(data) {
  return request('v1/user/author/temporarySave', {
    method: 'POST',
    data
  })
}

// 达人绑定合作机构导师
export function bindTutor(data) {
  return request('v1/jx/auth/bindTutor', {
    method: 'POST',
    data
  })
}

// 获取抖音号管理运营人列表
export function getDyOperatorList(data) {
  return request('v3/matrix/number/member/dropdownBox', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取抖音号管理标签列表
export function getDyTagList(data) {
  return request('v3/matrix/number/tag/dropdownBox', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 抖音号管理列表
export function getNewDouyinList(data) {
  return request('v3/matrix/number/tiktok/list', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 删除抖音号
export function deleteDouyinItem(data) {
  return request('v3/matrix/number/tiktok/delete', {
    method: 'POST',
    data
  })
}

// 编辑抖音号信息
export function updateDouyinItem(data) {
  return request('v3/matrix/number/tiktok/update', {
    method: 'POST',
    data
  })
}

// 获取抖音号团队信息
export function getDouyinTeamInfo(data) {
  return request('v3/matrix/number/team/info', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取抖音号详情
export function getDouyinDetail(data) {
  return request('v3/matrix/number/tiktok/detail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 更新抖音账号信息
export function updateDouyinBaseInfo(data) {
  return request('v3/matrix/number/tiktok/updateBaseInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
