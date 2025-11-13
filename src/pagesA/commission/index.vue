<template>
  <div class="commissionC page-background-F5F5F5 relative">
    <!--搜索框-->
    <view
      style="position: sticky; top: 0; z-index: 999; height: 110rpx"
      class="flex align-items-center pl24 pr24 bg-f"
    >
      <u-search
        v-model="keyword"
        :show-action="true"
        action-text="搜索"
        :animation="true"
        :height="40"
        placeholder="请输入商品关键字/标题/链接"
        style="width: 100%"
        focus
        @search="search"
        @custom="search"
        @focus="focus"
      ></u-search>
    </view>
    <view>
      <!-- 排序方式 -->
      <sort
        :custom-bar="customBar"
        :type-list="typeList"
        :index-type="indexType"
        show-new-index
        @onClickType="onClickType"
        @selectColor="selectColor"
      />
      <!--    <no-data-com  :margin-top="150" text="暂无数据" mode="list"></no-data-com>-->
      <div v-if="search_status === 3" class="flex pt80 pb80 justify-content-center align-items-center">
        <img src="@cdn?3fc3a0d19a56" style="width: 200rpx; height: 200rpx" class="flex-shrink-0" />
        <div class="ml24">
          <span class="c999 fs32 font-weight-600">该商品不支持在小程序显示</span>
          <div
            style="width: 336rpx; height: 72rpx; background: #ff5628"
            class="flex br36 align-items-center justify-content-center cfff fs28 font-weight-600 mt24"
            @click="onOpenCode(1)"
          >
            联系小蝉同学推品
          </div>
        </div>
      </div>
      <div
        v-else-if="commissionList.length === 0 && loadStatus === 'nomore'"
        class="flex pt80 pb80 justify-content-center align-items-center"
      >
        <img src="@cdn?3fc3a0d19a56" style="width: 200rpx; height: 200rpx" class="flex-shrink-0" />
        <div class="ml24">
          <span class="c999 fs32 font-weight-600">未找到该商品</span>
          <div
            style="width: 336rpx; height: 72rpx; background: #ff5628"
            class="flex br36 align-items-center justify-content-center cfff fs28 font-weight-600 mt24"
            @click="onOpenCode(2)"
          >
            联系专属选品官去招商
          </div>
        </div>
      </div>
      <!-- 对比卡片 -->
      <div class="pt12 pb24">
        <view v-for="item in commissionList" :key="item.id">
          <commission-item
            ref="commissionItem"
            :item="item"
            :from_index="from_index"
            :source_position_detail="source_position_detail"
            :source_position_self="source_position_self"
            @addUser="addUser"
            @takeSample="takeSample"
            @onOpenCustomerService="onOpenCustomerService"
          />
        </view>
        <div v-if="simialrGood.length > 0">
          <div class="c333 font-weight-600 fs28 pl24 pb24">相似高佣商品</div>
          <div v-for="item in simialrGood" :key="item.id">
            <commission-item
              ref="commissionItem"
              :item="item"
              :from_index="from_index"
              @addUser="addUser"
              @takeSample="takeSample"
              @onOpenCustomerService="onOpenCustomerService"
            />
          </div>
        </div>
        <u-loadmore
          v-if="!(commissionList.length === 0 && loadStatus === 'nomore')"
          :margin-top="24"
          :status="loadStatus"
          icon-color="#FF7752"
          @loadmore="addRandomData"
        ></u-loadmore>
        <div
          v-if="search_status === 1"
          class="flex align-items-center justify-content-center pt24 pb24"
          @click="onOpenCode"
        >
          <div class="c999 fs24 mr12">没找到合适商品？<span class="cff5628">联系专属选品官推品</span></div>
          <img src="@cdn?2339aea6bb47" style="width: 12rpx; height: 20rpx" />
        </div>
      </div>
    </view>
    <!--    <div class="fixed right-0 top-850 z-50" @click="onClickJump">-->
    <!--      <img src="@cdn?dbce2bd7ab2d" class="w-148 h-148" />-->
    <!--    </div>-->
    <sku ref="sku"></sku>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :from_index="from_index"
      :add_source="SOURCE_MINIPROGRAM_HIGH_SHOWCASE_ADD"
    ></dou-showcase-popup>
    <showcase-result-popup ref="showcaseResultPopup"></showcase-result-popup>
    <customer-service-popup ref="customerServicePopup" title-position="top"></customer-service-popup>
    <cx-limit-popup ref="cxLimitPopupRef" @ok="onResetData"></cx-limit-popup>
    <back-app></back-app>
  </div>
</template>

<script>
import Sort from '@/pagesA/selectGoods/components/sort'
import { applyCheck } from '@/services/module/takeSample'
import { higherCommission, simialrHigherCommission } from '@/services/module/commssion'
import CommissionItem from './components/commission-item'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import showcaseResultPopup from '@/components/common/showcase-result-popup'
import Sku from '@/components/take-sample/sku'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import { SOURCE_MINIPROGRAM_HIGH_SHOWCASE_ADD } from '@/utils/const/add-source'
import { FROM_INDEX_1116, FROMINDEX_MINIPROGRAM_CHECK_HIGH_COMMISSION } from '@/utils/const/from-index'
import {
  SOURCE_POSITION_HIGH_COMMISSION_CARD_TO_DETAIL,
  SOURCE_POSITION_HIGH_COMMISSION_TO_HOME_CARD
} from '@/utils/source-point/const'
import { reportWxEvent, trackEvent } from '@/common/event'
import { lastPageRoute } from '@/utils/tools.js'
import { pluck } from 'ramda'
import CxLimitPopup from '@/pagesA/components/cx-limit-popup/index.vue'
import { isRelease } from '@/utils/env'

export default {
  name: 'Index',
  components: {
    CommissionItem,
    Sort,
    CustomerServicePopup,
    DouShowcasePopup,
    Sku,
    showcaseResultPopup,
    CxLimitPopup
  },
  data() {
    return {
      isRelease,
      source_position_self: SOURCE_POSITION_HIGH_COMMISSION_TO_HOME_CARD,
      source_position_detail: SOURCE_POSITION_HIGH_COMMISSION_CARD_TO_DETAIL,
      SOURCE_MINIPROGRAM_HIGH_SHOWCASE_ADD,
      FROMINDEX_MINIPROGRAM_CHECK_HIGH_COMMISSION,
      from_index: '',
      keyword: '',
      customBar: '110rpx',
      typeList: [
        {
          title: '近7日销量',
          sort_column: 'day7_order_count',
          need_sort: true
        },
        {
          title: '到手价',
          sort_column: 'activity_price',
          need_sort: true
        },
        {
          title: '佣金比例',
          sort_column: 'activity_cos_ratio',
          need_sort: true
        },
        {
          title: '佣金金额',
          sort_column: 'activity_cos_fee',
          need_sort: true
        }
      ],
      indexType: 2,
      sortIndex: true,
      sort_column: 'activity_cos_ratio',
      order_by: 'desc',
      commissionList: [],
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      },
      loadStatus: 'loadmore',
      simialrGood: [],
      cmm_cname: '',
      cmm_cname_snd: '',
      cmm_cname_third: '',
      search_status: 0
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  async onLoad(option) {
    if (option.keyword) {
      this.keyword = option.keyword
    }
    if (option.source_position_self) {
      this.source_position_self = option.source_position_self
    }
    if (option.source_position_detail) {
      this.source_position_detail = option.source_position_detail
    }
    this.from_index = option?.from_index || FROM_INDEX_1116
    this.cmm_cname = option?.cmm_cname ?? ''
    this.cmm_cname_snd = option?.cmm_cname_snd ?? ''
    this.cmm_cname_third = option?.cmm_cname_third ?? ''
    await this.getCommissionList()
  },
  onShow() {
    this.$nextTick(() => {
      this.$refs?.douShowcasePopup.updataLength()
      if (!this.info?.phone) {
        this.$refs?.douShowcasePopup.onClose()
      }
    })
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.backSuccessInfo) {
      this.$refs?.douShowcasePopup.getData()
      // #ifdef MP-WEIXIN
      page.setData({
        backSuccessInfo: false
      })
      // #endif
    }
  },
  methods: {
    addRandomData() {
      this.$nextTick(() => {
        this.loadMore()
      })
    },
    onReachBottom() {
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getCommissionList()
    },
    onResetData() {
      this.commissionList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
      this.getCommissionList()
    },
    // 初始化
    initPage() {
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
      this.commissionList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
      this.cmm_cname = ''
      this.cmm_cname_snd = ''
      this.cmm_cname_third = ''
    },
    async getCommissionList() {
      this.loadStatus = 'loading'
      try {
        const p = {
          search_str: encodeURIComponent(this.keyword),
          sort_column: this.sort_column,
          order_by: this.order_by,
          size: 5,
          page: this.pageInfo.page
        }
        const {
          data: { data, errCode, errMsg }
        } = await higherCommission(p)
        if (errCode === 42001) {
          this.pageInfo.total_page = 0
          this.$refs.cxLimitPopupRef?.onOpen()
          return
        }
        data.list?.forEach((item) => {
          this.commissionList.push(item)
        })
        this.search_status = data?.extend?.search_status
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.getSimialrGoods()
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    async getSimialrGoods() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await simialrHigherCommission({
          search_str: this.keyword,
          sort_column: this.sort_column,
          order_by: this.order_by,
          cmm_cname: this.cmm_cname,
          cmm_cname_snd: this.cmm_cname_snd,
          cmm_cname_third: this.cmm_cname_third
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.simialrGood = data
      } catch (e) {
        console.log(e)
      }
    },
    // 加载更多
    async loadMore() {
      await this.getCommissionList()
    },
    async search(value) {
      this.keyword = value ?? ''
      this.initPage()
      await this.getCommissionList()
    },
    focus() {},
    onClickType(item, index) {
      console.log('onClickType', item, index)
      if (this.indexType === index) {
        this.sortIndex = !this.sortIndex
      }
      this.indexType = index
      this.initPage()
      this.order_by = this.sortIndex ? 'desc' : 'asc'
      this.sort_column = item.sort_column
      this.getCommissionList()
    },
    selectColor(index, type, callback) {
      let color
      if (type === 'up') {
        color = this.sortIndex ? '#D8D8D8' : this.indexType === index ? '#FF7752' : '#D8D8D8'
      } else {
        color = this.sortIndex ? (this.indexType === index ? '#FF7752' : '#D8D8D8') : '#D8D8D8'
      }
      callback && callback(color)
    },
    async takeSample(item) {
      if (item.free_sample_status !== 2) {
        uni.showToast({
          title: '该商品暂未开启领样',
          icon: 'none',
          duration: 2000
        })
        return
      }
      const { product_id } = item
      try {
        const {
          data: { data, errCode, errMsg }
        } = await applyCheck({ product_id })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
          return
        }
        this.$refs.sku.onOpen(item)
      } catch (e) {
        console.log(e)
      }
    },
    addUser(item) {
      trackEvent(
        'HomeCommission',
        'Click',
        'AddShowcase',
        JSON.stringify({
          refer_url: lastPageRoute(),
          resource: FROM_INDEX_1116,
          product_id: item.product_id,
          product_label: item?.tag_list ?? [] |> pluck('name')
        })
      )
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return
      }
      this.$refs.douShowcasePopup.onOpen([item])
    },
    onOpenCustomerService() {
      this.$refs.customerServicePopup.onOpen({
        title: '委托招商',
        img: require('@cdn?0c1b6d67610d'),
        desc: '微信扫码联系蝉选'
      })
    },
    onOpenCode(n) {
      this.$refs.customerServicePopup.onOpen({
        title: '联系小蝉同学',
        img: n === 1 ? require('@cdn?b66fe8ae3f5c') : require('@cdn?b98d711e9bd9'),
        desc: '长按二维码联系'
      })
    },
    onClickJump() {
      reportWxEvent('checkhighcommission_click_entranceforcommissiondetectiontools')
      trackEvent('CheckHighCommission', 'Click', 'Entranceforcommissiondetectiontools')
      uni.navigateTo({
        url: '/pagesA/displayWindow/generate'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.commissionC {
  height: 100%;
  //height: 100vh;
  padding-bottom: constant(safe-area-inset-bottom); // 底部安全区
  padding-bottom: env(safe-area-inset-bottom); // 底部安全区
  .fixed-icon {
    position: fixed;
    right: 0;
    bottom: 160rpx;
    z-index: 9999;

    .logo {
      width: 148rpx;
      height: 148rpx;
    }

    .logo-2 {
      right: 20rpx;
      bottom: -20rpx;
      width: 108rpx;
      height: 84rpx;
    }
  }
}
</style>
