<template>
  <div class="page safe-area-inset-bottom">
    <!--搜索框-->
    <view
      style="position: sticky; top: 0; z-index: 999; height: 110rpx"
      class="flex align-items-center pl24 pr24 bg-f"
    >
      <u-search
        v-model="keyword"
        action-text="搜索"
        height="80rpx"
        placeholder="搜索您想要的商品"
        style="width: 100%"
        disabled
        @click="search"
        @custom="search"
      ></u-search>
    </view>
    <div>
      <div class="pt24 pb6 bg-f">
        <!--推品官-->
        <div class="ml24 mr24 dad pt30 pl32 pb30 flex" @longtap="onCopyShareAppMessage">
          <img
            v-if="ins_mp_avatar.length"
            :src="ins_mp_avatar"
            style="width: 102rpx; height: 102rpx"
            class="br50p"
          />
          <img v-else src="@cdn?076434eba526" style="width: 102rpx; height: 102rpx" />
          <div class="flex flex-direction-column pl14">
            <div class="font-weight-600 cfff fs32 mt4">
              专属选品官<template v-if="ins_mp_nickname.length">@</template>{{ ins_mp_nickname }}
            </div>
            <div class="flex mt8 align-items-center">
              <div class="cfff fs28 font-weight-400">蝉选</div>
              <div
                class="cfff fs20 pt12 pb12 pl16 pr16 ml16 br28"
                style="border: 2rpx solid rgb(255 255 255 / 50%)"
              >
                抖音V5团长
              </div>
            </div>
          </div>
        </div>
      </div>
      <!--筛选-->
      <div>
        <view id="content-wrap" class="relative pl10 pr80 bg-f bar-tab">
          <u-tabs
            key-name="cat_name"
            :list="tabList"
            :duration="200"
            :current="current"
            line-color="#FF5628"
            inactive-color="#333333"
            :height="90"
            @change="change"
          ></u-tabs>
          <image
            :src="require('@cdn?ab86fc98d17e')"
            style="position: absolute; top: 27%; right: 24rpx; width: 36rpx; height: 36rpx"
            @click="onNavCategory"
          ></image>
          <view v-if="showDrop" class="drop-down"> </view>
        </view>
      </div>
      <sort
        :type-list="typeList"
        :index-type="indexType"
        show-new-index
        @onClickType="onClickType"
        @selectColor="selectColor"
      />
      <div
        v-if="is_show_authorization"
        class="c999 fs24 flex justify-content-center align-items-center mt40"
        style="width: 700rpx"
      >
        想要专属定制属于你的高佣商品，
        <div class="cff5110 flex align-items-center" @click="onDonPopup">
          前往授权
          <u-icon name="arrow-right" class="fs18 cff5110"></u-icon>
        </div>
      </div>
      <div class="pl24 pr24">
        <template v-if="loading">
          <div class="flex justify-content-center align-items-center">
            <u-loading-icon mode="circle" color="#FF7752"></u-loading-icon>
          </div>
        </template>
        <template v-else>
          <goods-item
            v-for="item in palletList"
            :key="item.id"
            :source_position="source_position"
            :shop-item="item"
            @copy="onCopyFromInStool"
            @addWindow="addUser"
            @takeSample="takeSample"
            @onClickDetail="onClickDetail"
            @fav="onFav"
          />
          <div class="c999 fs24 flex justify-content-center align-items-center mt40 mb100" style="width: 700rpx">
            没有看到合适的商品，
            <div class="cff5110 flex align-items-center" @click="gotoLibrary">
              前往选品库
              <u-icon name="arrow-right" class="fs18 cff5110"></u-icon>
            </div>
          </div>
        </template>
      </div>
    </div>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      is-request-visted
      :issuing_position="SOURCE_MINIPROGRAM_INSTOOL_PALLET_ADD"
      :from_index="fromIndex"
      :cmm_userid="media_user_id"
      :pallet_id="pallet_id"
      :add_source="25"
    />
    <AuthDouPopup ref="authDouPopup" @success="onSuccess" />
    <CustomerServicePopup ref="customerServicePopup" />
    <sku ref="sku" :can-sample="canSample" />
  </div>
</template>

<script>
import { cmmRoutes } from '@/routes'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import { getPalletList, media_mp_info, record_visited } from '@/services/module/instool/goods'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import { myCache } from '@/utils/storage'
import { mapGetters } from 'vuex'
import GoodsItem from '@/pagesA/pallet/components/goods-item'
import { applyCheck } from '@/services/module/takeSample'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import Sku from '@/components/take-sample/sku'
import { doukeSharelink } from '@/services/module/douke'
import {
  SOURCE_MINIPROGRAM_INSTOOL_PALLET_ADD,
  SOURCE_MINIPROGRAM_INSTOOL_PALLET_COPY,
  SOURCE_PALLET_COPY
} from '@/utils/const/add-source'
import { FROMINDEX_PALLET } from '@/utils/const/from-index'
import { getCommonUc } from '@/services/module/product'
import { recordVisited } from '@/common/behavior'
import store from '@/store'
import { reportWxEvent, trackEvent } from '@/common/event'
import { addFav, delFav } from '@/services/module/collect'
import { findIndex, pluck, propEq } from 'ramda'
import { getSubQcl } from '@/services/module/column'
import Sort from '@/pagesA/selectGoods/components/sort'
import { copyToClipboard, lastPageRoute } from '@/utils/tools'
import { SOURCE_POSITION_PALLET_DETAIL_TO_DETAIL } from '@/utils/source-point/const'
import { isRelease } from '@/utils/env'

export default {
  name: 'Pallet',
  components: { Sort, Sku, CustomerServicePopup, GoodsItem, DouShowcasePopup, AuthDouPopup },
  data() {
    return {
      pageQuery: {},
      SOURCE_MINIPROGRAM_INSTOOL_PALLET_ADD,
      SOURCE_MINIPROGRAM_INSTOOL_PALLET_COPY,
      pallet_id: 1,
      palletList: [],
      is_show_authorization: false,
      fromIndex: FROMINDEX_PALLET,
      keyword: '',
      ins_mp_nickname: '',
      ins_mp_avatar: '',
      canSample: false,
      linkInfo: '',
      media_user_id: '',
      loading: false,
      tabList: [],
      current: 0,
      showDrop: false,
      indexType: 0,
      //params
      sort_column: 'base_score',
      order_by: 'desc',
      selectedCategory: '',
      second_category: '',
      sortIndex: true,
      source_position: ''
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    typeList() {
      const typeList = [
        {
          title: '综合',
          sort_column: 'base_score',
          need_sort: false
        },
        {
          title: '7日销量',
          sort_column: 'order_count',
          need_sort: true
        },
        {
          title: '佣金率',
          sort_column: 'activity_cos_ratio',
          need_sort: true
        },
        {
          title: '佣金',
          sort_column: 'activity_cos_fee',
          need_sort: true
        },
        {
          title: '到手价',
          sort_column: 'activity_price',
          need_sort: true
        }
      ]
      //如果是需要以一天来排序的
      if (this.isSortByOneDay) {
        typeList[1] = {
          title: '昨日销量',
          sort_column: 'day_order_count',
          need_sort: true
        }
      }
      return typeList
    }
  },
  async onLoad(query) {
    this.source_position = query.source_position || ''
    this.pageQuery = query
    //监听从二级分类页面传来的消息
    uni.$on('handleQueryBySubCategory', (p) => {
      const index = this.tabList |> findIndex(propEq('cat_name', p.c1.id))
      this.second_category = p?.c2?.id ?? ''
      this.change({ index }, true)
    })
    this.getType()
    store.dispatch('user/changeInstool', false) // 初始化团长参数
    this.media_user_id = query.media_id
    this.pallet_id = +query.pallet_id
    // this.reportMsg()
    this.getMpInfo()
    await this.getData()
    myCache('user_id', this.media_user_id, 60 * 30 * 2 * 24 * 3600)
    recordVisited({
      related_type: 2,
      action: 1,
      author_id: '',
      related_id: this.pallet_id.toString(),
      related_help_id: this.pallet_id.toString(),
      media_user_id: Number(this.media_user_id)
    })
  },
  onShow() {
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.backSuccessInfo) {
      // this.reportMsg()
      this.getMpInfo()
      this.getData()
      // #ifdef MP-WEIXIN
      page.setData({
        backSuccessInfo: false
      })
      // #endif
    }
  },
  methods: {
    onCopyShareAppMessage() {
      const query = Object.keys(this.pageQuery)
        .map((key) => key + '=' + this.pageQuery[key])
        .join('&')

      const path = `${uni.$u.page()}?${query}`
      console.log(path)
      copyToClipboard(path, '已复制当前页面路径')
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
    onClickType(item, index) {
      if (this.indexType === index) {
        this.sortIndex = !this.sortIndex
      }
      this.indexType = index
      this.sort_column = item.sort_column
      this.order_by = do {
        if (!item.need_sort) {
          ;('desc')
        } else {
          this.sortIndex ? 'desc' : 'asc'
        }
      }
      this.getData()
    },
    initPage() {
      this.palletList = []
    },
    // tabs通知swiper切换
    change(item, isFromCategory = false) {
      const { index } = item
      //如果不是从上二级类目页面回来的，则需要清空second_category
      if (!isFromCategory) {
        this.second_category = ''
      }
      this.minHeight = '0rpx'
      if (index === 0) {
        this.selectedCategory = ''
      } else {
        this.selectedCategory = this.tabList[index].cat_name ?? ''
      }
      // 初始化排序参数
      this.sort_column = 'base_score'
      this.order_by = 'desc'
      this.current = index
      this.initPage()
      this.getData()
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
      trackEvent('首页-分类', '点击', this.selectedCategory)
    },
    //点击跳转三级类目页面
    onNavCategory() {
      cmmRoutes.nav2_category(this.selectedCategory, this.second_category, JSON.stringify(this.tabList))
    },
    // 获取类目数据
    async getType(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getSubQcl()
        this.tabList = data
        this.tabList.unshift({ id: '', cat_name: '全部', sub_categories: [] })
        if (label) {
          let index = this.tabList |> findIndex(propEq('cat_name', label))
          this.selectedCategory = this.tabList[index]?.cat_name
          if (index === -1) {
            this.tabList.forEach((item, idx) => {
              item.sub_categories.forEach((val) => {
                if (val.cat_name == label) {
                  index = idx
                  this.selectedCategory = item.cat_name
                  this.second_category = val.cat_name
                }
              })
            })
          }
          this.change({ index }, true)
        }
      } catch (e) {
        console.log(e)
      }
    },
    async onFav(item) {
      const { product_id } = item
      if (item.is_fav) {
        wx.showModal({
          content: '是否取消收藏',
          confirmColor: '#ff7752',
          success: async (res) => {
            if (res.confirm) {
              trackEvent('货盘', '点击', '取消收藏', '', {
                product_info: {
                  product_id: item.product_id,
                  activity_id: item.activity_id,
                  match_id: item.match_id
                }
              })
              try {
                const {
                  data: { data, errCode, errMsg }
                } = await delFav({
                  product_id
                })
                if (errCode !== 0) {
                  uni.showToast({
                    title: errMsg,
                    icon: 'none'
                  })
                  return
                }
                uni.showToast({
                  title: '取消收藏成功',
                  icon: 'none'
                })
              } catch (e) {
                console.log(e)
              } finally {
                this.getData(false)
              }
            }
          }
        })
      } else {
        reportWxEvent('recommend_collection')
        trackEvent('货盘', '点击', '收藏', '', {
          product_info: {
            product_id: item.product_id,
            activity_id: item.activity_id,
            match_id: item.match_id
          }
        })
        recordVisited({
          related_type: 1,
          action: 5,
          author_id: '',
          related_id: product_id,
          related_help_id: this.pallet_id.toString(),
          media_user_id: Number(this.media_user_id)
        })
        try {
          const {
            data: { data, errCode, errMsg }
          } = await addFav({
            product_id
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: '收藏成功',
            icon: 'none'
          })
        } catch (e) {
          console.log(e)
        } finally {
          this.getData(false)
        }
      }
    },
    onClickDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: this.fromIndex,
          isVisited: 1,
          source_position: SOURCE_POSITION_PALLET_DETAIL_TO_DETAIL
        },
        {
          cover: item.cover ?? '',
          user_id: this.media_user_id,
          pallet_id: this.pallet_id
        }
      )
    },
    reportMsg() {
      record_visited({
        related_type: 2, //货盘
        related_id: this.pallet_id + '',
        media_user_id: this.media_user_id
      })
    },
    search() {
      cmmRoutes.nav2_query()
    },
    addUser(item) {
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return
      }
      item.media_user_id = this.media_user_id
      trackEvent(
        'PushPallet',
        'Click',
        'AddShowcase',
        JSON.stringify({
          refer_url: lastPageRoute(),
          match_id: item?.match_ids,
          product_id: item?.product_id,
          product_label: item?.tag_list ?? [] |> pluck('name')
        })
      )
      this.$refs.douShowcasePopup.onOpen([item])
    },
    async onCopyFromInStool({ detail_url, product_id, match_id }) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getCommonUc({
          product_url: detail_url,
          from_index: this.fromIndex,
          add_source: SOURCE_PALLET_COPY,
          user_id: this.media_user_id,
          match_id
        })
        if (errCode === 0) {
          uni.setClipboardData({
            data: data.product_url,
            success: function () {
              uni.showToast({
                title: '复制成功，前往抖音App-商品橱窗-黏贴搜索',
                icon: 'none',
                duration: 3000
              })
            },
            fail: function () {
              uni.showToast({
                title: '复制失败',
                icon: 'none'
              })
            }
          })
          recordVisited({
            related_type: 1,
            action: 3,
            author_id: '',
            related_id: product_id,
            related_help_id: this.pallet_id.toString(),
            media_user_id: Number(this.media_user_id)
          })
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      }
    },
    async getData(loading = true) {
      await this.getPalletList(loading)
    },
    gotoLibrary() {
      cmmRoutes.switchTab_index()
    },
    onDonPopup() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getData()
    },
    async getPalletList(loading = true) {
      try {
        this.loading = loading
        const {
          data: { data, code, message }
        } = await getPalletList({
          pallet_id: this.pallet_id,
          sort_column: this.sort_column,
          order_by: this.order_by,
          category: this.selectedCategory,
          second_category: this.second_category
        })
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'none'
          })
          return
        }
        console.log('getData', data)
        this.palletList = data?.list ?? []
        this.is_show_authorization = data?.is_show_authorization ?? true
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async getMpInfo() {
      try {
        const {
          data: { data, message, code }
        } = await media_mp_info(this.media_user_id)
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'none'
          })
          return
        }
        console.log('ins_mp_nickname', data?.ins_mp_nickname)
        this.ins_mp_nickname = data?.ins_mp_nickname ?? ''
        this.ins_mp_avatar = data?.ins_mp_avatar ?? ''
      } catch (e) {
        console.log(e)
      }
    },
    onOpenCustomerService() {
      this.$refs.customerServicePopup.onOpen({
        title: '',
        img: require('@cdn?0c1b6d67610d'),
        desc: '该商品是公开商品暂不支持线上领样\n联系我们获得更高佣金'
      })
    },
    async takeSample(item, canSample) {
      if (item.jx_status !== 2) {
        this.onOpenCustomerService()
      }
      this.canSample = canSample
      const { product_id } = item
      try {
        if (this.canSample) {
          const {
            data: { data, errCode, errMsg }
          } = await applyCheck({ product_id })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none',
              duration: 3000
            })
          }
          item.pallet_id = this.pallet_id
          item.media_user_id = this.media_user_id
          await this.$refs.sku.onOpen(item)
        } else {
          const f = await this.getApiLink(item)
          if (!f) return
          const obj = {
            dataInfo: item,
            linkInfo: this.linkInfo,
            pallet_id: this.pallet_id,
            media_user_id: this.media_user_id
          }
          cmmRoutes.nav2_shareEarn(obj)
        }
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    async getApiLink(item) {
      console.log('buySample getApiLink')
      try {
        const {
          data: { data, errMsg, errCode }
        } = await doukeSharelink({
          product_url: item.detail_url,
          type: 1
        })
        console.log('doukeSharelink', data)
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return false
        }
        this.linkInfo = data
        return true
      } catch (e) {
        console.log(e)
        return false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.page {
  width: 100%;
  min-height: 100vh;
  background: #f5f5f5;

  .dad {
    background: #ff4d71;
    border-radius: 24rpx;
  }
}
</style>
