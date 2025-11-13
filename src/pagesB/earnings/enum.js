import { lastNDay, todayday, yesterday } from '@/utils/date'
import { gls, sls } from '@/utils/storage'
import { formatUnixTime, formatPenny, getNumberShow, formatNumber, formatBigNum } from '@/utils/tools'
import { clone, isNil } from 'ramda'
import dayjs from 'dayjs'
import store from '@/store'
export const dateList = [
  {
    name: '今天',
    value: todayday()
  },
  {
    name: '昨天',
    value: yesterday()
  },
  {
    name: '近7天',
    value: lastNDay(7, true, false)
  },
  {
    name: '近30天',
    value: lastNDay(30, true, false)
  },
  {
    name: '本月',
    value: [dayjs().startOf('month').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')]
  },
  {
    name: '上月',
    value: [
      dayjs().subtract(1, 'month').startOf('month').format('YYYY-MM-DD'),
      dayjs().subtract(1, 'month').endOf('month').format('YYYY-MM-DD')
    ]
  },
  {
    name: '近60天',
    value: lastNDay(60, true, false)
  },
  {
    name: '近90天',
    value: lastNDay(90, true, false)
  },
  {
    name: '全部',
    value: ['0000-00-00', '0000-00-00']
  }
]
export const list4 = [
  {
    name: '订单'
  },
  {
    name: '商品'
  },
  {
    name: '店铺'
  },
  {
    name: '账号'
  },
  {
    name: '员工'
  }
]
export const listType = {
  0: {
    comName: 'OrderList',
    trackName: 'OrderTab'
  },
  1: {
    comName: 'GoodsList',
    trackName: 'GoodsTab'
  },
  2: {
    comName: 'ShopList',
    trackName: 'ShopTab'
  },
  3: {
    comName: 'AccountList',
    trackName: 'AccountTab'
  },
  4: {
    comName: 'StaffList',
    trackName: 'IncomeEmployeeTab'
  }
}
export const commonCardColumnList = [
  {
    title: '付款时间',
    field: 'pay_success_time',
    align: 'left',
    fontWeight: 500,
    show: true,
    formatType: 'detailTimeMet',
    width: 180,
    canNotEdit: true,
    tableRole: ['orderDetailTable']
  },
  {
    title: '商品',
    field: 'productHtml',
    align: 'left',
    isHtml: true,
    fontWeight: 500,
    show: true,
    width: 150,
    canNotEdit: true,
    tableRole: ['product']
  },
  {
    title: '账号',
    field: 'accountHtml',
    align: 'left',
    isHtml: true,
    fontWeight: 500,
    show: true,
    width: 120,
    canNotEdit: true,
    tableRole: ['account']
  },
  {
    title: '店铺',
    field: 'shopHtml',
    align: 'left',
    isHtml: true,
    fontWeight: 500,
    show: true,
    width: 150,
    canNotEdit: true,
    tableRole: ['shop']
  },
  {
    title: '员工',
    field: 'staffHtml',
    align: 'left',
    isHtml: true,
    fontWeight: 500,
    show: true,
    width: 150,
    canNotEdit: true,
    tableRole: ['staff']
  },
  {
    title: '时间',
    field: 'key',
    align: 'left',
    fontWeight: 500,
    show: true,
    width: 100,
    canNotEdit: true,
    formatType: 'timeMet',
    tableRole: ['order']
  },
  {
    title: '总销售额',
    field: 'total_pay_amount',
    chainField: 'total_pay_amount_ratio',
    align: 'left',
    fontWeight: 500,
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '总订单数',
    field: 'order_cnt',
    chainField: 'order_cnt_ratio',
    align: 'left',
    show: true,
    formatType: 'numMet'
  },
  {
    title: '预估佣金',
    field: 'estimated_total_commission',
    chainField: 'estimated_commission_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '客单价',
    field: 'amount_per_customer',
    chainField: 'amount_per_customer_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet',
    tableRole: ['order', 'product'],
    notDetail: true
  },
  {
    title: '实付金额',
    field: 'pay_goods_amount',
    chainField: 'pay_goods_amount_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '有效销售额',
    field: 'efc_total_pay_amount',
    chainField: 'efc_amount_ratio',
    align: 'left',
    width: 120,
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '有效订单',
    field: 'efc_order_cnt',
    chainField: 'efc_order_cnt_ratio',
    align: 'left',
    show: true,
    formatType: 'numMet'
  },
  {
    title: '有效佣金',
    field: 'efc_estimated_total_commission',
    chainField: 'efc_commission_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '净佣金',
    field: 'efc_estimated_commission',
    chainField: 'efc_commission_deduct_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '结算佣金',
    field: 'real_commission',
    chainField: 'real_commission_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '退款销售额',
    field: 'refund_amount',
    chainField: 'refund_amount_ratio',
    align: 'left',
    width: 120,
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '退款订单',
    field: 'refund_order_cnt',
    chainField: 'refund_order_cnt_ratio',
    align: 'left',
    show: true,
    formatType: 'numMet'
  },
  {
    title: '退款佣金',
    field: 'refund_commission',
    chainField: 'refund_commission_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '退款率',
    field: 'refund_ratio',
    chainField: 'refund_ratio_ratio',
    align: 'left',
    show: true,
    formatType: 'percent'
  }
]
export const orderCardColumnList = [
  {
    title: '付款时间',
    field: 'pay_success_time',
    align: 'left',
    fontWeight: 500,
    show: true,
    formatType: 'detailTimeMet',
    width: 80,
    canNotEdit: true
  },
  {
    title: '商品',
    field: 'orderHtml',
    align: 'left',
    isHtml: true,
    fontWeight: 500,
    show: true,
    width: 160,
    canNotEdit: true
  },
  {
    title: '订单状态',
    field: 'orderStatusHtml',
    align: 'left',
    isHtml: true,
    show: true,
    width: 120
  },
  {
    title: '商品价格',
    field: 'product_price',
    chainField: 'product_price_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '付款金额',
    field: 'total_pay_amount',
    chainField: 'pay_amount_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '实付金额',
    field: 'pay_goods_amount',
    chainField: 'pay_goods_amount_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '预估佣金',
    field: 'estimated_total_commission',
    chainField: 'estimated_commission_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '有效佣金',
    field: 'efc_estimated_total_commission',
    chainField: 'efc_commission_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '净佣金',
    field: 'efc_estimated_commission',
    chainField: 'efc_commission_deduct_ratio',
    align: 'left',
    show: true,
    formatType: 'moneyMet'
  },
  {
    title: '佣金率',
    field: 'commission_rate',
    chainField: 'cx_cos_ratio',
    align: 'left',
    show: true,
    width: 120,
    formatType: 'percent'
  },
  {
    title: '公开佣金',
    field: 'cos_ratio',
    chainField: 'cos_ratio',
    align: 'left',
    show: true,
    width: 80,
    formatType: 'percent'
  },
  {
    title: '出单类型',
    field: 'media_type',
    chainField: 'media_type',
    align: 'left',
    show: true,
    width: 80,
    formatType: 'mediaType'
  },
  {
    title: '出单抖音号',
    field: 'authorAccountHtml',
    chainField: 'author_account',
    align: 'left',
    isHtml: true,
    show: true,
    width: 120
  },
  {
    title: '运营人',
    field: 'dyRemarkHtml',
    chainField: 'dyRemarkHtml',
    align: 'left',
    isHtml: true,
    show: true,
    width: 120
  },
  {
    title: '订单ID',
    field: 'order_id',
    chainField: 'order_id',
    align: 'left',
    show: true,
    width: 175
  },
  {
    title: '商品ID',
    field: 'product_id',
    chainField: 'product_id',
    align: 'left',
    show: true,
    width: 175
  }
]
export const formatTypeMet = (type) => {
  const typeMap = {
    numMet: (val) => formatBigNum(val),
    moneyMet: (val) => formatBigNum(formatPenny(val, false), 2),
    percent: (val) => (val ? val / 100 + '%' : '-'),
    timeMet: (val) => dayjs(val).format('MM-DD'),
    detailTimeMet: (val) => dayjs(val ? val * 1000 : '').format('YYYY-MM-DD hh:mm:ss'),
    mediaType: (val) => `${val ? val + '出单' : ''}`,
    hourPeriodMet: (val) => {
      const start = Number(val)
      const end = start < 9 ? `0${start + 1}:00` : `${start + 1}:00`
      return `${val}:00-${end}`
    }
  }
  return typeMap[type]
}
// 获取是否显示实付金额
export const getIsShowRealPay = () => {
  return store.getters['user/info']?.sys_config?.real_pay_switch?.status === 2
}
export const getColumnListWithName = (listName, all = false, columnList = []) => {
  let isShowRealPay = getIsShowRealPay()
  let list = columnList.length > 0 ? columnList : commonCardColumnList
  list = list.filter((item) => {
    if (item.tableRole) {
      return item.tableRole.includes(listName)
    }
    if (item.field === 'pay_goods_amount' && !isShowRealPay) {
      return false
    }
    return true
  })
  if (all) return list
  let getHistoryList = JSON.parse(gls(listName))
  if (getHistoryList) {
    return getHistoryList.filter((item) => {
      if (item.field === 'pay_goods_amount' && !isShowRealPay) {
        return false
      }
      return true
    })
  }
  return list
}

export const slsColumnList = (fieldName, list) => {
  sls(fieldName, JSON.stringify(list))
}

export const saleCountFilterList = [
  {
    text: '总销售额',
    descAscText: '倒序',
    key: 'total_pay_amount',
    check: true
  },
  {
    text: '总订单数',
    descAscText: '倒序',
    key: 'order_cnt',
    check: false
  },
  {
    text: '预估佣金',
    descAscText: '倒序',
    key: 'estimated_total_commission',
    check: false
  },
  {
    text: '有效销售额',
    descAscText: '倒序',
    key: 'efc_total_pay_amount',
    check: false
  },
  {
    text: '有效订单',
    descAscText: '倒序',
    key: 'efc_order_cnt',
    check: false
  },
  {
    text: '有效佣金',
    descAscText: '倒序',
    key: 'efc_estimated_total_commission',
    check: false
  },
  {
    text: '净佣金',
    descAscText: '倒序',
    key: 'efc_estimated_commission',
    check: false
  },
  {
    text: '结算佣金',
    descAscText: '倒序',
    key: 'real_commission',
    check: false
  },
  {
    text: '退款销售额',
    descAscText: '倒序',
    key: 'refund_total_pay_amount',
    check: false
  },
  {
    text: '退款订单',
    descAscText: '倒序',
    key: 'refund_order_cnt',
    check: false
  },
  {
    text: '退款佣金',
    descAscText: '倒序',
    key: 'refund_estimated_total_commission',
    check: false
  },
  {
    text: '退款率',
    descAscText: '倒序',
    key: 'refund_ratio',
    check: false
  }
]
const filterListFormat = saleCountFilterList.map((item) => {
  return {
    label: item.text,
    id: item.key
  }
})
// 通用详情页表格筛选
export const tableFilterList = [[...filterListFormat]]
let cloneFilterListFormat = clone(filterListFormat)
cloneFilterListFormat.splice(1, 0, { label: '时间', id: 'key' })
// 详情页订单diy筛选
export const tableOrderFilterList = [[...cloneFilterListFormat]]
export const salePickerColumnList = [
  saleCountFilterList.map((item) => {
    return {
      name: item.text + item.descAscText,
      value: item.key
    }
  })
]

export const listConversion = (list, columsList, listType = '', allCoverNameTheSame = false) => {
  return list.map((item) => {
    const formatObj = {
      ...item
    }

    columsList.forEach((colums) => {
      if (colums.isHtml) {
        if (colums.field === 'orderHtml') {
          const productImage = item.product_img
          const isLeaveGroup = item.author_delete_type === 1
          formatObj.orderHtml = `
            <div class="flex align-items-center">
              <img src="${productImage}" class="w-40 h-40 rounded-4" />
              <div class="ml-16 text-24 font-500 leading-36 text-#333 ellipsis-1">${
                allCoverNameTheSame ? item.name : item.product_name
              }</div>
            </div>`
        }
        if (colums.field === 'productHtml') {
          const productImage = allCoverNameTheSame ? item.cover : item.product_img
          formatObj.productHtml = `
            <div class="flex align-items-center">
              <img src="${productImage}" class="w-40 h-40 rounded-4" />
              <div class="ml-16 text-24 font-500 leading-36 text-#333 ellipsis-1">${
                allCoverNameTheSame ? item.name : item.product_name
              }</div>
            </div>`
        }
        if (colums.field === 'accountHtml') {
          const productImage = allCoverNameTheSame ? item.cover : item.author_avatar
          const isLeaveGroup = item.author_delete_type === 1
          formatObj.accountHtml = `
            <div class="flex align-items-center">
              <img src="${productImage}" class="w-40 h-40 rounded-full" />
              <div class="ml-16 text-24 font-500 leading-36 text-#333 ellipsis-1">${
                allCoverNameTheSame ? item.name : item.author_account
              }</div>
              ${
                isLeaveGroup
                  ? '<span class="ml-8 inline-block shrink-0 w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center">已删除</span>'
                  : ''
              }
            </div>`
        }
        if (colums.field === 'shopHtml') {
          const productImage = allCoverNameTheSame ? item.cover : item.shop_avatar
          formatObj.shopHtml = `
            <div class="flex align-items-center">
              <img src="${productImage}" class="w-40 h-40 rounded-full" />
              <div class="ml-16 text-24 font-500 leading-36 text-#333 ellipsis-1">${
                allCoverNameTheSame ? item.name : item.shop_name
              }</div>
            </div>`
        }
        if (colums.field === 'staffHtml') {
          const productImage = allCoverNameTheSame ? item.cover : item.cover
          const isLeaveGroup = item.member_delete_type === 1
          formatObj.staffHtml = `
            <div class="flex align-items-center">
              <img src="${productImage}" class="w-40 h-40 rounded-full" />
              <div class="ml-16 text-24 font-500 leading-36 text-#333 ellipsis-1">${item.name}</div>
              ${
                isLeaveGroup
                  ? '<span class="ml-8 inline-block shrink-0 w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center">已离组</span>'
                  : ''
              }
            </div>`
        }
        if (colums.field === 'orderStatusHtml') {
          const payStatusName = orderStatusMap(item.flow_point)
          const paySatusColor = orderStatusColorMap(item.flow_point)
          formatObj.orderStatusHtml = `
            <div class="flex align-items-center">
              <span class="w-12 h-12 rounded-full" style="background-color: ${paySatusColor};"></span>
              <div class="ml-16 text-24 font-500 leading-36 text-#1D2129 ellipsis-1">${payStatusName}</div>
            </div>`
        }
        if (colums.field === 'dyRemarkHtml') {
          const isLeaveGroup = item.member_delete_type === 1
          formatObj.dyRemarkHtml = `
            <div class="flex align-items-center">
              <div class="text-24 font-500 leading-36 text-#333 ellipsis-1">${item.dy_remark}</div>
              ${
                isLeaveGroup
                  ? '<span class="ml-8 inline-block shrink-0 w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center">已离组</span>'
                  : ''
              }
            </div>`
        }
        if (colums.field === 'authorAccountHtml') {
          const isLeaveGroup = item.author_delete_type === 1
          formatObj.authorAccountHtml = `
            <div class="flex align-items-center">
              <div class="text-24 font-500 leading-36 text-#333 ellipsis-1">${item.author_account}</div>
              ${
                isLeaveGroup
                  ? '<span class="ml-8 inline-block shrink-0 w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center">已删除</span>'
                  : ''
              }
            </div>`
        }
      } else {
        const colFieldVal = item[colums.field]
        if (colums.formatType) {
          formatObj[colums.field] = formatTypeMet(colums.formatType)(colFieldVal)
        } else {
          formatObj[colums.field] = colFieldVal
        }
      }
    })
    return formatObj
  })
}

export const orderFilterList = [
  [
    { name: '全部', value: '' },
    { name: '支付成功', value: 'PAY_SUCC', color: '#15B9B0' },
    { name: '退款', value: 'REFUND', color: '#C9CDD4' },
    { name: '结算', value: 'SETTLE', color: '#FF5628' },
    { name: '确认收货', value: 'CONFIRM', color: '#1F96FF' }
  ]
]
export const orderOrderFilterList = orderFilterList.map((item) => {
  return item.map((subItem) => {
    return {
      label: subItem.name,
      id: subItem.value,
      color: subItem.color
    }
  })
})
export const orderStatusMap = (val) => {
  const list = orderFilterList[0]
  const finIdx = list.findIndex((item) => {
    return item.value === val
  })
  if (finIdx > -1) {
    return list[finIdx].name
  }
  return ''
}
export const orderStatusColorMap = (val) => {
  const list = orderFilterList[0]
  const finIdx = list.findIndex((item) => {
    return item.value === val
  })
  if (finIdx > -1) {
    return list[finIdx].color
  }
  return ''
}

export const amountNumSplit = (money) => {
  if (isNil(money)) return '-'
  if (money == 0) return '0.00'
  return formatNumber(money / 100)
}
export const ratioFormat = (val) => {
  if (isNil(val)) return '-'
  if (val == 0) return '0%'
  return val / 100 + '%'
}

export const saleChainRatio = (val, addColor = '#FF6D6D', lessColor = '#15B9B0') => {
  if (isNil(val)) return { text: '-' }
  if (val >= 0) return { text: `+${val > 10000 ? Math.round(val) : val}%`, color: addColor }
  return { text: `${val}%`, color: lessColor }
}

// 详情页有什么列表映射表  order/detail 订单 account 账号  shop 店铺  staff 员工
export const detailsTableMap = {
  // 详情页对应的字段
  detailTypeGetFilterField: {
    goods: 'product_id',
    order: 'product_id',
    account: 'author_id',
    shop: 'shop_id',
    staff: 'user_id'
  },
  // 获取浏览埋点名称
  treackField: {
    order: 'OrderDetail',
    goods: 'GoodsDetail',
    account: 'AccountDetail',
    shop: 'ShopDetail'
  },
  // 详情页对应的标题
  detailTypeGetTitle: {
    goods: '出单商品分析',
    order: '出单商品分析',
    account: '出单账号分析',
    shop: '出单店铺分析',
    staff: '出单员工分析'
  },
  // 表格name 对应的字段
  tableTYpeGetFilterField: {
    DetailTable: 'flow_point',
    GoodsTable: 'product_id',
    AccountTable: 'author_id',
    StaffTable: 'user_id'
  },
  detail: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        comName: 'OrderTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单账号',
        comName: 'AccountTable'
      },
      {
        name: '出单员工',
        comName: 'StaffTable',
        role: ['team_admin', 'team_group_leader']
      }
    ]
  },
  goods: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        comName: 'OrderTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单账号',
        comName: 'AccountTable'
      },
      {
        name: '出单员工',
        comName: 'StaffTable',
        role: ['team_admin', 'team_group_leader']
      }
    ]
  },
  order: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        comName: 'OrderTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单账号',
        comName: 'AccountTable'
      },
      {
        name: '出单员工',
        comName: 'StaffTable',
        role: ['team_admin', 'team_group_leader']
      }
    ]
  },
  account: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        comName: 'OrderTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单商品',
        comName: 'GoodsTable'
      }
    ]
  },
  shop: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        comName: 'OrderTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单商品',
        comName: 'GoodsTable'
      },
      {
        name: '出单账号',
        comName: 'AccountTable'
      },
      {
        name: '出单员工',
        comName: 'StaffTable',
        role: ['team_admin', 'team_group_leader']
      }
    ]
  },
  staff: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        comName: 'OrderTable'
      },
      {
        name: '出单日期',
        comName: 'DetailTable'
      },
      {
        name: '出单商品',
        comName: 'GoodsTable'
      },
      {
        name: '出单账号',
        comName: 'AccountTable'
      }
    ]
  }
}
// 卡片隐藏头像信息
export const avatarReplace = (booleanValue, url) => {
  if (booleanValue) return url
  return require('@cdn?edbb55b7bc33')
}
// 卡片替换打码隐藏文字 是否显示  名称 是否打**
export const nicknameReplace = (booleanValue, name, isXing = false, replaceStr = '') => {
  if (isXing) return !booleanValue && replaceStr ? replaceStr : replaceWithAsterisks(booleanValue, name)
  if (booleanValue) return name
  return replaceStr || '蝉选，陪伴达人赚到钱'
}
const replaceWithAsterisks = (booleanValue, inputString) => {
  if (booleanValue) return inputString
  // 使用正则表达式替换所有字符为*
  const replacedString = inputString.replace(/./g, '*')

  return replacedString
}
