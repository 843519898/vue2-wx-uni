import { getAppInlineH5Url } from '@/utils/tools'

const accountObj = {
  btn_text: '查看如何开通收款账户',
  skip: `/pagesA/common/webview?url=${getAppInlineH5Url()}/wx/add-window-help/open-account`
}
const similarObj = {
  btn_text: '查看相似高佣商品',
  skip: `/pagesA/goods/similar`,
  productIdFlag: true
}
const fapiaoObj = {
  btn_text: '查看《设置支持开具佣金发票》',
  skip: `/pagesA/common/webview?url=${getAppInlineH5Url()}/wx/add-window-help/commission-invoicing-process`
}
const addUserObj = {
  btn_text: '立即授权',
  open: 'addUser'
}
export const noServiceArr = [5111111, 51111110, 51111109, 51111108, 51111107, 51111106, 51111103, 5111115]
export const errCodeMap = new Map([
  [51111110, similarObj],
  [51111109, similarObj],
  [51111108, similarObj],
  [51111107, similarObj],
  [51111106, similarObj],
  [51111103, similarObj],
  [51111102, fapiaoObj],
  [51111104, accountObj],
  [5111119, accountObj],
  [5111118, accountObj],
  [5111117, accountObj],
  [5111116, accountObj],
  [5111115, addUserObj],
  [
    5111111,
    {
      btn_text: '去优化商品',
      skip: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true'
    }
  ],
  [
    5111112,
    {
      btn_text: '查看开通权限流程',
      skip: `/pagesA/common/webview?url=${getAppInlineH5Url()}/wx/add-window-help/get-right`
    }
  ],
  [
    5111113,
    {
      btn_text: '查看缴纳保证金流程',
      skip: `/pagesA/common/webview?url=${getAppInlineH5Url()}/wx/add-window-help/deposit`
    }
  ]
])

export const DIALOG_TYPE_SHOWCASE = 1
export const DIALOG_TYPE_COPY_LINK = 2
