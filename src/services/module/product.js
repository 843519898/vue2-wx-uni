import request from '@/utils/request'
import { getChannelId } from '@/utils/channel'
import { gls, myCache } from '@/utils/storage'

// 评论列表
export function commentsList(data) {
  return request('v1/product/detail/comments', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

//商品介绍
export function productIntro(data) {
  return request(
    'v1/product/detail/intro',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { encrypt: true }
  )
}

//商品规格
export function productSku(data) {
  return request('v1/product/detail/sku', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

//商品品牌
export function brandInfo(data) {
  return request('v1/product/detail/brand', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

//商品url转链
export function getCommonUc(data) {
  if (!data?.channel_id) {
    const channel_id = getChannelId()
    channel_id && (data.channel_id = channel_id)
  }
  return request('v1/common/uc', {
    method: 'POST',
    data
  })
}
//商品url批量转链
export function getBatchCommonUc(data) {
  return request('v1/common/batch_uc', {
    method: 'POST',
    data: {
      ...data,
      user_id: myCache('user_id') ? myCache('user_id') - 0 : gls('info')?.id ?? ''
    }
  })
}
//
export function getCommonNewUc(data) {
  if (!data?.channel_id) {
    const channel_id = getChannelId()
    channel_id && (data.channel_id = channel_id)
  }
  return request('v1/common/newuc', {
    method: 'POST',
    data
  })
}

//good_id转加密商品id
export function changePebag(data) {
  return request('v1/common/pebdgi', {
    method: 'POST',
    data
  })
}

//是否可以免费领样
export function getJudgeSample(data) {
  return request('v1/product/apply/getJudgeSample', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 选品官推荐列表（小程序）
export function getPerferenceGoods(data, requestInstance) {
  return request(
    'v2/preference/product/list',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { requestInstance }
  )
}

// 根据达人返回推荐的分类
export function getRecommendCategory(data) {
  return request('v1/preference/recommend', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 初始化用户的偏好
export async function initPreference(data) {
  return request('v1/preference/init', {
    method: 'POST',
    data
  })
}

// top5推荐
export function getTopFiveProduct(data) {
  return request('v1/preference/topFiveProduct', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// top5推荐
export function getPromotionData(data) {
  return request('v1/product/detail/promotionData', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  粉丝画像
export function fansDataAnalyse(data) {
  return request('v1/home/fansDataAnalyse', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 热门文案
export function getHotComment(data) {
  return request('v1/product/detail/hotComment', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 热门话题
export function getHotTopic(data) {
  return request('v1/product/detail/hotTopic', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  热门视频
export function hotAwemes(data) {
  return request('v1/product/detail/hotAwemes', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  热门视频
export function hotRooms(data) {
  return request('v1/product/detail/hotRooms', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  热门视频
export function recommendNumber(data) {
  return request('v1/preference/product/recommendNumber', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  商品的相似高佣商
export function getSimilarProducts(data) {
  return request('v1/product/similarProducts', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//  获取秒杀品
export function getSeckillProducts(data) {
  return request('v1/product/welf/getSeckillProducts', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
// 秒杀商品复制链接接口
export async function getSeckillProductUC(data) {
  return request('v1/common/seckillProductUC', {
    method: 'POST',
    data
  })
}
// 被点击商品PV值加一
export function seckillProductPVCountPlus(data) {
  return request('v1/product/welf/seckillProductPVCountPlus', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 佣金变动&掉链通知详情
export function monitorDetail(data) {
  return request('v1/product/monitor/detail', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
   更新商品信息
 */
export function getGoodBaseInfoByKafka(params) {
  return request('v1/home/getGoodBaseInfoByKafka', {
    method: 'POST',
    data: {
      ...params
    }
  })
}
