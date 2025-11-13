import request from '@/utils/request'

/*
  风控检测
 */
export function applyCheck(data) {
  return request('v1/product/apply/applyCheck', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  提交领样申请
 */
export function submitApply(data) {
  return request('v1/product/apply/submitApply', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
  达人列表
 */
export function getTalentList(data) {
  return request('v1/product/apply/getTalentList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取用户收货地址
 */
export function getUserAddress(data) {
  return request('v1/product/apply/getUserAddress', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  添加用户收货地址
 */
export function addUserAddress(data) {
  return request('v1/product/apply/addUserAddress', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
  修改用户收货地址
 */
export function editUserAddress(data) {
  return request('v1/product/apply/editUserAddress', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
  删除用户收货地址
 */
export function delUserAddress(data) {
  return request('v1/product/apply/delUserAddress', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取“我的样品”列表
 */
export function getSampleList(data) {
  return request('v1/product/apply/getSampleList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取“我的样品”快递信息
 */
export function getDeliveryInfo(data) {
  return request('v1/product/apply/getDeliveryInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取“我的样品的个数信息
 */
export function getSampleListCount(data) {
  return request('v1/product/apply/getSampleListCount', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取单个领样申请详情
*/
export function getSampleInfo(data) {
  return request('v1/product/apply/getApplyDetail', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  获取成本购样列表
*/
export function getApplyList(data) {
  return request('v1/product/paidApply/applyList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取成本购样列表
*/
export function submitPaidApply(data) {
  return request('v1/product/paidApply/submitApply', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
  成本购样页面支付订单
*/

export function payCode(data) {
  return request('v1/product/paidApply/payCode', {
    method: 'POST',
    data: {
      ...data
    }
  })
}
/*
  确认收货
*/
export function applyConfirm(data) {
  return request('v1/product/paidApply/applyConfirm', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
  退款详情
*/

export function applyRefundInfo(data) {
  return request('v1/product/paidApply/applyRefundInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  填写寄回商品物流信息
*/

export function applyRefundLogistics(data) {
  return request('v1/product/paidApply/applyRefundLogistics', {
    method: 'POST',
    data: {
      ...data
    }
  })
}
/*
  轮询支付状态
*/
export function payPolling(data) {
  return request('v1/product/paidApply/payPolling', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

/*
  获取省市区
*/
export function getRegion(data) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: 'https://cdn-static.chanmama.com/res/static/simple.json',
      method: 'GET',
      success: (res) => {
        resolve(res.data.data)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}
/*
  获取区域下的街道
*/
export function getStreet(data) {
  return request('v1/user/street', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  获取小蝉同学二维码
*/
export function getOfficerAddress(data) {
  return request('v1/preference/officerAddress', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  成本购样订单列表（新）
*/
export function getCbList(data) {
  return request('v1/product/paidApply/cbList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  成本购样各状态订单数
*/
export function getCbListCount(data) {
  return request('v1/product/paidApply/getCbListCount', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
