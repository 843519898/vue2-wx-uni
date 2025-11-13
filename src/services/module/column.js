import request from '@/utils/request'

/*
  获取商品列表接口
 */
export function columnGoods() {
  return request('v1/banner/prodList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取商品详情页面
 */
export function getDetailInfo(data) {
  return request('v1/product/detail/getDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取商品店铺详情信息
 */
export function getShopDetail(data) {
  return request('v1/product/detail/shopDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取商品小详情
 */
export function goodHoverDetail(data) {
  return request('v1/product/detail/goodHoverDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  栏目获取商品列表数据
 */
export function prodList(data) {
  return request('v1/banner/prodList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  栏目获取全部商品:废弃，改用getGoodsPage
 */
// export function getAllProdList (data) {
//   return request('v1/home/allProdList', {
//     method: 'GET',
//     params: {
//       ...data
//     }
//   })
// }

/*
  选品库使用es
*/
export function getGoodsPage(data) {
  return request(
    'v1/home/getGoodsPage',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      encrypt: true
    }
  )
}

/*
  获取商品添加橱窗达人列表
 */
export function getAuthorList(data) {
  return request('v1/common/addStoreAuthorList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取类目
 */
export function getQcl(data) {
  // return request('v1/common/category/qcl', {
  //   method: 'GET',
  //   params: {
  //     ...data
  //   }
  // })
  return request('v1/common/category/qcl3', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取二级类目
 */
export async function getSubQcl(data) {
  return request('v1/common/category/qcl4', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取推荐词
 */
export async function getRecommendWord() {
  return request('v1/common/category/qcl5', {
    method: 'GET'
  })
}
/*
  获取二级类目-带全部
 */
export async function getSubQcl6() {
  return request('v1/common/category/qcl6', {
    method: 'GET'
  })
}
/*
  获取二级类目-全部时sub为空
 */
export async function getSubQcl7(data) {
  return request('v1/common/category/qcl7', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取爆品榜单
 */
export function getGsr(data) {
  return request('v1/product/rank/gsr', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取类别详情
 */
export function getBannerInfo(data) {
  return request('v1/banner/info', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  栏目列表
 */
export function getBannerList(data) {
  return request('v1/banner/bannerList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  或者活动栏目列表
 */
export function activityBannerList(data) {
  return request('v1/banner/activityBannerList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  热门专题es
 */
export function bannerPage(data) {
  return request('v1/banner/bannerPage', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  品牌商品列表es
 */
export function goodsPageByBanner(data) {
  return request('v1/banner/goodsPageByBanner', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取福利商品(小程序版本)
 */
export function getWelfareGoodsForMinip(data) {
  return request('v1/product/welf/getWelfareGoodsForMinip', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  商品榜单
 */
export function getProductRank(data, requestInstance) {
  return request(
    'v1/product/rank',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { requestInstance, encrypt: true }
  )
}
/*
  小程序搜索页面Banner
*/
export function getAppletSearchBanners(data) {
  return request('/v1/home/appletSearchBanners', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
 PC/小程序搜索推荐词列表
 */
export function getKeywordList(params) {
  return request('v1/home/keywordList', {
    method: 'GET',
    params
  })
}

/*
 PC/小程序占位词列表
 */
export function getPlaceholderList(params) {
  return request('v1/home/placeholderList', {
    method: 'GET',
    params
  })
}

/*
   获取近1小时的出单达人、出单商品、出单数、出单GMV
 */
export function getRecentStats(params) {
  return request('v1/home/recentStats', {
    method: 'GET',
    params
  })
}

/*
   带货方向列表
 */
export function getHomeCategoryList(params) {
  return request('v2/preference/category/list', {
    method: 'GET',
    params
  })
}

/*
   商品类目分类（五级）
 */
export function getFiveCategoryList(params) {
  return request('v1/common/category/list', {
    method: 'GET',
    params
  })
}

/*
   商品类目分类（五级）-搜索
 */
export function searchFuzzyCategory(params) {
  return request('v1/common/category/fuzzyCategory', {
    method: 'GET',
    params
  })
}

/*
   秒杀商品详情
 */
export function getSeckillProductDetail(params) {
  return request('v1/product/welf/getSeckillProductDetail', {
    method: 'GET',
    params
  })
}

/*
   热门专题接口
 */
export function getHotBannerList(params) {
  return request('v1/home/hotBanner', {
    method: 'GET',
    params
  })
}

/*
   小程序快捷筛选数据
 */
export function getSelectGoodsList(params) {
  return request('v1/home/selectList', {
    method: 'GET',
    params
  })
}

/*
   投流信息接口
 */
export function getFlowRewardInfo(params) {
  return request('v1/product/detail/flowRewardInfo', {
    method: 'GET',
    params
  })
}

/*
   热门专题
 */
export function getHotBannerKV(params) {
  return request('v1/home/hotBannerKV', {
    method: 'GET',
    params
  })
}

/*
 关键词获取推荐品牌或店铺
 */
export function getRecommendedBsList(params) {
  return request('v1/home/recommended/bs', {
    method: 'GET',
    params
  })
}
