import request from '@/utils/request'

/*
  收藏商品
 */
export function addFav(data) {
  return request('v1/product/fav/addFav', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  删除收藏商品
 */
export function delFav(data) {
  return request('v1/product/fav/delFav', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  收藏商品列表
 */
export function favList(data) {
  return request('v1/product/fav/favList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  新收藏商品列表
 */
export function favProductList(data) {
  return request('v1/product/fav/favProductList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  添加收藏(批量)
 */
export function addFavBatch(data) {
  return request('v1/product/fav/addFavBatch', {
    method: 'POST',
    data
  })
}
