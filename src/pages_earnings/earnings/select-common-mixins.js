const defFormData = () => {
  return {
    page: 1,
    page_size: 20,
    field_name: 'total_pay_amount',
    filter_list: [],
    start_date: '',
    end_date: '',
    cx_order_type: 0
  }
}
import { orderFilterList, salePickerColumnList } from './enum'
import { getShopList } from '@/services/module/xhs-earnings'
import { authList } from '@/services/module/xhs'
import { getAccountDropList, getUserDropList, getGroupDropList } from '@/services/module/team-view.js'
import { trackEvent, reportWxEvent } from '@/common/event'
import { gls, sls } from '@/utils/storage.js'
export default {
  data() {
    return {
      tableType: gls('earningCardType') ? gls('earningCardType') : 'card',
      orderFilterList,
      accountText: '',
      orderStatusText: '',
      orderStatusShow: false,
      accoundDropList: [],
      accroundDropLoading: false,
      staffText: '',
      staffDropList: [],
      staffDropLoading: false,
      staffStatusShow: false,
      salePickerShow: false,
      salePickerColumnList,
      saleText: '总销售额倒序',
      list: [],
      formData: defFormData(),
      totalCount: 0,
      listLoading: false,
      // 店铺下拉
      shopText: '',
      shopDropList: [],
      shopDropLoading: false,
      // 小组下拉
      teamText: '',
      teamDropList: [],
      teamDropLoading: false,
      teamDropShow: false,
      searchInputStyle: {
        borderRadius: '80rpx',
        height: '80rpx',
        background: '#f9f9f9',
        paddingLeft: '90rpx',
        border: 'none',
        fontSize: '28rpx'
      },
      productTypeShow: false,
      productTypeText: '',
      productTypeList: [
        [
          { name: '全部', value: 0 },
          { name: '蝉选订单', value: 1 },
          { name: '非蝉选订单', value: 2 }
        ]
      ]
    }
  },
  computed: {
    loadingStatus() {
      if (this.listLoading) return 'loading'
      if (this.list.length < this.totalCount && this.totalCount > 0) return 'loadmore'
      return 'nomore'
    },
    isEmptyList() {
      return this.loadingStatus === 'nomore' && this.list.length == 0
    }
  },
  methods: {
    initList(obj) {
      const { start_date, end_date } = obj
      this.list = []
      this.formData.start_date = start_date
      this.formData.end_date = end_date
      this.getList(true)
    },

    async getAccountDropListApi() {
      // if (this.accoundDropList.length > 0) return false
      this.accroundDropLoading = true
      try {
        const {
          data: { data, code }
        } = await authList()
        if (code === 0) {
          this.accoundDropList = data.list?.map((v) => v.info) ?? []
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.accroundDropLoading = false
      }
    },

    // 加载下一页
    loadmore() {
      if (this.listLoading) return false
      if (!this.listLoading && this.list.length < this.totalCount) {
        this.formData.page++
        this.getList()
      }
    },
    closePicker(field) {
      this[field] = false
    },
    //清除筛选字段里的值
    clearFilterListField(fieldName) {
      this.formData.filter_list = this.formData.filter_list.filter((item) => {
        return item.field_name !== fieldName
      })
    },
    // 设置选字段列表的值
    setFielterListField(fieldName, fieldValue) {
      const finIdx = this.formData.filter_list.findIndex((item) => item.field_name === fieldName)
      if (finIdx > -1) {
        this.formData.filter_list[finIdx].field_value = fieldValue + ''
      } else {
        this.formData.filter_list.push({
          field_name: fieldName,
          field_value: fieldValue + ''
        })
      }
    },
    // 员工下拉选择
    staffChoose() {
      this.staffStatusShow = true
      this.getStaffList()
    },
    async getStaffList() {
      if (this.staffDropList.length > 0) return false
      this.staffDropLoading = true
      try {
        const {
          data: { data, code }
        } = await getUserDropList()
        if (code === 0) {
          this.staffDropList = [[{ nick_name: '全部', user_id: '' }, ...data]]
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.staffDropLoading = false
      }
    },
    staffChooseConfig(confirmItem) {
      this.staffText = confirmItem.value[0].user_id ? confirmItem.value[0].nick_name : ''

      if (this.staffText) {
        this.setFielterListField('user_id', confirmItem.value[0].user_id)
      } else {
        this.clearFilterListField('user_id')
      }
      this.closePicker('staffStatusShow')
      this.getList(true)
    },
    // 状态过滤
    orderStatusChoose() {
      this.orderStatusShow = true
    },
    orderStatusConfig(confirmItem) {
      this.orderStatusText = confirmItem.value[0].value ? confirmItem.value[0].name : ''

      if (this.orderStatusText) {
        this.setFielterListField('flow_point', confirmItem.value[0].value)
      } else {
        this.clearFilterListField('flow_point')
      }
      this.getList(true)
      this.closePicker('orderStatusShow')
    },
    // 账号选择
    async accountChoose() {
      await this.getAccountDropListApi()
      this.$refs.douyinAccoundFilterRef.open(this.accoundDropList)
    },
    accountFilterChoose(author_id, nickname) {
      this.accountText = nickname
      this.setFielterListField('author_id', author_id)

      this.getList(true)
    },
    // 销售排序
    saleDescAscChoose() {
      this.salePickerShow = true
    },
    salePickerConfig(confirmItem) {
      this.saleText = confirmItem.value[0].value ? confirmItem.value[0].name : ''

      this.formData.field_name = confirmItem.value[0].value
      this.closePicker('salePickerShow')
      this.getList(true)
    },
    // 拉取全部下拉店铺
    async getShopDropList() {
      if (this.shopDropList.length > 0) return false
      const { start_date, end_date } = this.formData
      const formData = {
        start_date,
        end_date,
        filter_list: [{ field_name: 'all_shop', field_value: '1' }],
        page: 1,
        page_size: 20
      }
      this.shopDropLoading = true
      try {
        const {
          data: { data, code }
        } = await getShopList(formData)
        this.shopDropList = data?.shop_list ?? []
      } catch (error) {
        console.log(error)
      } finally {
        this.shopDropLoading = false
      }
    },
    async shopShowMet() {
      this.$refs.shopFilterPopupRef.open(this.formData)
    },
    shopChooseSuccess(shop_id, shop_name) {
      this.shopText = shop_name
      this.setFielterListField('shop_id', shop_id)

      this.getList(true)
    },
    // 拉取全部下拉小组
    async getTeamDropList() {
      if (this.teamDropList.length > 0) return false
      this.teamDropLoading = true
      try {
        const {
          data: { data, code }
        } = await getGroupDropList()
        if (code === 0) {
          this.teamDropList = [[{ name: '全部', id: '' }, ...data]]
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.teamDropLoading = false
      }
    },
    teamShowMet() {
      this.teamDropShow = true
      this.getTeamDropList()
    },
    teamChooseSuccess(confirmItem) {
      this.teamText = confirmItem.value[0].id ? confirmItem.value[0].name : ''

      if (this.teamText) {
        this.setFielterListField('group_id', confirmItem.value[0].id)
      } else {
        this.clearFilterListField('group_id')
      }
      this.getList(true)
      this.closePicker('teamDropShow')
    },
    // 设置眼睛隐藏名称
    setViewBoolem(list) {
      return list.map((item) => {
        return {
          ...item,
          productView: true,
          authorView: true
        }
      })
    },
    // 设置列表对应字段显示隐藏
    setViewBoolemWidthField(field, val) {
      console.log({ field, val })
      this.list.forEach((item) => {
        item[field] = val
      })
    },
    // 埋点使用
    // 字段展示埋点
    setFieldShowTrack(tab, list) {
      const showFieldNameList = list.filter((item) => item.show === true)
      const column_list = showFieldNameList.map((item) => item.title).join(',')
      trackEvent(
        'TeamIncome',
        'Click',
        'DisplayColumn',
        JSON.stringify({
          tab,
          column_list
        })
      )
    },
    setCardTypeTrack(tab, modeName) {
      sls('earningCardType', modeName)
      const mode = modeName === 'table-list' ? '列表' : '卡片'
      trackEvent(
        'TeamIncome',
        'Click',
        'DisplayMode',
        JSON.stringify({
          tab,
          mode
        })
      )
    },
    productTypeChoose() {
      this.productTypeShow = true
    },
    productTypeConfig(e) {
      const item = e.value[0]
      this.productTypeText = item.name
      this.formData.cx_order_type = item.value
      this.closePicker('productTypeShow')
      this.getList(true)
      trackEvent(
        'IncomeAnalysis',
        'Click',
        'Filter',
        JSON.stringify({
          filter_name: item?.name ?? ''
        })
      )
      reportWxEvent('incomeanalysis_click_filter')
    },
    onResetData() {
      this.productTypeText = ''
      this.formData.cx_order_type = 0
      this.getList(true)
    }
  }
}
