import request from '@/utils/request'

// 小红书号列表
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

// 获取小红书授权二维码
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

// 获取小红书授权轮询check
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
  小红书选品库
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

// 小红书加入选品
export function addProductToSelection(data) {
  return request('api/gms/product/shelves/selection', { method: 'POST', data }, { serviceType: 6 })
}

// 小红书买手分类
export function authorCategory(data) {
  return request('api/gms/author/category', { method: 'GET', params: { ...data } }, { serviceType: 6 })
}

// 小红书买手榜单
export function authorRank(data) {
  return request('api/gms/author/rank', { method: 'GET', params: { ...data } }, { serviceType: 6 })
}

// 小红书AI文案生成
export function generateContent(data) {
  return request('api/ai/content', { method: 'POST', data }, { serviceType: 6 })
}

/*
  小程序首页重要活动
 */
export function getMainMiniActivity() {
  return request(
    'api/home/main-mini-ad-zones',
    {
      method: 'GET'
    },
    {
      serviceType: 6
    }
  )
}

// 商品受众分析
export function getProductAudienceAnalysis(params) {
  return request('api/gms/product/audience', { method: 'GET', params }, { serviceType: 6 })
}

// 商品关联热门笔记
export function getProductHotNotes(params) {
  return request('api/gms/product/hotNotes', { method: 'GET', params }, { serviceType: 6 })
}

// 笔记详情
export function getNoteDetail(params) {
  return request('api/gms/note/detail', { method: 'GET', params }, { serviceType: 6 })
}

// 笔记评论热词
export function getNoteComments(params) {
  return request('api/gms/note/commentHotWords', { method: 'GET', params }, { serviceType: 6 })
}

// 笔记热词
export function getNoteHotWords(params) {
  return request('api/gms/note/hotWords', { method: 'GET', params }, { serviceType: 6 })
}

// 笔记关联商品
export function getNoteConcatProducts(params) {
  return request('api/gms/note/relatedProducts', { method: 'GET', params }, { serviceType: 6 })
}

// 笔记话题列表
export function getNoteTopics(params) {
  return request('api/gms/note/topics', { method: 'GET', params }, { serviceType: 6 })
}
