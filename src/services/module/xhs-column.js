import request from '@/utils/request'

/*
  品牌商品列表es
 */
export function goodsPageByBanner(data) {
  return request(
    'api/home/goods-page-by-banner',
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
  获取类别详情
 */
export function getBannerInfo(data) {
  return request(
    'api/home/main-mini-ad-zones/detail',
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
