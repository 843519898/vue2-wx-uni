import request from '@/utils/request'

// 商品转链
export function doukeSharelink(data, commonCheck) {
  return request(
    `v1/douke/sharelink/product`,
    {
      method: 'POST',
      data
    },
    { commonCheck }
  )
}

// 钱包页面
export function doukePersonalWallet(data) {
  return request(`v1/douke/personal/wallet`, {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 订单明细
export function doukePersonalOrder(data) {
  return request(`v1/douke/personal/order`, {
    method: 'POST',
    data
  })
}

// 提现明细
export function doukePersonalWithdrawDetails(data) {
  return request(`v1/douke/personal/withdraw_details`, {
    method: 'POST',
    data
  })
}

// 收益流水列表
export function doukePersonalBalance(data) {
  return request(`v1/douke/personal/balance`, {
    method: 'POST',
    data
  })
}

// 发送短信
export function doukePersonalSend(data) {
  return request(`v1/douke/personal/send_sms`, {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 确认提现
export function doukePersonalWithdrawal(data) {
  return request(`v1/douke/personal/withdrawal`, {
    method: 'POST',
    data
  })
}

// 获取用户提现信息
export function getPayAccountInfo() {
  return request(`v1/douke/personal/payAccount`, {
    method: 'GET'
  })
}

// 保存支付账号
export function savePayAccountInfo(data) {
  return request(`v1/douke/personal/payAccount/save`, {
    method: 'POST',
    data
  })
}

// 提现前的短信校验
export function codeValidate(params) {
  return request(`v1/douke/personal/codeValidate`, {
    method: 'GET',
    params
  })
}

// 获取商品分享佣金信息
export function productCommissionInfo(data, commonCheck = true) {
  return request(
    'v1/product/detail/commissionInfo',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck }
  )
}

// 预估到账时间
export function getEstimatedTime(data) {
  return request('v1/douke/personal/estimated_time', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 预估佣金-订单数-到账佣金
export function doukePersonalCommission(data) {
  return request('v1/douke/personal/commission', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 推广位列表
export function doukePromotionList(params) {
  return request('v1/douke/promotion/list', {
    method: 'GET',
    params
  })
}

// 授权列表
export function doukeEmpowerList(params) {
  return request('v1/douke/empower/list', {
    method: 'GET',
    params
  })
}

// 获取授权链接
export function doukeAuthorQr(params) {
  return request('v1/douke/authorQr', {
    method: 'GET',
    params
  })
}

// 检查抖客授权
export function doukeAuthorCheck(params) {
  return request('v1/douke/authCheck', {
    method: 'GET',
    params
  })
}

// 编辑授权信息
export function doukeEmpowerEdit(data) {
  return request('v1/douke/empower/edit', {
    method: 'POST',
    data
  })
}

// 设置默认账号
export function doukeEmpowerDefault(params) {
  return request('v1/douke/empower/default', {
    method: 'GET',
    params
  })
}

// 新增推广位
export function doukePromotionAdd(data) {
  return request('v1/douke/promotion/add', {
    method: 'POST',
    data
  })
}
// 编辑推广位
export function doukePromotionEdit(data) {
  return request('v1/douke/promotion/edit', {
    method: 'POST',
    data
  })
}
// 删除推广位
export function doukePromotionDelete(params) {
  return request('v1/douke/promotion/delete', {
    method: 'GET',
    params
  })
}
// 转链默认下拉框
export function doukePromotionDefault(params, commonCheck) {
  return request(
    'v1/douke/promotion/default',
    {
      method: 'GET',
      params
    },
    { commonCheck }
  )
}
// 转链默认下拉框
export function doukePromotionSelect(params) {
  return request('v1/douke/promotion/select', {
    method: 'GET',
    params
  })
}

// 新订单统计数据
export function doukePersonalOrderStatistics(data) {
  return request('v1/douke/personal/order/statistics', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 新订单明细列表
export function doukePersonalOrderList(data) {
  return request('v1/douke/personal/order/list', {
    method: 'POST',
    data
  })
}

// 钱包总数据
export function getWalletTotalData(params) {
  return request('v1/wallet/total/data', {
    method: 'GET',
    params
  })
}

// 钱包列表
export function getWalletList(params) {
  return request('v1/wallet/list', {
    method: 'GET',
    params
  })
}

// 指定钱包数据 -- 穿山甲
export function getWalletInfo(params) {
  return request('v1/wallet/info', {
    method: 'GET',
    params
  })
}

// 订单列表 -- 穿山甲
export function getWalletOrderList(params) {
  return request('v1/wallet/order/list', {
    method: 'GET',
    params
  })
}

// 钱包流水 -- 穿山甲
export function getWalletStatements(params) {
  return request('v1/wallet/statements', {
    method: 'GET',
    params
  })
}

// 钱包提现记录 -- 穿山甲
export function getWalletWithdrawalRecord(params) {
  return request('v1/wallet/withdrawal/record', {
    method: 'GET',
    params
  })
}

// 订单统计 -- 穿山甲
export function getWalletOrderStatistics(params) {
  return request('v1/wallet/order/statistics', {
    method: 'GET',
    params
  })
}

// 钱包提现 -- 穿山甲
export function walletWithdrawal(data) {
  return request('v1/wallet/withdrawal', {
    method: 'POST',
    data
  })
}
