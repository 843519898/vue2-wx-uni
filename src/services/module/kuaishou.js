import request from '@/utils/request'
import { TASK_REPORT_ACTION_SHOUQUAN } from '@/utils/const/lottery-activity'
import { showToast } from '@/utils/tools'
import { gls, rls } from '@/utils/storage'

// 快手号列表
export function authList(data, commonCheck = true) {
  return request(
    'api/ams/auth/list',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

export function authDelete(data) {
  return request(
    `api/ams/auth/${data.author_id}`,
    {
      method: 'DELETE',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 获取快手授权二维码
export function openConnect(data) {
  return request(
    'api/ams/auth',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

// 获取快手授权轮询check
export function douOpenCheck(data) {
  return request(
    'api/ams/auth',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: true,
      serviceType: 6
    }
  )
}

/*
  获取商品详情页面
 */
export function getDetailInfo(data) {
  return request(
    'api/gms/product/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6
    }
  )
}

/*
  获取商品概览
 */
export function getProductOverview(data) {
  return request(
    'api/gms/product/overview',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6
    }
  )
}

/*
  获取商品卖点
 */
export function getProductSellingPoint(data) {
  return request(
    'api/gms/product/sellingPoint',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6
    }
  )
}

/*
  添加货架
 */
export function addShelves(data) {
  return request(
    'api/gms/product/shelves/add',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 6
    }
  )
}

/*
  复制链接
 */
export function copyLink(data) {
  return request(
    'api/gms/product/shelves/copyLink',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 6
    }
  )
}

/*
  获取店铺详情
 */
export function getShopDetail(data) {
  return request(
    'api/gms/shop/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6
    }
  )
}

/*
  商品介绍
 */
export function productIntro(data) {
  return request(
    'api/gms/product/desc',
    {
      method: 'GET',
      params: { ...data }
    },
    {
      serviceType: 6
    }
  )
}

// 获取商品相似高佣推荐
export function getSimilarHighCommission(data) {
  return request(
    'api/gms/product/similarHighCommission',
    {
      method: 'GET',
      params: { ...data }
    },
    {
      serviceType: 6
    }
  )
}

// 获取店铺热卖
export function getShopBestSellers(data) {
  return request(
    'api/gms/shop/bestSellers',
    {
      method: 'GET',
      params: { ...data }
    },
    {
      serviceType: 6
    }
  )
}

/*
  快手选品库
*/
export function getGoodsPage(data) {
  return request(
    'api/gms/product/getGoodsPage',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6
    }
  )
}

// 商品排行榜
export function getProductRanking(data) {
  return request(
    'api/gms/product/rank',
    {
      method: 'GET',
      params: { ...data }
    },
    {
      serviceType: 6
    }
  )
}

// 商品sku
export function getProductSku(data) {
  return request(
    'api/gms/product/sku',
    {
      method: 'GET',
      params: { ...data }
    },
    {
      serviceType: 6
    }
  )
}

// 商品标签
export function getProductTag(data) {
  return request('api/gms/product/selectList', { method: 'GET', params: { ...data } }, { serviceType: 6 })
}

// 商品分类
export function getProductCategory(data) {
  return request('api/gms/product/categories', { method: 'GET', params: { ...data } }, { serviceType: 6 })
}

// 获取轮播链接
export function getBannerLink() {
  return request('api/gms/public/frontStatic', { method: 'GET' }, { serviceType: 6 })
}

// 绑定用户cid 已登录
export function bindKsCid(data) {
  return request('api/cid/bind', { method: 'POST', data }, { serviceType: 6 })
}
