import request from '@/utils/request'

// 素材库商品详情banner
export function getVideoDetail(data) {
  return request('v1/video/detail/banner', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 素材库商品详情评论
export function getVideoDetailBanner(data) {
  return request('v1/video/detail/comments', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 素材库商品详情台词
export function getVideoOcrtext(data, commonCheck = true) {
  return request(
    'v1/video/detail/userVideoText',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 收藏素材列表
export function getVideoFavList(data) {
  return request('v1/video/fav/list', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 收藏素材
export function addVideoFav(data) {
  return request('v1/video/fav/add', {
    method: 'POST',
    data
  })
}

// 素材对应的商品概览
export function getAwemeProductInfo(data) {
  return request('v1/video/detail/awemeProductInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 素材对应的相似商品概览
export function getAwemeSimilarProductsInfo(data) {
  return request('v1/video/detail/awemeSimilarProductsInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 取消收藏
export function deleteVideoFav(data) {
  return request('v1/video/fav/delete', {
    method: 'POST',
    data
  })
}

// 解锁视频
export function unlockVideoText(data) {
  return request('v1/video/detail/unlockVideoText', {
    method: 'POST',
    data
  })
}

// 短视频台词（轮询）
export function getVideoText(data) {
  return request('v1/video/detail/videoText', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 简易视频信息
export function getSimpleVideoDetail(data) {
  return request('v1/video/detail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 筛选出文案中的敏感词
export function getCopywritingInspection(data) {
  return request('v1/video/copywriting/inspection', {
    method: 'POST',
    data
  })
}

// 获取提取文案的历史记录
export function getToolHistoryList(data, commonCheck = true) {
  return request(
    'v1/video/tool/historyList',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 采集视频文案申请
export function toolUnlockVideoText(data) {
  return request('v1/video/tool/unlockVideoText', {
    method: 'POST',
    data
  })
}

// 采集视频文案获取
export function toolVideoText(data) {
  return request('v1/video/tool/videoText', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 删除掉一条提取文案的历史记录
export function toolHistoryDelete(data) {
  return request('v1/video/tool/historyDelete', {
    method: 'POST',
    data
  })
}

// 查询提取历史详情
export function toolVideoTextDetail(data) {
  return request('v1/video/tool/videoTextDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 更改采集到的文案
export function toolEditVideoText(data) {
  return request('v1/video/tool/editVideoText', {
    method: 'POST',
    data
  })
}

// 停止提取文案
export function toolStopVideoText(data) {
  return request('v1/video/tool/stopVideoText', {
    method: 'POST',
    data
  })
}

// 文案生成(达人工具)
export function chatForGenerate(data) {
  return request('v1/video/tool/chatForGenerateTools', {
    method: 'POST',
    data
  })
}

// 轮询获取文案内容(达人工具)
export function getGenerate(data) {
  return request('v1/video/tool/getGenerateTools', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 视频脚本(达人工具)
export function chatForVideoScript(data) {
  return request('v1/video/tool/chatForVideoScriptTools', {
    method: 'POST',
    data
  })
}

// 轮询获取视频脚本内容(达人工具)
export function getVideoScript(data) {
  return request('v1/video/tool/getVideoScriptTools', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 终止生成文案(达人工具)
export function stopGenerate(data) {
  return request('v1/video/tool/stopGenerateTools', {
    method: 'POST',
    data
  })
}

// 终止生成脚本(达人工具)
export function stopVideoScript(data) {
  return request('v1/video/tool/stopVideoScriptTools', {
    method: 'POST',
    data
  })
}

// 生成文案投票
export function votesByGenerate(data) {
  return request('v1/video/tool/votesByGenerate', {
    method: 'POST',
    data
  })
}

// 获取今日所使用次数
export function checkGenerateUsage(data, commonCheck = true) {
  return request(
    'v1/video/tool/checkGenerateUsage',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 生成文案历史记录
export function findAllGenerate(data, commonCheck = true) {
  return request(
    'v1/video/tool/findAllGenerate',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 修改文案
export function updateGenerateText(data, commonCheck = true) {
  return request(
    'v1/video/tool/updateGenerateText',
    {
      method: 'POST',
      data
    },
    commonCheck
  )
}

// 脚本详情
export function generateDetail(data) {
  return request('v1/video/tool/generateDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取最近使用的工具列表
export function getRecentToolName(data, commonCheck = false) {
  return request(
    'v1/user/getRecentToolName',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck
    }
  )
}

// 上传使用的工具名称
export function saveRecentToolName(data) {
  return request(
    'v1/user/saveRecentToolName',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: false
    }
  )
}

// 今日去水印次数是否超过
export function getNoWatermarkLimit(data) {
  return request('v1/video/tool/noWatermarkLimit', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 今日提取文案次数是否超过
export function getUnlockVideoLimit(data) {
  return request('v1/video/tool/unlockVideoLimit', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取视频文案
export function getVideoTextDetail(data) {
  return request('v1/video/tool/videoTextDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 小程序-素材查询是否已经提取文案
export function getVideoShortTextAndType(data) {
  return request('v1/video/tool/videoShortTextAndType', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
