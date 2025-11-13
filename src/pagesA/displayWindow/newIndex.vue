<template>
  <div class="min-h-[100vh] bg-[#F8F9FA]">
    <u-navbar
      :is-back="true"
      :border-bottom="false"
      :background="{ backgroundColor: '#F8F9FA' }"
      :title="navbarTitle"
      title-color="#333333"
      title-size="34"
      placeholder
      title-bold
      auto-back
    >
      <div slot="left" class="u-nav-slot">
        <img src="@cdn?35cb637532b3" class="w-17 h-30" />
      </div>
    </u-navbar>
    <div>
      <div class="bg-#FFF">
        <div class="flex pl24 pr24 pt15 items-center">
          <div
            class="w-276 h-80 flex align-items-center rounded-full bg-[#F9F9F9] pl12 pr12 flex-shrink-0 relative"
            @click="onClickDou"
          >
            <img :src="currentDouInfo.info.avatar_medium" class="w-56 h-56 rounded-full" />
            <span class="fs28 c333 ml16 mr8 ellipsis min-w-140">{{ currentDouInfo.info.nickname }}</span>
            <img src="@cdn?d20e7f691c99" class="w-24 h-24" />
            <div
              v-if="douIndoDetail.can_improve_product_count"
              class="min-w-40 absolute top-[-5px] right-[-5px] h-28 bg-[#FF5757] rounded-full cfff fs-20 font-weight-600 flex-center pt-4 pb-4 pl-10 pr-10"
            >
              {{ douIndoDetail.can_improve_product_count }}
            </div>
          </div>
          <div class="flex-1 ml24">
            <u-search
              v-model="search_str"
              :disabled="loadStatus === 'loading' && need_updated_data"
              :search-icon="require('@cdn?664affacb9b9')"
              bg-color="#F9F9F9"
              search-icon-size="30rpx"
              :focus="showFocus"
              :show-action="false"
              action-text="搜索"
              height="76rpx"
              placeholder="商品名称/ID"
              style="width: 100%"
              @search="search"
            >
            </u-search>
          </div>
          <div
            v-if="isShowStoreStatus"
            class="w-80 h-80 rounded-50% bg-#F9F9F9 flex items-center justify-center ml-20"
            @click.stop="onClickSelect"
          >
            <img v-if="isActiveQuery" src="@cdn?036cebe3c411" class="w-32 h-32" />
            <img v-else src="@cdn?e3fdd5b508e5" class="w-32 h-32" />
          </div>
        </div>
        <div class="flex pt-32 nowrap relative pl-36 pr-36 justify-between">
          <div class="flex-center relative">
            <u-tabs
              ref="uTabs"
              :current="current"
              :list="tabList"
              :scrollable="false"
              line-color="#FF5628"
              :item-style="{
                height: '40px',
                fontsize: '32rpx'
              }"
              class="flex-1"
              :active-style="{ color: '#FF5628', fontWeight: 600, paddingBottom: '20rpx' }"
              :inactive-style="{ color: '#333333', paddingBottom: '20rpx' }"
              :line-width="20"
              :line-height="4"
            ></u-tabs>
            <div class="absolute left-0 right-0 top-0 bottom-0 flex">
              <div v-for="(item, index) in tabList" :key="index" class="flex-1" @click="change({ index })"></div>
            </div>
          </div>
          <div class="flex items-center relative bottom-10" @click.stop="onJumpHistory">
            <img src="@cdn?6c6bd9f40acb" class="w-40 h-40" />
            <span class="text-#4E5969 text-24">升佣记录</span>
          </div>
        </div>
      </div>
    </div>
    <div class="pl-20 pr-20 pt-20" :class="[isShowStoreStatus ? '' : 'pt-30']">
      <showcase-card-item
        v-for="(item, index) in flowList"
        :key="index"
        v-model="selectList"
        :query-add-source="queryAddSource"
        :item="item"
        :index="index"
        :from-index="fromIndex"
        :is-from-page="isFromPage"
        :is-check-all="value"
        :current-dou-info="currentDouInfo"
        :no-select-list="noSelectList"
        :is-click-all-check-box="isClickAllCheckBox"
        @onReset="onResetList"
        @onHighCommission="onHighCommission"
        @onNoSelectGoods="onNoSelectGoods"
        @onNoDelSelectGoods="onNoDelSelectGoods"
        @onChangeIsClickAllCheckBox="
          (num) => {
            isClickAllCheckBox = num
          }
        "
        @onDelGoods="onDelGoods"
        @openComfirePopup="openComfirePopup"
      ></showcase-card-item>
      <u-loadmore
        v-if="!(flowList.length === 0 && loadStatus === 'nomore')"
        :margin-top="24"
        :status="loadStatus"
        icon-color="#FF5628"
        @loadmore="getListApi"
      ></u-loadmore>
      <no-data-card
        v-else
        :current="current"
        :current-dou-info="currentDouInfo"
        @onFuncAll="change({ index: 0 })"
        @onSuccess="onSuccessDouReset"
      ></no-data-card>
    </div>
    <div class="safe-area-padding">
      <div class="h-100"></div>
    </div>
    <div class="fixed bottom-0 left-0 right-0" style="z-index: 100">
      <div>
        <bottom-notice-popup ref="bottomNoticePopupRef"></bottom-notice-popup>
      </div>
      <div class="safe-area-padding bg-f relative">
        <div
          v-if="is_async"
          class="absolute z-100 -bottom-1 -left-1 -right-1 -top-4"
          style="background: rgb(255 255 255 / 70%)"
        ></div>
        <div
          class="flex align-items-center justify-content-space-between pt-10 pb-10 pl-30 pr-30"
          style="border-top: 1rpx solid #e3e4e5"
        >
          <div class="flex align-items-center w-260 flex-shrink-0" @click="onClickAllBox">
            <cx-a-checkbox
              :list="value"
              check-id="all"
              :width="34"
              :height="34"
              :border-line="4"
              background-color="#FF3433"
            ></cx-a-checkbox>
            <span class="fs28 font-weight-600 c333 ml24 nowrap"
              >全选({{ selectNumber }}/{{ pageInfo.total_count }})</span
            >
          </div>
          <div class="flex flex-direction-column align-items-center justify-content-center" @click="onDelete">
            <img src="@cdn?7e3bc0e8d390" class="w-36 h-36" />
            <div class="c333 fs-20 mt-5">删除</div>
          </div>
          <img v-if="selectNumber !== 1" src="@cdn?97d21f26f4ce" class="w-80 h-70" @click.stop="onToastMsg" />
          <div
            v-else
            class="flex flex-direction-column align-items-center justify-content-center w-80"
            @click="goTop"
          >
            <img src="@cdn?b1c25ca654c4" class="w-40 h-40" />
            <div class="c333 fs-20 mt-3">置顶</div>
          </div>
          <div class="relative">
            <div
              v-if="isRelease"
              class="absolute top-[-15px] right-[-5px] h-30 fs16 font-weight-600 cfff pl6 pr6 flex-center"
              style="
                z-index: 10;
                background: linear-gradient(101.34deg, #00d2b9 18.52%, #00efb6 85.93%);
                border-radius: 16rpx 16rpx 16rpx 6rpx;
              "
            >
              赚 ￥{{ selectMoney }}
            </div>
            <u-button
              type="primary"
              shape="circle"
              color="#FF5628"
              :disabled="false"
              :custom-style="{
                width: '210rpx',
                fontWeight: 500
              }"
              :throttle-time="500"
              @click="onFuncButton()"
            >
              <div v-if="is_async" class="flex items-center nowrap">
                <img src="@cdn?6e6d43b2a6dd" class="mr-4 h-28 w-28 animate-spin" />
                <span>换高佣中...</span>
              </div>
              <span v-else>一键升级</span>
            </u-button>
          </div>
        </div>
      </div>
    </div>
    <display-window-query-popup ref="displayWindowQueryPopupRef" @onQuery="onQuery"></display-window-query-popup>
    <auto-commison-popup ref="autoCommisonPopupRef"></auto-commison-popup>
    <add-dou-popup
      ref="addDouPopupRef"
      :z-index="10100"
      :need_updated_data="need_updated_data"
      @onSuccess="onSuccess"
    ></add-dou-popup>
    <code-popup ref="codePopupRef"></code-popup>
    <view-top ref="VT" :scroll-top="0"></view-top>
    <close-comfire-popup ref="closeComfirePopupRef" @needRefresh="needRefresh"></close-comfire-popup>
  </div>
</template>
<script>
import Vue from 'vue'
import CxACheckbox from './cpns/cxA-checkbox.vue'
import AddDouPopup from './cpns/add-dou-popup.vue'
import ShowcaseCardItem from './cpns/showcase-card-item.vue'
import {
  addStoreChangeAuthorV3,
  delStoreGoods,
  getStoreMergeList,
  onStoreTop,
  getAsyncRes
} from '../../services/module/store'
import { concat, eqBy, find, map, pluck, prop, reduce, remove, symmetricDifferenceWith, propEq } from 'ramda'
import NoDataCard from './cpns/no-data-card.vue'
import CodePopup from './cpns/code-popup.vue'
import { SOURCE_MINIPROGRAM_SHOWCASE_REPLACE, SOURCE_MINIPROGRAM_SHOWCASE_TOP } from '@/utils/const/add-source'
import { reportWxEvent, trackEvent } from '@/common/event'
import ViewTop from '../../components/common/view-top.vue'
import AutoCommisonPopup from './cpns/auto-commision-popup.vue'
import { mapGetters } from 'vuex'
import BottomNoticePopup from '@/pagesA/components/commission/bottom-notice-popup.vue'
import { getBlastConfig } from '@/services/module/user.js'
import DisplayWindowQueryPopup from './cpns/display-window-query-popup.vue'
import CloseComfirePopup from './cpns/close-comfire-popup.vue'
import timeout from '@/utils/timeout'
import { isRelease } from '@/utils/env'

function objectToUrlParams(obj) {
  const params = []
  for (const key in obj) {
    // eslint-disable-next-line no-prototype-builtins
    if (obj.hasOwnProperty(key)) {
      const value = obj[key]
      params.push(encodeURIComponent(key) + '=' + encodeURIComponent(value))
    }
  }
  return params.join('&')
}
export default {
  components: {
    CloseComfirePopup,
    DisplayWindowQueryPopup,
    BottomNoticePopup,
    AutoCommisonPopup,
    ViewTop,
    CodePopup,
    NoDataCard,
    ShowcaseCardItem,
    AddDouPopup,
    CxACheckbox
  },
  data() {
    return {
      search_str: '',
      showFocus: Vue.prototype.platform === 'windows',
      current: 1,
      value: [],
      pageInfo: {
        page: 1,
        size: 20,
        total_count: 0,
        total_page: 1
      },
      douIndoDetail: {},
      currentDouInfo: {
        info: {
          avatar_medium: require('@cdn?433a7b53d205'),
          nickname: isRelease ? '全部抖音号' : '请选择'
        }
      },
      flowList: [],
      loadStatus: 'loading',
      selectList: [],
      noSelectList: [],
      extendDouNum: {},
      isClickAllCheckBox: 1,
      isFromPage: '',
      fromIndex: '',
      need_updated_data: true,
      queryAddSource: null,
      channel_id: 0,
      options: {},
      formData: {
        order_status: undefined,
        msg_types: []
      },
      customBar: Vue.prototype.statusBar + 44,
      blastConfig: {},
      is_async: '',
      isRelease,
      isSubmit: false,
      hasAutoExecuted: false // 防止重复执行标记
    }
  },
  computed: {
    ...mapGetters('points', ['pointsToastPromise', 'pointsResolve']),
    isActiveQuery() {
      if (this.formData?.order_status || this.formData?.msg_types.length > 0) {
        return true
      }
      return false
    },
    isShowStoreStatus() {
      return this.blastConfig?.store_cos_ratio_status === 1
    },
    selectMoney() {
      if (this.value.length > 0) {
        return this.extendDouNum?.total_increase_commission
      }
      if (this.isClickAllCheckBox === 3) {
        const num =
          this.noSelectList
          |> map((i) => {
            return {
              numberCount: i.more_income * i.day30_order_num
            }
          })
          |> pluck('numberCount')
          |> reduce((a, b) => {
            return a + b
          }, 0)
        return Math.round((this.extendDouNum?.total_increase_commission - num) * 100) / 100
      } else {
        const num =
          this.selectList
          |> map((i) => {
            return {
              numberCount: i.more_income * i.day30_order_num
            }
          })
          |> pluck('numberCount')
          |> reduce((a, b) => {
            return a + b
          }, 0)
        return Math.round(num * 100) / 100
      }
    },
    tabList() {
      return [
        {
          name: `全部(${this.extendDouNum?.total_count ?? 0})`
        },
        {
          name: `可换高佣(${this.extendDouNum?.can_change_cx_count ?? 0})`
        }
      ]
    },
    selectNumber() {
      return this.value.length > 0
        ? this.pageInfo.total_count
        : this.isClickAllCheckBox === 3
        ? this.pageInfo.total_count - this.noSelectList.length
        : this.selectList.length
    },
    isXiaoJin() {
      return +this.queryAddSource == 96 || +this.channel_id == 10044
    },
    navbarTitle() {
      return this.isRelease ? '橱窗管理' : '管理中心'
    }
  },
  watch: {
    selectList(newVal) {
      if (newVal.length === 0 && this.flowList.length === 0) return
      if (
        (this.isClickAllCheckBox === 3
          ? this.pageInfo.total_count - this.noSelectList.length
          : this.selectList.length) === this.pageInfo.total_count
      ) {
        this.value = [
          {
            id: 'all'
          }
        ]
        return
      }
      if (newVal.length < this.flowList.length) {
        this.value = []
      } else {
        this.value = [
          {
            id: 'all'
          }
        ]
      }
    },
    noSelectList(newVal) {
      if (newVal.length === 0 && this.flowList.length === 0) return
      if (
        (this.isClickAllCheckBox === 3
          ? this.pageInfo.total_count - this.noSelectList.length
          : this.selectList.length) === this.pageInfo.total_count
      ) {
        this.value = [
          {
            id: 'all'
          }
        ]
      }
    }
  },
  onLoad(options) {
    this.options = options
    console.log(options, 'options')
    if (options?.product_id) {
      this.search_str = options?.product_id
    }
    if (options?.channel_id) {
      this.channel_id = options.channel_id
    }
    if (options?.isFromPage) {
      this.isFromPage = options?.isFromPage
    }
    if (options?.fromIndex || options?.from_index) {
      this.fromIndex = options?.fromIndex ?? options?.from_index
    }
    if (options?.queryAddSource) {
      this.queryAddSource = Number(options?.queryAddSource)
    }
    if (options?.isAllSelectGoods) {
      this.isClickAllCheckBox = 2
      this.value = [
        {
          id: 'all'
        }
      ]
    }
    if (options?.isSubmit === '1') {
      this.isSubmit = true
    }
    if (options?.isFromSuccess == 1) {
      this.current = 1
      trackEvent('ServiceNumberMessage', 'View', 'Noticeofchangingtohighercommission')
      reportWxEvent('servicenumbermessage_click_noticeofchangingtohighercommission')
    } else if (options?.isFromSuccess == 2) {
      this.current = 0
      trackEvent('ServiceNumberMessage', 'View', 'Automatichighcommissionsuccessfulnotification')
      reportWxEvent('servicenumbermessage_click_automatichighcommissionnotification')
    }
    this.getDouApiList(true, true)
    trackEvent('showcase', 'View', 'Windowmanagementpage')
    reportWxEvent('showcase_view_windowmanagementpage')
    if (this.isXiaoJin) {
      const pages = getCurrentPages()
      trackEvent('Wechat', 'Click', 'card', pages[0].$page.fullPath)
      reportWxEvent('wechat_click_card')
    }
  },
  onShow() {
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.backSuccessInfo) {
      const curPage = pages[pages.length - 1]
      const redirectPage = `/${curPage.route}?${objectToUrlParams(curPage.options)}`
      console.log(`redirect page:${redirectPage}`)
      uni.redirectTo({
        url: redirectPage
      })
    }
    this.getBlastConfig()
  },
  async onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.need_updated_data = false
    await this.getListApi()
    this.need_updated_data = true
  },
  async onPullDownRefresh() {
    if (this.loadStatus === 'loading') {
      uni.stopPullDownRefresh()
      return
    }
    this.need_updated_data = false
    await this.getDouApiList()
    await this.onResetList()
    uni.stopPullDownRefresh()
    this.need_updated_data = true
  },
  onShareAppMessage() {
    let queryStr = ''
    for (let k in this.options) {
      queryStr += `${k}=${this.options[k]}&`
    }
    return {
      title: '橱窗一键升佣，专享蝉选高佣权益',
      imageUrl: require('@cdn?793ecc6aae51'),
      path: `pagesA/displayWindow/newIndex${queryStr !== '' ? '?' + queryStr : ''}`
    }
    // return {
    //   title: '快测一测你橱窗的商品是不是最高佣！',
    //   imageUrl: require('@cdn?e0f934af9332'),
    //   path: `pagesA/displayWindow/generate?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    // }
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  methods: {
    onJumpHistory() {
      uni.navigateTo({
        url: '/pagesA/displayWindow/history'
      })
    },
    onQuery(formData) {
      this.formData = formData
      this.onResetData()
      this.getListApi()
    },
    onClickSelect() {
      if (this.loadStatus === 'loading') return
      this.$refs.displayWindowQueryPopupRef.onOpen(this.formData)
    },
    async getBlastConfig() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBlastConfig()
        this.blastConfig = data
      } catch (e) {
        console.log(e)
      }
    },
    getDouApiList(isFlashDouApi = false, isFirstDou = false) {
      this.$nextTick(() => {
        this.$refs.addDouPopupRef.getDouList().then((res) => {
          this.douIndoDetail = res ?? {}
          if (this.douIndoDetail?.author?.length === 1 && isFirstDou) {
            this.currentDouInfo = this.douIndoDetail?.author[0]
          }
          if ((this.douIndoDetail?.author ?? []).length === 0) {
            this.currentDouInfo = {
              info: {
                avatar_medium: require('@cdn?433a7b53d205'),
                nickname: isRelease ? '未授权抖音号' : '未授权达人号'
              }
            }
          }
          if (isFlashDouApi) {
            this.getListApi()
          }
        })
      })
    },
    search(value) {
      this.search_str = value
      this.onResetList()
    },
    change({ index }) {
      if (this.loadStatus === 'loading') return
      if (this.current === index) return
      this.current = index
      this.$nextTick(() => {
        this.onResetList()
      })
    },
    onSuccessDouReset() {
      this.getDouApiList(true, true)
    },
    onFuncButton() {
      if (this.isNoneSelectList()) return
      if (this.isXiaoJin) {
        trackEvent('xiaojin', 'Click', 'OneKeyForHigh')
        reportWxEvent('xiaojin_click_onekeyforhigh')
      }
      uni.showModal({
        content: '是否替换选中的橱窗商品',
        confirmColor: '#ff5628',
        success: async (res) => {
          if (res.confirm) {
            try {
              uni.showLoading({
                title: '替换中'
              })
              let res = {}
              let params = {}
              if (this.value.length > 0) {
                // 全选
                params = {
                  all: true,
                  access_ids: this.currentDouInfo?.access_id
                    ? [this.currentDouInfo?.access_id]
                    : this.douIndoDetail?.author |> pluck('access_id'),
                  search_str: this.search_str,
                  order_status: this.formData.order_status,
                  msg_types: this.formData.msg_type ? [this.formData.msg_type] : [],
                  add_source: this.queryAddSource ?? SOURCE_MINIPROGRAM_SHOWCASE_REPLACE,
                  from_index: this.fromIndex
                }
                res = await addStoreChangeAuthorV3({
                  check_type: 1,
                  can_async: 1,
                  ...params
                })
              } else {
                // 多选
                let arr = []
                if (this.isClickAllCheckBox === 3) {
                  this.noSelectList.forEach((it) => {
                    arr.push({
                      id: it.id,
                      product_id: it.product_id,
                      activity_url: it.cx_activity_url,
                      access_ids: it.authors |> pluck('access_id'),
                      authors: it.authors
                    })
                  })
                  params = {
                    all: true,
                    search_str: this.search_str,
                    order_status: this.formData.order_status,
                    msg_types: this.formData.msg_type ? [this.formData.msg_type] : [],
                    exclude_products: arr,
                    add_source: this.queryAddSource ?? SOURCE_MINIPROGRAM_SHOWCASE_REPLACE
                  }
                } else {
                  this.selectList.forEach((it) => {
                    arr.push({
                      id: it.id,
                      product_id: it.product_id,
                      activity_url: it.cx_activity_url,
                      access_ids: it.authors |> pluck('access_id'),
                      authors: it.authors
                    })
                  })
                  params = {
                    products: arr,
                    add_source: this.queryAddSource ?? SOURCE_MINIPROGRAM_SHOWCASE_REPLACE
                  }
                }
                res = await addStoreChangeAuthorV3({
                  check_type: 1,
                  can_async: 1,
                  ...params,
                  from_index: this.fromIndex
                })
              }
              const {
                data: { data, errCode, errMsg, msg }
              } = res
              if (errCode === 41005) {
                this.$refs.closeComfirePopupRef.onOpen(data?.targeted_cos_num, true, params)
                uni.hideLoading()
                return
              }
              if (errCode !== 0) {
                uni.showToast({
                  title: msg,
                  icon: 'none'
                })
                uni.hideLoading()
                return
              }
              uni.showToast({
                title: data?.add_fail_v2.length > 0 ? `${data?.add_fail_v2.length}个商品失败` : '替换成功',
                icon: 'none'
              })
              // uni.hideLoading()
              this.onOpenCommison()
              // this.onResetList()
              this.getResetButtonApi()
              trackEvent('showcase', 'Click', 'Batchreplacementofhighcommission')
              reportWxEvent('showcase_click_batchreplacementofhighcommission')
            } catch (e) {
              console.log(e)
            }
          }
        }
      })
    },
    needRefresh() {
      this.onOpenCommison()
      this.getResetButtonApi()
    },
    async getResetButtonApi() {
      let isRequest = 1
      let time = 500
      if (this.selectNumber <= 20 && this.selectNumber > 10) {
        time = 1000
      } else if (this.selectNumber > 20) {
        const t = Math.round(this.selectNumber / 20) * 1000
        time = t > 6000 ? 6000 : t
      }
      this.onResetList()
      setTimeout(() => {
        isRequest++
        uni.hideLoading()
      }, time)
      // const {
      //   data: { data, errCode, errMsg }
      // } = await getStoreMergeList({
      //   access_id: this.currentDouInfo?.access_id ? [this.currentDouInfo?.access_id ?? 0] : [],
      //   search_str: this.search_str,
      //   order_status: this.formData.order_status,
      //   msg_types: [this.formData.msg_type],
      //   is_replaceable: this.current === 1 ? 2 : 1,
      //   need_updated_data: true,
      //   page: 1,
      //   size: 20
      // })
      // isRequest++
      // if (isRequest === 2) {
      //   this.extendDouNum = data?.extend
      //   this.flowList = data.list
      // }
    },
    onClickDou() {
      if (this.loadStatus === 'loading') return
      this.$refs.addDouPopupRef.onOpen(this.currentDouInfo)
    },
    async getListApi() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id: this.currentDouInfo?.access_id ? [this.currentDouInfo?.access_id ?? 0] : [],
          search_str: this.search_str,
          is_replaceable: this.current === 1 ? 2 : 1,
          need_updated_data: this.need_updated_data,
          ...this.formData,
          ...this.pageInfo
        })
        this.is_async = data?.extend?.async_uuid
        this.extendDouNum = data?.extend
        this.flowList = data.list |> concat(this.flowList)
        this.pageInfo = data.page_info
        if (this.is_async) {
          this.onCheckAsyncGoods()
        }
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++

        // 在数据加载完成后检查是否需要自动执行一键换高佣
        if (this.pageInfo.page === 2) {
          // 首次加载完成
          this.checkAndAutoExecute()
        }
      }
    },
    onSuccess(data) {
      this.currentDouInfo = data
      this.onResetList()
    },
    onResetData() {
      this.pageInfo = {
        page: 1,
        size: 20,
        total_count: 0,
        total_page: 1
      }
      this.flowList = []
      this.selectList = []
      this.value = []
      this.isClickAllCheckBox = 1
    },
    onResetList(isFormChangeStore = false, isNeedUpdated = false) {
      // this.need_updated_data = isNeedUpdated
      if (isFormChangeStore) {
        this.$refs.bottomNoticePopupRef?.getUswitchConfigApi()
      }
      this.onResetData()
      this.getDouApiList()
      this.getListApi()
    },
    onHighCommission() {
      this.$refs.codePopupRef.onOpen()
    },
    onNoSelectGoods(item) {
      this.value = []
      this.noSelectList.push(item)
    },
    onNoDelSelectGoods({ product_id, id }) {
      const idx = this.noSelectList |> pluck('id')
      this.noSelectList = this.noSelectList |> remove(idx.indexOf(id), 1)
    },
    onClickAllBox() {
      trackEvent('showcase', 'Click', 'SelectAll')
      reportWxEvent('showcase_click_selectall')
      if (this.value.length > 0) {
        this.isClickAllCheckBox = 1
        this.value = []
        this.selectList = []
      } else {
        this.isClickAllCheckBox = 2
        this.noSelectList = []
        this.value = [
          {
            product_id: 'all'
          }
        ]
        this.selectList = this.flowList
      }
    },
    // 置顶
    async goTop() {
      if (this.isNoneSelectList()) return
      uni.showModal({
        content: '是否将勾选商品置顶',
        confirmColor: '#ff5628',
        success: async (res) => {
          if (res.confirm) {
            try {
              let arr = []
              let queryParams = {}
              if (this.isClickAllCheckBox === 3) {
                const eqA = eqBy(prop('id'))
                const ls = symmetricDifferenceWith(eqA, this.flowList, this.noSelectList)
                queryParams = {
                  products: [
                    {
                      product_id: ls[0]?.product_id,
                      access_ids: ls[0]?.authors |> pluck('access_id')
                    }
                  ],
                  add_source: this.queryAddSource ?? SOURCE_MINIPROGRAM_SHOWCASE_TOP
                }
              } else if (this.isClickAllCheckBox === 2 && this.flowList.length === 1) {
                queryParams = {
                  products: [
                    {
                      product_id: this.flowList[0]?.product_id,
                      access_ids: this.flowList[0]?.authors |> pluck('access_id')
                    }
                  ],
                  add_source: this.queryAddSource ?? SOURCE_MINIPROGRAM_SHOWCASE_TOP
                }
              } else {
                this.selectList.forEach((it) => {
                  arr.push({
                    product_id: it.product_id,
                    access_ids: it.authors |> pluck('access_id')
                  })
                })
                queryParams = {
                  products: arr,
                  add_source: this.queryAddSource ?? SOURCE_MINIPROGRAM_SHOWCASE_TOP
                }
              }
              const {
                data: { data, errCode, msg }
              } = await onStoreTop(queryParams)
              if (errCode !== 0) {
                uni.showToast({
                  title: msg,
                  icon: 'none'
                })
                return
              }
              uni.showToast({
                title: '置顶成功',
                icon: 'none'
              })
              this.need_updated_data = true
              this.onResetList()
              trackEvent('showcase', 'Click', 'BatchTopping')
              reportWxEvent('showcase_click_batchtopping')
            } catch (e) {
              console.log(e)
            }
          }
        }
      })
    },
    // 删除
    async onDelete() {
      if (this.isNoneSelectList()) return
      uni.showModal({
        content: '是否删除选中的橱窗商品',
        confirmColor: '#ff5628',
        success: async (res) => {
          if (res.confirm) {
            try {
              uni.showLoading({ title: '删除中' })
              let res = {}
              if (this.value.length > 0) {
                let arr = []
                this.selectList.forEach((it) => {
                  arr.push({
                    product_id: it.product_id,
                    access_ids: it.authors |> pluck('access_id')
                  })
                })
                res = await delStoreGoods({
                  access_id: this.currentDouInfo?.access_id ? this.currentDouInfo?.access_id : 0,
                  all: true,
                  is_replaceable: this.current === 1 ? 2 : 0,
                  search_str: this.search_str,
                  ...this.formData
                })
              } else {
                let arr = []
                let queryParams = {}
                if (this.isClickAllCheckBox === 3) {
                  this.noSelectList.forEach((it) => {
                    arr.push({
                      product_id: it.product_id,
                      access_ids: it.authors |> pluck('access_id'),
                      promotion_id: it.promotion_id
                    })
                  })
                  queryParams = {
                    all: true,
                    is_replaceable: this.current === 1 ? 2 : 0,
                    search_str: this.search_str,
                    ...this.formData,
                    exclude_products: arr,
                    access_id: this.currentDouInfo?.access_id ? this.currentDouInfo?.access_id : 0
                  }
                } else {
                  this.selectList.forEach((it) => {
                    arr.push({
                      product_id: it.product_id,
                      access_ids: it.authors |> pluck('access_id'),
                      promotion_id: it.promotion_id
                    })
                  })
                  queryParams = {
                    products: arr
                  }
                }
                res = await delStoreGoods(queryParams)
              }
              const {
                data: { data, errCode, msg }
              } = res
              if (errCode !== 0) {
                uni.showToast({
                  title: msg,
                  icon: 'none'
                })
                setTimeout(() => {
                  uni.hideLoading()
                  this.onResetList()
                }, 1000)
                return
              }
              uni.showToast({
                title: '删除成功',
                icon: 'none'
              })
              setTimeout(() => {
                uni.hideLoading()
                this.onResetList()
              }, 500)
              trackEvent('showcase', 'Click', 'Batchdeletion')
              reportWxEvent('showcase_click_batchdeletion')
            } catch (e) {
              console.log(e)
            }
          }
        }
      })
    },
    isNoneSelectList() {
      if (this.selectNumber === 0) {
        uni.showToast({
          title: '请先勾选商品后继续',
          icon: 'none'
        })
        return true
      }
      return false
    },
    onToastMsg() {
      uni.showToast({
        title: '只能置顶1个商品',
        icon: 'none'
      })
    },
    openComfirePopup(targeted_cos_num = 0, isMutiple = false, params = {}) {
      this.$refs.closeComfirePopupRef.onOpen(targeted_cos_num, isMutiple, params)
    },
    onDelGoods({ product_id }) {
      this.onOpenCommison()
      // this.$refs.bottomNoticePopupRef?.getUswitchConfigApi()
      this.getResetButtonApi()
      // const idx = this.flowList |> pluck('product_id')
      // this.flowList = this.flowList |> remove(idx.indexOf(product_id), 1)
      // --this.douIndoDetail.can_improve_product_count
    },
    onPageScroll(top) {
      this.$refs.VT.topData(top.scrollTop)
    },
    async onOpenCommison() {
      if (this.pointsToastPromise) await this.pointsToastPromise
      this.$refs.autoCommisonPopupRef.onOpen()
    },
    async onCheckAsyncGoods() {
      try {
        if (!this.is_async) return
        const {
          data: { data, errCode, errMsg }
        } = await getAsyncRes({
          uuid: this.is_async
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        if (data?.status === 2) {
          this.is_async = ''
          return
        }
        await timeout(5000)
        await this.onCheckAsyncGoods()
      } catch (e) {
        console.log(e)
      }
    },
    // 检查是否需要自动执行一键换高佣
    checkAndAutoExecute() {
      if (
        this.isSubmit &&
        this.value.length > 0 &&
        !this.hasAutoExecuted &&
        this.loadStatus !== 'loading' &&
        this.selectNumber > 0
      ) {
        this.hasAutoExecuted = true
        this.$nextTick(() => {
          setTimeout(() => {
            this.onFuncButton()
          }, 2000)
        })
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
