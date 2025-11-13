import request from '@/utils/request'

//商品品牌
export function brandInfo(data) {
  return request('v1/product/detail/brand', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//品牌商品列表
export function prodListWithPage(data) {
  return request('v1/brand/prodListWithPage', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//品牌类目
export function getCategory(data) {
  return request('v1/brand/category', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//品牌详情
export function getBrandInfo(data) {
  return request('v1/brand/info', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//首页品牌列表
export function getHomeBrands(data) {
  return request('v1/home/brands', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
//优选品牌列表
export function getBrandList(data) {
  return request('v1/brand/brandList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
