import request from '@/utils/request'
import { TASK_REPORT_ACTION_ADD_WINDOW } from '@/utils/const/lottery-activity'
import { showToast } from '@/utils/tools'
import { rls } from '@/utils/storage'

export function storeAdd(data) {
  return request('v1/store/addone', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 多选抖音号添加橱窗
export function addMoreStoreWithMoreAuthor(
  data,
  cb = () => {
    showToast('任务完成')
  }
) {
  let reqUrl = 'v1/store/addMoreStoreWithMoreAuthor'
  const lotteryTaskStatus = uni.getStorageSync('taskStatus')
  if (+lotteryTaskStatus === TASK_REPORT_ACTION_ADD_WINDOW) {
    reqUrl = 'v1/lottery/store/addMoreStoreWithMoreAuthor'
  }
  const res = request(reqUrl, {
    method: 'POST',
    data: {
      ...data
    }
  })
  res.then((e) => {
    if (+lotteryTaskStatus === TASK_REPORT_ACTION_ADD_WINDOW) {
      let f = false
      if (!e.data.data.add_fail) {
        return
      }
      Object.values(e.data.data.add_fail).map((item) => {
        console.log('item', item)
        if (item === null) {
          f = true
        }
      })
      if (f) {
        cb()
        rls('taskStatus')
      }
    }
  })
  return res
}
// 多选抖音号添加橱窗 v2 版
export function addMoreStoreWithMoreAuthorV2(
  data,
  cb = () => {
    showToast('任务完成')
  }
) {
  let reqUrl = 'v1/store/addMoreStoreWithMoreAuthorV2'
  const lotteryTaskStatus = uni.getStorageSync('taskStatus')
  if (+lotteryTaskStatus === TASK_REPORT_ACTION_ADD_WINDOW) {
    reqUrl = 'v1/lottery/store/addMoreStoreWithMoreAuthor'
  }
  const res = request(reqUrl, {
    method: 'POST',
    data: {
      ...data
    }
  })
  res.then((e) => {
    if (+lotteryTaskStatus === TASK_REPORT_ACTION_ADD_WINDOW) {
      let failList = e.data.data.add_fail_v2
      let result = failList.filter((item) => item.fail_author_list.length > 0) // 过滤成功的，如果有过滤完还有长度，证明有失败的
      if (result.length == 0) {
        cb()
        rls('taskStatus')
      }
    }
  })
  return res
}

export function addmore(data) {
  return request('v1/store/addmore', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function addList(data) {
  return request('v1/store/addList', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function storeAsgh(data) {
  return request('v1/store/asgh', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function recStoreGoods(data) {
  return request('v1/store/author/recStoreGoods', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function addRecStoreGoods(data) {
  return request('v1/store/author/addRecStoreGoods', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function getStoreList(data) {
  return request('v1/store/list', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function stickTop(data) {
  return request('v1/store/top', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function delStore(data) {
  return request('v1/store/delete', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function setAutoChange(data) {
  return request('v1/store/setAutoChange', {
    method: 'POST',
    data: {
      ...data
    }
  })
}
// 添加橱窗（只用于秒杀品）
export function addKillMoreStoreWithMoreAuthor(data) {
  return request('v1/welf/store/addMoreStoreWithMoreAuthor', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 橱窗商品列表【支持全部抖音号】（小程序新版）
export function getStoreMergeList(data) {
  return request('v1/store/mergeList', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 检测橱窗可替换高佣
export function getTotalIncCommission(data, commonCheck = true) {
  return request(
    'v1/pallet/totalIncCommission',
    {
      method: 'POST',
      data: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 删除橱窗商品
export function delStoreGoods(data) {
  return request('v1/store/delete', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 置顶橱窗商品
export function onStoreTop(data) {
  return request('v1/store/top', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 多达人同时添加多个橱窗商品v2
export function addStoreChangeAuthorV3(data) {
  return request('v1/store/addMoreStoreWithMoreAuthorV3', {
    method: 'POST',
    data: {
      ...data
    }
  })
}
// 全选一键换高佣
export function setOneClickImprovement(data) {
  return request('v1/pallet/oneClickImprovement', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 橱窗商品列表-升佣记录
export function getStoreChangeList(data) {
  return request('v1/store/changeList', {
    method: 'POST',
    data
  })
}

// 橱窗商品列表-升佣记录-抖音号列表
export function getStoreAuthorList(params) {
  return request('v1/store/changeList/authorList', {
    method: 'GET',
    params
  })
}

// 查询异步换高佣结果
export function getAsyncRes(params) {
  return request('v1/store/getAsyncRes', {
    method: 'GET',
    params
  })
}

// 同步橱窗给另一个抖音号
export function syncStoreList(data) {
  return request('v1/store/syncStoreList', {
    method: 'POST',
    data
  })
}
