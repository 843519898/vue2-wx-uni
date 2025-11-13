<!-- 商品分析详情页 -->
<template>
  <div class="page-bg-f5">
    <u-navbar
      v-if="!isInMiniProgram"
      placeholder
      :title="pageTiele"
      :title-style="{ 'font-weight': 'bold' }"
      @leftClick="backLastPage"
    >
      <div slot="left" class="flex align-items-center">
        <img src="@cdn?35cb637532b3" class="w-17 h-30" alt="" />
        <img src="@cdn?cea7fa0152f9" class="w-90 h-36 ml-26" />
      </div>
    </u-navbar>
    <!-- 吸顶导航栏 -->
    <div
      class="fixed left-0 right-0 w-full overflow-hidden pb-12 duration-300 transition-all"
      :style="{
        top: isInMiniProgram ? '0rpx' : statusBarHeight + 44 + 'px',
        zIndex: 9999,
        maxHeight: currentScrollTop > 50 ? '150rpx' : 0
      }"
    >
      <div class="bg-f mb-12 tab-container" bg-color="#fff">
        <div class="pb-20" style="box-shadow: 0 6px 6px 0 rgb(0 0 0 / 10%)">
          <u-tabs
            :list="anchorPointerList"
            line-color="#ff5629"
            line-height="4"
            :scrollable="false"
            :current="tabsCurrent"
            :inactive-style="{
              color: '#333',
              fontSize: '28rpx'
            }"
            :active-style="{
              color: '#333',
              fontWeight: 'bold',
              fontSize: '28rpx',
              transform: 'scale(1)'
            }"
            @click="tabsClick"
          ></u-tabs>
        </div>
      </div>
    </div>
    <div>
      <!-- 顶部信息 -->
      <div class="bg-f rounded-b-16">
        <div class="px-30 pt-24">
          <commodity-analysis-header v-if="['order', 'goods'].includes(detailType)" :product-info="productInfo" />
          <detail-account-header v-else-if="['account'].includes(detailType)" :account-info="accountInfo" />
          <detail-shop-header v-else-if="['shop'].includes(detailType)" :shop-info="shopInfo" />
          <detail-staff-header v-else-if="['staff'].includes(detailType)" :staff-info="staffInfo" />
          <div class="mt-20">
            <four-total-sale :total-info="totalInfo" />
          </div>
        </div>
      </div>

      <div class="pr-30 relative bg-f">
        <date-tabs :current="dateCurrentIndex" @change="dateChange" />
      </div>
      <div class="px-30 mt-22">
        <!-- 数据概览 -->
        <detail-data-overview
          id="overview"
          :current-date-index="dateCurrentIndex"
          :overview-info="overviewInfo"
          :chain-ratio-info="chainRatioInfo"
          :detail-type="detailType"
          @updateDateText="updateDateText"
        />
      </div>
    </div>

    <div class="px-30 pt-22">
      <!-- 销售趋势 -->
      <div id="tendency">
        <detail-sales-trend :data="saleTrend" :date-type="dateCurrentIndex < 2 ? '时' : '日'" />
      </div>
    </div>
    <!-- 出单详情 -->
    <div id="issue-an-order" class="mt-22 gradient-background rounded-16">
      <div class="px-24 pb-24 pt-10 relative">
        <list-tabs :list="tableTypeList" @change="tableChange" />
        <div class="mt-20">
          <!-- 订单的表格 -->
          <order-table v-if="tableName === 'OrderTable'" :form-data="formData" />
          <!-- 订单日期的表格 -->
          <detail-table v-if="tableName === 'DetailTable'" :list="detailTableList" @filterChange="filterChange">
            <loading-empty-box
              :list-length="detailTableList.length"
              :total="detailTableList.length"
              :loading="listLoading"
              :show-more="false"
            />
          </detail-table>
          <!-- 商品的表格 -->
          <goods-table
            v-if="tableName === 'GoodsTable'"
            :list="productTableList"
            @filterChange="filterChange"
            @click-item="toGoodsDetail"
          >
            <loading-empty-box
              :list-length="productTableList.length"
              :total="productTableList.length"
              :loading="listLoading"
              :show-more="false"
            />
          </goods-table>
          <!-- 账号的表格 -->
          <account-table
            v-if="tableName === 'AccountTable'"
            :list="accountTableList"
            @filterChange="filterChange"
            @click-item="toAccountDetail"
          >
            <loading-empty-box
              :list-length="accountTableList.length"
              :total="accountTableList.length"
              :loading="listLoading"
              :show-more="false"
            />
          </account-table>
          <!-- 账号的表格 -->
          <staff-table
            v-if="tableName === 'StaffTable'"
            :list="staffTableList"
            @filterChange="filterChange"
            @click-item="toStaffDetail"
          >
            <loading-empty-box
              :list-length="staffTableList.length"
              :total="staffTableList.length"
              :loading="listLoading"
              :show-more="false"
            />
          </staff-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CommodityAnalysisHeader from './components/commodity-analysis-header.vue'
import FourTotalSale from './components/four-total-sale.vue'
import detailCommonMixins from './detail-common-mixins'
import DateTabs from './date-tabs.vue'
import DetailDataOverview from './components/detail-data-overview.vue'
import DetailSalesTrend from './components/detail-sales-trend.vue'
import ListTabs from './components/list-tabs.vue'
import OrderTable from './detail-table/order-table.vue'
import DetailTable from './detail-table/detail-table.vue'
import { getOrderTeamRevenueAnalysis } from '@/services/module/xhs-earnings'
import { detailsTableMap, dateList } from './enum'
import { todayday } from '@/utils/date'
import DetailShopHeader from './components/detail-shop-header.vue'
import DetailAccountHeader from './components/detail-account-header.vue'
import DetailStaffHeader from './components/detail-staff-header.vue'
import LoadingEmptyBox from './common/loading-empty-box.vue'
import GoodsTable from './detail-table/goods-table.vue'
import AccountTable from './detail-table/account-table.vue'
import StaffTable from './detail-table/staff-table.vue'
import { trackEvent, reportWxEvent } from '@/common/event'
import { getRect } from '@/utils/tools.js'
import Vue from 'vue'
import PersnoalMenuPermission from './personal-menu-permissions.js'
export default {
  components: {
    CommodityAnalysisHeader,
    DetailAccountHeader,
    FourTotalSale,
    DateTabs,
    DetailDataOverview,
    DetailSalesTrend,
    ListTabs,
    DetailTable,
    DetailShopHeader,
    DetailStaffHeader,
    LoadingEmptyBox,
    GoodsTable,
    AccountTable,
    StaffTable,
    OrderTable
  },
  mixins: [detailCommonMixins, PersnoalMenuPermission],
  onPageScroll(top) {
    console.log(top.scrollTop)
    this.currentScrollTop = top.scrollTop

    getRect('#overview').then((res) => {
      this.overviewTop = res.top
    })
    getRect('#tendency').then((res) => {
      this.tendencyTop = res.top
    })
    getRect('#issue-an-order').then((res) => {
      this.orderTop = res.top
    })
    this.computedIndex()
  },
  data() {
    return {
      windowHeight: Vue.prototype.windowHeight,
      listLoading: false,
      formData: {
        start_date: todayday()[0],
        end_date: todayday()[0],
        filter_list: [],
        field_name: 'key',
        page: 1,
        page_size: 20
      },
      detailType: '',
      detailId: '',
      pageFixFilter: {
        field_name: '',
        field_value: ''
      },
      tableName: 'DetailTable',
      dateCurrentIndex: -1,
      dateList,
      // 下面是接口接受的参数
      // 商品信息
      productInfo: {},
      totalInfo: {
        total_pay_amount: 0,
        order_cnt: 0,
        estimated_total_commission: 0,
        efc_estimated_commission: 0
      },
      accountInfo: {},
      shopInfo: {},
      overviewInfo: {},
      chainRatioInfo: {},
      channelData: [],
      staffInfo: {},
      categoryData: [],
      saleTrend: [],
      // 表格数据
      detailTableList: [],
      orderTableList: [],
      productTableList: [],
      accountTableList: [],
      staffTableList: [],
      statusBarHeight: do {
        // #ifdef MP-WEIXIN
        Vue.prototype.statusBar
        // #endif
        // #ifdef H5
        0
        // #endif
      },
      anchorPointerList: [
        { name: '概览', id: 'overview' },
        { name: '趋势', id: 'tendency' },
        { name: '出单', id: 'issue-an-order' }
      ],
      currentScrollTop: 0,
      tabsCurrent: 0,
      overviewTop: 0,
      tendencyTop: 0,
      constituteTop: 0,
      orderTop: 0,
      clickScroll: false,
      scrollThreshold: 100,
      navHeight: Vue.prototype.isInMiniProgram ? 0 : 44, // 导航栏高度
      stickyTabHeight: 0, // 初始化为0，后续动态获取
      anchorOffsets: {}, // 存储锚点位置
      isScrolling: false,
      scrollTimer: null,
      offsetBuffer: 10, // 滚动位置缓冲值
      scrollOffset: 20, // tab切换时的额外偏移量
      // 为不同锚点设置不同的偏移量
      anchorOffsetMap: {
        overview: 0,
        tendency: 10,
        'issue-an-order': 20
      },
      retryCount: 0,
      maxRetries: 3,
      tableTypeList: [],
      dateText: '',
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    pageTiele() {
      if (this.detailType) return detailsTableMap.detailTypeGetTitle[this.detailType]
      return '出单商品分析'
    },
    topPx() {
      // ios/android 滚动高度问题
      return Vue.prototype.customBar - 49
    },
    // 计算固定导航的总高度
    fixedHeaderHeight() {
      return this.statusBarHeight + this.navHeight + this.stickyTabHeight
    }
  },
  onLoad(options) {
    // maidain
    if (detailsTableMap.treackField[this.detailType]) {
      trackEvent(detailsTableMap.treackField[this.detailType], 'View')
    }
    // 每种详情都会带id 用id字段接受
    this.detailId = options.id
    // 设置固定过滤字段
    this.pageFixFilter.field_name = detailsTableMap.detailTypeGetFilterField[options.detailtype]
    this.pageFixFilter.field_value = options.id
    let formData = this.getFormData(true)
    // 获取链接时间
    formData.start_date = options.start_date
    formData.end_date = options.end_date
    this.formData = formData
    // 四种详情页 分类
    this.tableName = detailsTableMap[options.detailtype].def
    this.detailType = options.detailtype
    this.setDateIndex([options.start_date, options.end_date])
    this.initData(true)
    trackEvent(
      'IncomeAnalysisGoodsDetail',
      'View',
      '',
      JSON.stringify({ tab_type: this.detailType, id: this.detailId })
    )
    this.tableTypeList = this.getRoleList(detailsTableMap[this.detailType].list, 'role')
    reportWxEvent('incomeanalysisgoodsdetail_view')
  },
  async onReady() {
    try {
      await this.$nextTick()
      await this.updateAllPositions()
      await this.computedIndex()
    } catch (error) {
      console.error('Failed to initialize positions:', error)
    }
  },
  methods: {
    // 获取吸顶tab的实际高度
    async getStickyTabHeight() {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select('.tab-container')
          .boundingClientRect((rect) => {
            if (rect) {
              this.stickyTabHeight = rect.height
            }
            resolve()
          })
          .exec()
      })
    },

    // 更新所有位置信息
    async updateAllPositions() {
      return new Promise(async (resolve, reject) => {
        try {
          await this.getStickyTabHeight()
          const query = uni.createSelectorQuery().in(this)

          this.anchorPointerList.forEach((item) => {
            query.select(`#${item.id}`).boundingClientRect()
          })

          query.exec((rects) => {
            if (!rects || !rects.length) {
              reject(new Error('Failed to get element positions'))
              return
            }

            let hasValidRect = false
            rects.forEach((rect, index) => {
              if (rect) {
                hasValidRect = true
                const id = this.anchorPointerList[index].id
                this.anchorOffsets[id] = rect.top + this.currentScrollTop
              }
            })

            if (!hasValidRect) {
              reject(new Error('No valid element positions found'))
              return
            }

            resolve()
          })
        } catch (error) {
          reject(error)
        }
      })
    },

    // 优化的tab点击处理
    async tabsClick(itemInfo) {
      // if (this.isScrolling) return

      this.isScrolling = true
      this.tabsCurrent = itemInfo.index
      this.retryCount = 0

      try {
        // 确保有最新的位置信息
        await this.updateAllPositions()
        await this.scrollToAnchor(itemInfo.id)
      } catch (error) {
        console.error('Tab click failed:', error)
        // 失败重试
        if (this.retryCount < this.maxRetries) {
          this.retryCount++
          await this.retryScroll(itemInfo)
        }
      } finally {
        setTimeout(() => {
          this.isScrolling = false
        }, 500)
      }
    },

    // 新增重试方法
    async retryScroll(itemInfo) {
      console.log('Retrying scroll, attempt:', this.retryCount)
      await new Promise((resolve) => setTimeout(resolve, 200))
      return this.scrollToAnchor(itemInfo.id)
    },

    // 优化的滚动到锚点实现
    async scrollToAnchor(id) {
      return new Promise((resolve, reject) => {
        const targetOffset = this.anchorOffsets[id]

        if (typeof targetOffset === 'undefined') {
          reject(new Error(`Invalid anchor point: ${id}`))
          return
        }

        const customOffset = this.anchorOffsetMap[id] || 0

        const scrollTo = Math.max(0, targetOffset - this.fixedHeaderHeight - customOffset)

        // 验证滚动位置的有效性
        if (isNaN(scrollTo)) {
          reject(new Error('Invalid scroll position'))
          return
        }

        uni.pageScrollTo({
          scrollTop: scrollTo,
          duration: 300,
          success: () => {
            this.$nextTick(async () => {
              try {
                await this.updateAllPositions()
                await this.computedIndex()
                resolve()
              } catch (error) {
                reject(error)
              }
            })
          },
          fail: (error) => {
            reject(error)
          }
        })
      })
    },

    // 优化的计算当前激活tab
    async computedIndex() {
      if (this.isScrolling) return

      try {
        await this.updateAllPositions()

        const scrollPosition = this.currentScrollTop
        const adjustedPosition = scrollPosition + this.fixedHeaderHeight + this.offsetBuffer

        let activeIndex = 0
        const entries = Object.entries(this.anchorOffsets)

        for (let i = entries.length - 1; i >= 0; i--) {
          const [id, offset] = entries[i]
          const customOffset = this.anchorOffsetMap[id] || 0
          if (adjustedPosition >= offset - customOffset) {
            activeIndex = i
            break
          }
        }

        if (this.tabsCurrent !== activeIndex && !this.isScrolling) {
          this.tabsCurrent = activeIndex
        }
      } catch (error) {
        console.error('Failed to compute index:', error)
      }
    },

    // 优化的页面滚动处理
    onPageScroll(e) {
      this.currentScrollTop = e.scrollTop

      if (this.scrollTimer) {
        clearTimeout(this.scrollTimer)
      }

      this.scrollTimer = setTimeout(async () => {
        if (!this.isScrolling) {
          await this.computedIndex()
        }
      }, 50)
    },
    setDateIndex(dateRang) {
      const arraysAreEqual = (arr1, arr2) => {
        return JSON.stringify(arr1) === JSON.stringify(arr2)
      }
      for (let index = 0; index < this.dateList.length; index++) {
        const thisDataVal = this.dateList[index].value
        if (arraysAreEqual(dateRang, thisDataVal)) {
          this.dateCurrentIndex = index
          break
        }
      }
    },
    dateChange(item) {
      const { value, index } = item
      this.formData.field_name = ''
      this.dateCurrentIndex = index
      const [start_date] = value
      const end_date = value[value.length - 1]
      this.formData.start_date = start_date
      this.formData.end_date = end_date
      this.initData(true)
    },
    getFormData(isFirst = true) {
      let formData = {
        ...this.formData
      }
      if (isFirst) {
        formData.page = 1
      }
      if (this.formData.filter_list.findIndex((item) => item.field_name === this.pageFixFilter.field_name) == -1) {
        formData.filter_list.push(this.pageFixFilter)
      }
      return formData
    },
    async initData(isFirst = false, loadMore = false) {
      let formData = this.getFormData(isFirst)

      this.listLoading = true
      try {
        const {
          data: { data, code }
        } = await getOrderTeamRevenueAnalysis(formData)
        if (code === 0) {
          // 商品信息
          this.productInfo = data?.product ?? {}
          // 累计销售信息
          this.totalInfo.total_pay_amount = data?.total_pay_amount
          this.totalInfo.order_cnt = data?.order_cnt
          this.totalInfo.estimated_total_commission = data?.estimated_total_commission
          this.totalInfo.efc_estimated_commission = data?.efc_estimated_commission
          // 账号信息
          this.accountInfo = data?.author ?? {}
          // 商店信息
          this.shopInfo = data?.shop ?? {}
          //收益概览
          this.overviewInfo = data?.overview ?? {}
          this.chainRatioInfo = data?.chain_ratio ?? {}
          // 销售趋势
          this.saleTrend = data?.trend ?? []
          // 渠道分布
          this.channelData = data?.channel_distribution2 ?? []
          // 类目分布
          this.categoryData = data?.category_distribution2 ?? []
          // 表格 - 详情
          this.detailTableList = data?.order_list ?? []
          // 表格 - 商品
          this.productTableList = data?.product_list ?? []
          // 表格 - 账号-抖音号
          this.accountTableList = data?.author_list ?? []
          // 表格 - 用户
          this.staffInfo = data?.user
          this.staffTableList = data?.user_list ?? []
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.listLoading = false
      }
    },
    tableChange(item) {
      this.tableName = item.comName
      if (this.formData.field_name) {
        this.formData.field_name = this.tableName === 'DetailTable' ? 'key' : ''
        this.initData(true)
      }
    },
    filterChange(obj) {
      this.formData.field_name = obj.id
      this.initData(true)
    },
    backLastPage() {
      uni.navigateBack()
    },
    toStaffDetail(item) {
      uni.navigateTo({
        url: `/pages_earnings/earnings/earnings-details?detailtype=staff&id=${item.key}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    toGoodsDetail(item) {
      uni.navigateTo({
        url: `/pages_earnings/earnings/earnings-details?detailtype=goods&id=${item.key}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    toAccountDetail(item) {
      uni.navigateTo({
        url: `/pages_earnings/earnings/earnings-details?detailtype=account&id=${item.key}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    updateDateText(dateText) {
      this.dateText = dateText
    }
  }
}
</script>

<style lang="scss" scoped>
.gradient-background {
  background: linear-gradient(180deg, #fff 0%, #f5f5f5 184rpx, #f5f5f5 100%);
}

// 添加背景模糊效果
.backdrop-blur {
  backdrop-filter: blur(8px);
}
</style>
