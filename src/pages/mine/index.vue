<template>
  <div class="pages fs28 c333 pb24">
    <view class="mine-info fs36 pt14 pl24 flex flex-direction-row" :style="{ 'padding-top': customBar }">
      <view class="flex ml24 mb48">
        <div>
          <u-avatar v-if="token" :size="60" :src="getAvatar" @longtap="openSwitchApi" />
          <img v-else src="@cdn?b345accc4c83" class="w-120 h120" @longtap="openSwitchApi" />
        </div>
        <view v-if="token" class="flex flex-direction-column justify-content-center ml16">
          <text class="flex mb16 ellipsis-1 nowrap">{{ hasPath(['nickname'], info) ? info.nickname : '--' }}</text>
          <view class="flex align-items-center">
            <text class="c999 fs24 flex white-space">蝉选，陪伴达人赚到钱</text>
          </view>
        </view>
        <view v-else style="max-width: 60%" class="flex align-items-center ml16" @click="goLogin">
          <span class="mr14 c333 fs36">立即登录</span>
          <img src="@cdn?6d33eb4530e4" class="w10 h-20" />
        </view>
      </view>
    </view>
    <view class="flex justify-content-center">
      <switch-api ref="switchApi" />
    </view>
    <pallet-card v-if="isRelease" ref="palletCardRef" @goLogin="goLogin"></pallet-card>
    <!--钱包模块-->
    <view v-if="isRelease" class="money ml-24 mr-24 mt-24 overflow-hidden">
      <view class="money-border pl30 pt24 pr24 relative pb30" @click="onGoWallet">
        <text class="fs28 c333 font-weight-600">用户钱包</text>
        <view class="flex mt24">
          <view class="flex-1">
            <view class="fs24 c333 opacity-80">可提现金额</view>
            <view class="mt8" style="line-height: 44rpx">
              <text class="c333 font-weight-bold mr5 fs24">¥</text>
              <text class="num-font fs40 c333">{{
                hasPath(['balance'], moneyInfo) ? moneyInfo.balance : '--'
              }}</text>
            </view>
          </view>
          <view class="flex-1">
            <view class="fs24 c333 opacity-80">待入账金额</view>
            <view class="mt8" style="line-height: 44rpx">
              <text class="c333 font-weight-bold mr5 fs24">¥</text>
              <text class="fs40 c333 num-font">{{
                hasPath(['to_be_recorded'], moneyInfo) ? moneyInfo.to_be_recorded : '--'
              }}</text>
            </view>
          </view>
        </view>
        <view class="absolute" style="right: 22rpx; bottom: 34rpx">
          <view class="flex-center bg-#ff5628 br30 w-130 h-60 c-#fff text-24 font-600">
            <text class="cfff fs24">去提现</text>
          </view>
        </view>
      </view>
    </view>
    <points-card v-if="isRelease" ref="pointsCardRef" />
    <!--领样统计-->
    <view class="column">
      <view class="column-title flex justify-content-space-between pl24 pr24">
        <text class="font-weight-600">样品管理</text>
        <view class="fs20 c666 flex align-items-center">
          <text @click="onNavigateToSamples(1)">查看全部</text>
          <u-icon name="arrow-right" color="#999999" size="9"></u-icon>
        </view>
      </view>
      <u-grid :col="5" :border="false">
        <u-grid-item
          v-for="(item, index) in tabItem"
          :key="index"
          bg-color="unset"
          :custom-style="{ padding: '30rpx 0' }"
          @click="onNavigateToSamples(item.id)"
        >
          <view class="fs36 font-weight-500 num-font">{{ item.num }}</view>
          <view class="fs24">{{ item.name }}</view>
        </u-grid-item>
      </u-grid>
    </view>

    <div v-if="bannerList.length > 0 && isRelease" class="pl24 pr24 pt24">
      <u-swiper :list="bannerList" key-name="market_img" radius="12" :height="80" @click="onJumpPages"></u-swiper>
    </div>

    <view v-if="isRelease" class="column">
      <view class="column-1 flex align-items-center" @click="onActivityList">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?5de334f104db')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>活动中心</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
    </view>

    <view class="column">
      <view v-if="isRelease" class="column-1 flex align-items-center" @click="onNavigateTo(0)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?931d573fa742')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>橱窗管理</text>
          <div class="flex align-items-center">
            <div v-if="douDetail.can_improve_product_count" class="fs-24 c333">
              <div class="h-40 flex align-items-center">
                <span class="cff5628 num-font mr-4">{{ douDetail.can_improve_product_count }}</span
                >款商品可换高佣
              </div>
              <div class="h-40 flex align-items-center">
                预估多赚<span class="cff5628 num-font ml-4">¥{{ douDetail.total_increase_commission }}</span>
              </div>
            </div>
            <span v-else class="fs24 text-[#FF5628]">一键换高佣</span>
            <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
          </div>
        </view>
      </view>
      <view v-if="isRelease" class="column-1 flex align-items-center" @click="onNavigateTo(1)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?50844bb05564')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>Dou音号管理</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
      <view class="column-1 flex align-items-center" @click="onNavigateTo(2)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?9dd56c68e03a')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex justify-content-space-between align-items-center border-bottom-4">
          <text>我的收藏</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
      <view v-if="isRelease" class="column-1 flex align-items-center" @click="onNavigateTo(4)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?b8212b2581e1')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between">
          <text>通知管理</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
    </view>
    <!-- 抖客 -->
    <view v-if="isShowDouke" class="column">
      <view class="column-1 flex align-items-center" @click="onNavigateTo(5)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?97673e39b70b')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>抖客授权</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
      <view class="column-1 flex align-items-center" @click="onNavigateTo(6)">
        <img
          class="img-icon flex-shrink-0"
          :src="require('@cdn?5d5520a0da95')"
          alt=""
          style="width: 44rpx; height: 44rpx"
        />
        <view class="column-item flex align-items-center justify-content-space-between border-bottom-4">
          <text>推广位设置</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </view>
    </view>

    <view class="column flex align-items-center" @click="onOpenCustomerService">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?9cc93a2fcf8e')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>联系专属客服</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>

    <view class="column flex align-items-center" @click="onOpenConfig">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?bbec0e8141c6')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>系统设置</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>

    <view v-if="gls('isFlag')" class="column flex align-items-center mb24" @click="onChangeInfo">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?4b2ae5180bba')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>切换身份</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>

    <CustomerServicePopup ref="customerServicePopup" />
    <material-tabbar-text ref="materialTabbarTextRef"></material-tabbar-text>
    <back-app></back-app>
    <login-popup ref="loginPopupRef" from-page="/pages/mine/index" @success="loginSuccess" @openKefu="openKefu" />
    <code-popup ref="codePopupRef"></code-popup>
  </div>
</template>

<script>
import { getSampleListCount } from '@/services/module/takeSample'
import { hasPath, path } from 'ramda'
import { userInfo } from '@/services/module/user'
import { mapActions, mapGetters } from 'vuex'
import Vue from 'vue'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import SwitchApi from '@/components/common/switch-api'
import { getWalletTotalData, getWalletInfo } from '@/services/module/douke'
import { cmmRoutes } from '@/routes'
import { gls } from '@/utils/storage'
import { exitLogin } from '../../common/login'
import { reportWxEvent, trackEvent } from '../../common/event'
import { getMyPreference } from '@/services/module/person'
import { currentPageRoute, getCXAvatar, getQueryVariable, lastPageRoute } from '@/utils/tools'
import { appletMyBanners } from '../../services/module/config'
import MaterialTabbarText from '@/components/mine/material-tabbar-text.vue'
import { SOURCE_POINT_MINE_BANNER } from '@/utils/source-point/const'
import { ResourceLocationAction } from '@/utils/source-point/action'
import { getTotalIncCommission } from '../../services/module/store'
import PalletCard from '@/components/mine/pallet-card.vue'
import PointsCard from '@/components/mine/points-card.vue'
import { updateScore } from '@/pages_points/points'
import CodePopup from '@/components/home/code-popup.vue'
import loginPopup from '@/components/login/login-popup.vue'
import { platformEnum } from '@/store/modules/platform'
import store from '@/store'
import { isRelease } from '@/utils/env'

export default {
  components: {
    loginPopup,
    CodePopup,
    PointsCard,
    PalletCard,
    MaterialTabbarText,
    CustomerServicePopup,
    SwitchApi
  },
  data() {
    return {
      isRelease,
      moneyInfo: {},
      customBar: Vue.prototype.customBar + Vue.prototype.statusBar - 1 + 'px',
      tabItem: [
        {
          name: '待审核',
          id: '7',
          prop: 'dsh_num',
          num: 0
        },
        {
          name: '待发货',
          id: '2',
          prop: 'dfh_num',
          num: 0
        },
        {
          name: '快递中',
          id: '3',
          prop: 'kdz_num',
          num: 0
        },
        {
          name: '待交作业',
          id: '4',
          prop: 'dtj_num',
          num: 0
        },
        {
          name: '已完成',
          id: '5',
          prop: 'ywc_num',
          num: 0
        }
      ],
      hasGetDirection: false,
      bannerList: [],
      douDetail: {}
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    getAvatar() {
      return getCXAvatar(path(['avatar'], this.info))
    },
    isShowDouke() {
      // 先关闭入口 正切值应该为 2 ，先用 20 关闭入口
      return this.info?.douke_empower == 2
    }
  },
  async onShow() {
    uni.showTabBar()
    store.commit('platform/setCurrentPlatform', platformEnum.DOUYIN)
    if (!this.token) {
      return
    }
    await this.getUserInfo()
    this.getDouList()
    this.getApiMoney()
    this.getSampleListCount()
    this.toGetMyPreference()
    this.$refs.pointsCardRef.getData()
    updateScore()
    reportWxEvent('me_view')
    trackEvent('底部导航', '点击', '我的')
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.needRefresh) {
      this.$refs?.palletCardRef?.getAuthorList()
      prePage.data.needRefresh = false
    }
  },
  onLoad() {
    this.getBannerImage()
  },
  async onPullDownRefresh() {
    await this.getUserInfo()
    await this.getSampleListCount()
    await this.getDouList()
    uni.stopPullDownRefresh()
  },
  onTabItemTap() {
    trackEvent('BottomNavigation', 'Click', 'Mine')
    reportWxEvent('bottomnavigation_click_mine')
  },
  methods: {
    ...mapActions('share', ['setHomeShareInfo']),
    path,
    hasPath,
    gls,
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    async getBannerImage() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await appletMyBanners()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.bannerList = data
      } catch (e) {
        console.log(e)
      }
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    loginSuccess() {
      this.getUserInfo()
      this.getDouList()
      this.getApiMoney()
      this.getSampleListCount()
      this.toGetMyPreference()
      this.$refs.pointsCardRef.getData()
      this.$refs?.palletCardRef?.getAuthorList()
      this.$refs?.palletCardRef?.getCategoryList()
      updateScore()
    },
    onJumpPages(index) {
      ResourceLocationAction(SOURCE_POINT_MINE_BANNER)
      const { jump_link_mini, name } = this.bannerList[index]
      reportWxEvent('mine_click_banner')
      trackEvent(
        'Mine',
        'Click',
        'AltenatingChart',
        JSON.stringify({
          ResourceId: SOURCE_POINT_MINE_BANNER,
          ResourceUrl: currentPageRoute(),
          ResourceReferUrl: lastPageRoute(),
          TextName: name
        })
      )
      if (jump_link_mini.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(jump_link_mini, 'WxappId'),
          path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
          }
        })
      } else if (jump_link_mini.includes('#小程序')) {
        wx.navigateToMiniProgram({
          shortLink: jump_link_mini
        })
      } else if (/^https?.+/.test(jump_link_mini)) {
        cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
      } else if (jump_link_mini.includes('switchTab')) {
        uni.reLaunch({
          url: jump_link_mini
        })
      } else {
        const join = jump_link_mini.includes('?') ? '&' : '?'
        const link_url = `${jump_link_mini}${join}from_index=${SOURCE_POINT_MINE_BANNER}`
        uni.navigateTo({
          url: link_url
        })
      }
    },
    onOpenCustomerService() {
      uni.navigateTo({
        url: '/pagesB/feedback/index?from=me'
      })
    },
    openClassroom() {
      if (this.isGoToLogin()) return
      trackEvent('Mine', 'Click', 'RealizationClass')
      uni.navigateTo({
        url: '/pages_video_tools/tools/classroom'
      })
    },
    onOpenConfig() {
      if (this.isGoToLogin()) return
      uni.navigateTo({
        url: '/pagesA/config/index'
      })
    },
    openSwitchApi() {
      this.$refs.switchApi.onOpen()
    },
    async toGetMyPreference() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getMyPreference()
        if (!errCode) {
          this.hasGetDirection = true
        }
      } catch (e) {
        console.log(e)
      }
    },
    onSignOut() {
      const that = this
      wx.showModal({
        content: '是否退出登录',
        confirmColor: '#ff7752',
        success(res) {
          if (res.confirm) {
            that.confirmOut()
            that.setHomeShareInfo({})
          }
        }
      })
    },
    onChangeInfo() {
      if (this.isGoToLogin()) return
      wx.showModal({
        content: '是否切换为推品官身份',
        confirmColor: '#ff7752',
        success: (res) => {
          if (res.confirm) {
            this.changeInstool(true)
            uni.reLaunch({
              url: '/pages_instool/instool/index'
            })
          }
        }
      })
    },
    async confirmOut() {
      await exitLogin()
    },
    onNavigateTo(type) {
      if (this.isGoToLogin()) return
      if (type === 3 && !this.hasGetDirection) {
        wx.showModal({
          content: '你还未获取选品官，无法设置带货方向。请返回首页免费获取',
          confirmColor: '#ff7752',
          confirmText: '免费获取',
          success: (res) => {
            if (res.confirm) {
              uni.$emit('judgeRefresh', { needRefresh: true })
              uni.reLaunch({
                url: '/pages/index/index'
              })
            }
          }
        })
        return false
      }
      const urlMap = {
        0: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true&isFromPage=mine',
        1: '/pagesA/douyin/index',
        2: '/pagesA/collection/index',
        3: '/pagesA/myDirection/myDirection',
        4: '/pagesA/singleBlasting/index',
        5: '/pages_douke/accredit',
        6: '/pages_douke/promotion'
      }
      if (type === 0) {
        reportWxEvent('mine_click_showcase')
        trackEvent('Mine', 'Click', 'showcase')
      }
      uni.navigateTo({
        url: urlMap[type]
      })
    },
    onNavigateToSamples(type) {
      if (this.isGoToLogin()) return
      cmmRoutes.nav2_mine_getSamples(type)
    },
    async getSampleListCount() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSampleListCount()
        if (errCode != 0) {
          uni.showToast({
            title: errMsg
          })
          return
        }
        this.tabItem.map((item) => {
          item.num = data[item.prop]
          return item
        })
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async getUserInfo() {
      try {
        let {
          data: { data, errCode }
        } = await userInfo({}, false, false)
        if (errCode != 0) {
          return
        }
        this.updateUserInfo(data)
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async getApiMoney() {
      try {
        const [
          {
            data: { data: data1 }
          },
          {
            data: { data: data2 }
          }
        ] = await Promise.all([getWalletTotalData(), getWalletInfo({ wallet_type: 'section_wallet' })])
        const data = {
          ...data1.data,
          balance: parseFloat((Number(data1.balance) + Number(data2.balance)).toFixed(2)),
          to_be_recorded: parseFloat((Number(data1.to_be_recorded) + Number(data2.to_be_recorded)).toFixed(2))
        }
        this.moneyInfo = data
      } catch (e) {
        console.error('获取钱包信息失败:', e)
      }
    },
    onGoWallet() {
      if (this.isGoToLogin()) return
      cmmRoutes.nav2_mine_wallet()
    },
    goSchool() {
      uni.navigateTo({
        url: '/pagesA/activity/school'
      })
    },
    goLogin() {
      this.$refs.loginPopupRef.onOpen()
    },
    isGoToLogin() {
      if (!this.token) {
        this.$refs.loginPopupRef.onOpen()
        return true
      }
      return false
    },
    async getDouList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getTotalIncCommission()
        this.douDetail = data
      } catch (e) {
        console.log('err', e)
      }
    },
    onClassRoom() {
      reportWxEvent('mine_click_trainingcamp')
      trackEvent('Mine', 'Click', 'Trainingcamp')
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/NUmKRBiicZVpIv4QjqYzeg' })
    },
    onActivityList() {
      reportWxEvent('mine_click_activecenter')
      trackEvent('Mine', 'Click', 'Activecenter')
      uni.navigateTo({
        url: '/pages_activity/activity-list/index'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.pages {
  height: 100%;
  background-color: #f5f5f5;
  background-image: url('~@cdn?c8dc5d26f38c');
  background-repeat: no-repeat;
  background-size: contain;

  .status_bar {
    width: 100%;
    height: var(--status-bar-height);
  }

  .bgc-img {
    width: 100%;
  }

  .money {
    padding: 2rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
    box-sizing: border-box;

    .money-border {
      background: linear-gradient(135deg, #fff 0%, #f7f7f7 100%);
      border-radius: 16rpx;

      .money-detail {
        background: #ffebe6;
        border-radius: 4rpx;
      }

      .money-image {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 161rpx;
        height: 115rpx;
      }
    }
  }

  .column {
    margin: 24rpx 24rpx 0;
    background-color: #fff;
    border-radius: 20rpx;
  }

  .column-1 {
    height: 110rpx;
  }

  .column-title {
    height: 80rpx;
    line-height: 80rpx;
  }

  .column-item {
    width: 100%;
    height: 110rpx;
    line-height: 56px;
  }

  .mine-info {
    .border-id {
      height: 40rpx;
      border: 1rpx solid #999;
      border-radius: 20rpx;
    }
  }

  .img-icon {
    width: 44rpx;
    height: 44rpx;
    margin: 0 16rpx 0 24rpx;
  }

  .img-icon2 {
    width: 14rpx;
    height: 24rpx;
    margin: auto 11px;
  }
}
</style>
