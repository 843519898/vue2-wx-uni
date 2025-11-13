<template>
  <div class="page-background-F5F5F5">
    <!--tabs栏-->
    <u-sticky bg-color="#fff" :offset-top="0">
      <u-tabs
        :duration="200"
        :list="navKey === 0 ? showTabItem1 : showTabItem2"
        :current="current"
        :font-size="14"
        :height="45"
        line-color="#FF5628"
        :active-style="{
          color: '#FF5628',
          fontWeight: 'bold'
        }"
        @change="onChange"
      />
    </u-sticky>
    <!--    <view class="sticky relative" :style="{'top': customBar}">-->
    <!--      <u-tabs :list="navKey === 0 ? tabItem1 : tabItem2" :is-scroll="navKey === 0" :current="current" @change="onChange"-->
    <!--              :height="40"-->
    <!--              :font-size="14"-->
    <!--              :activeStyle="{-->
    <!--            color: '#FF5628',-->
    <!--            fontWeight: 'bold'-->
    <!--        }"-->
    <!--              inactive-color="#333333" active-color="#FF7752" font-size="28"-->
    <!--              bar-height="8"-->
    <!--              bar-width="60"-->
    <!--              :duration="0.2"-->
    <!--      ></u-tabs>-->
    <!--    </view>-->
    <!--领样列表-->
    <view class="relative p24" :style="{ background: '#f5f5f5' }">
      <div v-if="navKey === 0">
        <view
          v-for="(item, index) in sampleList"
          :key="index"
          class="samples-box flex flex-direction-column"
          @click="onDetail(item)"
        >
          <view class="flex align-items-center justify-content-space-between">
            <view v-if="hasPath(['shop', 'shop_name'], item)" class="flex align-items-center">
              <u--image
                width="40rpx"
                height="40rpx"
                :src="path(['shop', 'shop_icon'], item)"
                lazy-load
                radius="50%"
              ></u--image>
              <view class="ml8 c333 fs24">{{
                hasPath(['shop', 'shop_name'], item) ? item.shop.shop_name : '--'
              }}</view>
            </view>
            <view :class="['fs24', isDeliveryStatus(path(['list_status'], item), 'cssText')]">{{
              isDeliveryStatus(path(['list_status'], item), 'text')
            }}</view>
          </view>
          <view class="mt24 flex">
            <u--image
              width="160rpx"
              height="160rpx"
              :src="path(['goods', 'cover'], item)"
              lazy-load
              radius="8px"
            ></u--image>
            <view class="ml24" style="width: 469rpx">
              <view class="w100p ellipsis" style="height: 40rpx">{{
                hasPath(['goods', 'title'], item) ? item.goods.title : '--'
              }}</view>
              <view class="flex justify-content-space-between mt8 c999 fs24" style="height: 33rpx">
                <view class="ellipsis" style="width: 370rpx"
                  >规格：{{ isSku(path(['apply_good', 'spec'], item)) }}</view
                >
                <view>x{{ hasPath(['apply_good', 'num'], item) ? item.apply_good.num : '--' }}</view>
              </view>
              <view class="flex align-items-baseline mt35">
                <view class="num-font cf03924">
                  <text class="fs28">￥</text>
                  <text class="fs36">{{
                    hasPath(['goods', 'price_trans'], item)
                      ? isShowSensitivePrice
                        ? item.goods.price_trans
                        : '??.?'
                      : '--'
                  }}</text>
                </view>
              </view>
            </view>
          </view>
          <view>
            <view class="c999 fs24 ellipsis mt24 flex align-items-center justify-content-space-between">
              <text class="c333">{{ hasPath(['order_id'], item) ? '订单号' : '申请时间' }}</text>
              <view class="flex align-items-center">
                {{
                  hasPath(['order_id'], item)
                    ? item.order_id
                    : formatTime(path(['apply_good', 'created_at'], item), 'MM-DD HH:mm')
                }}
                <image
                  v-if="hasPath(['order_id'], item)"
                  :src="require('@cdn?c74b8961aeb9')"
                  style="width: 28rpx; height: 28rpx"
                  class="ml16"
                  @click="copyToClipboard(item.order_id)"
                />
              </view>
            </view>
            <view class="flex mt24" style="float: right">
              <view
                v-if="path(['list_status'], item) === 4"
                class="flex justify-content-center align-items-center br43 cx-border-3 cff7752 fs24"
                style="width: 160rpx; height: 72rpx"
                @click.stop="showWorkRequire"
                >作业要求</view
              >
              <view
                class="flex justify-content-center align-items-center br43 cx-border-2 c666 font-weight-600 fs28 ml16"
                style="width: 222rpx; height: 72rpx"
                @click.stop="onCopylink(item)"
                >复制高佣链接</view
              >
              <view
                class="flex justify-content-center align-items-center br43 cfff fs28 bg-FF5628 ml16 font-weight-600"
                style="width: 160rpx; height: 72rpx"
                @click.stop="addUser(item)"
                >添加橱窗</view
              >
            </view>
          </view>
        </view>
        <NoDataCom v-if="!loading && sampleList.length === 0" class="relative" :style="{ top: customBar }" />
      </div>
      <div v-else>
        <money-sample-item
          v-for="item in buyList"
          :key="item.order_id"
          :item="item"
          @onCopylink="onCopylink"
          @addUser="addUser"
        ></money-sample-item>
        <NoDataCom v-if="!loading && buyList.length === 0" class="relative" :style="{ top: customBar }" />
      </div>
    </view>
    <view
      v-if="loading"
      class="w100p flex align-items-center justify-content-center pt10 relative"
      :style="{ top: customBar }"
    >
      <u-loading-icon color="#FF7752"></u-loading-icon>
      <text style="color: #606266">正加载中...</text>
    </view>
    <work-require ref="workRequire" />
    <CustomerServicePopup ref="customerServicePopup" />
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :add_source="SOURCE_MINIPROGRAM_FREE_SAMPLE_SHOWCASE_ADD"
      @success="addShowcaseOK"
    />
    <showcase-result-popup ref="showcaseResultPopup" />
    <code-sample-popup ref="codeSamplePopup"></code-sample-popup>
    <copy-Link-popup ref="copyLinkPopupRef"></copy-Link-popup>
    <back-app></back-app>
  </div>
</template>

<script>
import { hasPath, join, map, path } from 'ramda'
import { it } from 'partial-application.macro'
import { copyToClipboard, formatTime } from '@/utils/tools'
import NoDataCom from '@/components/common/no-data-com'
import { cmmRoutes } from '@/routes'
import Vue from 'vue'
import {
  getCbList,
  getCbListCount,
  getSampleList,
  getSampleListCount,
  payCode,
  payPolling
} from '@/services/module/takeSample'
import { getCommonUc } from '@/services/module/product'
import WorkRequire from './cpns/workRequire'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import showcaseResultPopup from '@/components/common/showcase-result-popup'
import { mapGetters } from 'vuex'
import { myCache } from '@/utils/storage'
import timeout from '@/utils/timeout'
import CodeSamplePopup from '../../components/take-sample/code-sample-popup.vue'
import {
  SAMPLE_SOURCE_COPY_LINK,
  SOURCE_MINIPROGRAM_FREE_SAMPLE_SHOWCASE_ADD
} from '../../../utils/const/add-source'
import MoneySampleItem from './components/money-sample-item'
import CopyLinkPopup from '../../../components/dy-link/copy-link-popup.vue'

export default {
  components: {
    CopyLinkPopup,
    MoneySampleItem,
    CodeSamplePopup,
    DouShowcasePopup,
    CustomerServicePopup,
    WorkRequire,
    NoDataCom,
    showcaseResultPopup
  },

  data() {
    return {
      tabbarHeight: Vue.prototype.customBar,
      statusHeight: Vue.prototype.statusBar,
      SOURCE_MINIPROGRAM_FREE_SAMPLE_SHOWCASE_ADD,
      customBar: Vue.prototype.customBar + Vue.prototype.statusBar - 1 + 'px',
      navKey: 0,
      navList: [
        {
          key: 0,
          name: '免费领样'
        },
        {
          key: 1,
          name: '成本购样'
        }
      ],
      current: 0,
      sampleList: [],
      buyList: [],
      loading: false,
      platform: uni.getSystemInfoSync().platform,
      cancelPopup: false,
      confirmPopup: false,
      confirmGetItem: {},
      tabItem1: [
        {
          name: '全部',
          id: '1',
          prop: 'all_num',
          count: 0
        },
        {
          name: '待审核',
          id: '7',
          prop: 'dsh_num',
          count: 0
        },
        {
          name: '待发货',
          id: '2',
          prop: 'dfh_num',
          count: 0
        },
        {
          name: '快递中',
          id: '3',
          prop: 'kdz_num',
          count: 0
        },
        {
          name: '待交作业',
          id: '4',
          prop: 'dtj_num',
          count: 0
        },
        {
          name: '已完成',
          id: '5',
          prop: 'ywc_num',
          count: 0
        },
        {
          name: '已关闭',
          id: '6',
          prop: 'ygb_num',
          count: 0
        }
      ],
      tabItem2: [
        {
          name: '全部',
          id: '',
          count: 0
        },
        {
          name: '支付完成',
          id: 'PAY_SUCC',
          count: 0
        },
        {
          name: '退款',
          id: 'REFUND',
          count: 0
        },
        {
          name: '确认收货',
          id: 'CONFIRM',
          count: 0
        },
        {
          name: '结算',
          id: 'SETTLE',
          count: 0
        }
      ]
    }
  },

  computed: {
    ...mapGetters('user', ['token', 'info', 'isShowSensitivePrice']),
    showTabItem1() {
      return this.tabItem1.map((v) => ({
        ...v,
        badge: { value: v.count }
      }))
    },
    showTabItem2() {
      return this.tabItem2.map((v) => ({
        ...v,
        badge: { value: v.count }
      }))
    }
  },
  onLoad(options) {
    this.$nextTick(() => {
      if (options?.type == 0) {
        this.$refs.codeSamplePopup.onOpen()
      }
    })
    if (options.type) {
      this.tabItem1.forEach((item, index) => {
        if (item.id == options.type) {
          this.current = index
        }
      })
    } else {
      this.current = 0
    }
    if (options?.navKey === '1') {
      this.changeNavKey(1)
      return
    }
    this.getSampleListCount()
    this.getSampleList(this.tabItem1[this.current].id)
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
  async onPullDownRefresh() {
    if (this.navKey === 0) {
      await this.getSampleListCount()
      await this.getSampleList(this.tabItem1[this.current].id)
    } else {
      await this.getCbListCount()
      await this.getApplyList(this.tabItem2[this.current].id)
    }

    uni.stopPullDownRefresh()
  },
  methods: {
    path,
    hasPath,
    formatTime,
    onDetail(item) {
      if (item.order_id) return
      cmmRoutes.nav2_mine_getSamples_detail(item?.apply_good?.id)
    },
    isSku(str) {
      const val = JSON.parse(str) ?? '--'
      return val |> map(it.spec_items[0]?.name ?? []) |> join(' ')
    },
    isDeliveryStatus(val, type) {
      let obj = {
        1: { text: '全部', cssText: 'cff7752' },
        2: { text: '待发货', cssText: 'cff7752' },
        3: { text: '快递中', cssText: 'cff7752' },
        4: { text: '待交作业', cssText: 'cff7752' },
        5: { text: '已完成', cssText: 'c999' },
        6: { text: '已关闭', cssText: 'c999' },
        7: { text: '待审核', cssText: 'cff7752' }
      }
      return obj[val][type]
    },
    onChange({ index }) {
      this.current = index
      switch (this.navKey) {
        case 0:
          this.getSampleList(this.tabItem1[this.current].id)
          break
        case 1:
          this.getApplyList(this.tabItem2[this.current].id)
          break
      }
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    async getApplyList(activeName = '') {
      this.loading = true
      this.buyList = []
      const obj = {
        flow_point: activeName
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getCbList(obj)
        this.buyList = data.list
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    async getSampleList(activeName = 1) {
      this.loading = true
      this.sampleList = []
      const apply_status = activeName
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSampleList({ apply_status })
        this.sampleList = data
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    async getSampleListCount() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSampleListCount()
        this.tabItem1.map((item) => {
          item.count = data[item.prop]
          return item
        })
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    async getCbListCount() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getCbListCount()
        this.tabItem2.map((item) => {
          item.count = data[item.id] ?? data.ALL
        })
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    cancel() {
      this.cancelPopup = true
    },
    onConfirmCancel() {
      console.log('onConfirmCancel')
      this.cancelPopup = false
    },
    addUser(item) {
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return
      }
      this.$refs.douShowcasePopup.onOpen([item.apply_good || item])
    },
    async pay(item) {
      try {
        uni.login({
          provider: 'weixin',
          success: async (loginRes) => {
            console.log(loginRes.code)
            const {
              data: { data, errCode, errMsg }
            } = await payCode({ order_id: item.order_id, code: loginRes.code })
            if (errCode != 0) {
              uni.showToast({
                icon: 'none',
                title: errMsg
              })
              return
            }
            console.log('payCode', data)
            const payData = {
              nonceStr: data.nonce_str,
              package: data.package,
              paySign: data.pay_sign,
              signType: data.sign_type,
              timeStamp: data.timestamp
            }
            uni.requestPayment({
              provider: 'wxpay',
              ...payData,
              success: (res) => {
                uni.showToast({
                  title: '支付成功,请稍等',
                  icon: 'success',
                  success: () => {
                    this.workTime(item.order_id, () => this.getApplyList(this.current))
                  }
                })
              },
              fail: (err) => {
                console.log(err)
                uni.showToast({
                  title: '支付失败',
                  icon: 'none'
                })
              }
            })
          }
        })
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    async workTime(order_id, callback) {
      if (this._isDestroyed) return
      console.log('workTime', order_id, callback)
      await timeout(1000)
      const {
        data: { data, errCode, errMsg }
      } = await payPolling({ order_id })
      if (errCode != 0) {
        uni.showToast({
          icon: 'none',
          title: errMsg
        })
      }
      if (data) {
        callback && callback()
      } else {
        await this.workTime(order_id, callback)
      }
    },
    confirmGet(item) {
      this.confirmPopup = true
      this.confirmGetItem = item
    },
    addShowcaseOK(l, access_id) {
      this.getSampleListCount()
      this.getSampleList(this.tabItem1[this.current].id)
    },
    backMoney() {
      this.$refs.customerServicePopup.onOpen({
        title: '',
        img: require('@cdn?8f256453d2b8'),
        desc: '长按二维码联系客服退款'
      })
    },
    backDetail(item) {
      cmmRoutes.nav2_refund(item)
    },
    showWorkRequire() {
      this.$refs.workRequire.onOpen()
    },
    changeNavKey(key) {
      this.navKey = key
      this.current = 0
      if (key === 0) {
        this.getSampleList()
      } else {
        this.getCbListCount()
        this.getApplyList()
      }
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    async onCopylink(item) {
      const obj = {
        product_url: item?.goods?.detail_url || item.url,
        add_source: SAMPLE_SOURCE_COPY_LINK,
        user_id: myCache('user_id') ? myCache('user_id') - 0 : '',
        from_index: '0',
        match_id: item?.good?.match_id
      }
      const {
        data: { data, errCode, errMsg }
      } = await getCommonUc(obj)
      if (errCode === 0) {
        this.$refs.copyLinkPopupRef.onOpen(data?.product_url)
        // uni.setClipboardData({
        //   data: data?.product_url,
        //   success: function () {
        //     uni.showToast({
        //       title: '复制成功',
        //       icon: 'none'
        //     })
        //   }
        // })
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none',
          duration: 3000
        })
      }
    },
    copyToClipboard
  }
}
</script>

<style scoped lang="scss">
::v-deep {
  .u-subsection {
    border-radius: 30rpx !important;
    //padding: 5rpx !important;

    .u-subsection__item {
      width: 144rpx;
    }

    .u-subsection__bar {
      background-color: #ff7752 !important;
      border-radius: 30rpx !important;
    }

    .u-subsection__item__text {
      padding: 20rpx;
    }
  }
}

.sticky {
  position: sticky;
  z-index: 999;
}

.samples-box {
  padding: 24rpx;
  margin: 0 auto 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .samples-title {
    width: 424rpx;
    height: 120rpx;
  }

  .samples-parameter {
    width: 424rpx;
  }

  .avatar-img {
    width: 120rpx;
    height: 120rpx;
    border-right: 50%;
  }

  .img-icon {
    width: 44rpx;
    height: 44rpx;
  }

  .status-box {
    padding: 5rpx 16rpx;
    font-size: 22rpx;
    color: #fff;
    text-align: center;
    border-radius: 8rpx;
    transform: skew(-6deg, 0deg);
    box-shadow: 0rpx 8rpx 17rpx -8rpx rgb(82 245 255 / 50%);

    .status-text {
      transform: skew(6deg, 0deg);
    }
  }
}
</style>
