<template>
  <div class="flex flex-col bg-#ff5628 min-h-screen overflow-x-hidden">
    <!-- 酷炫Loading组件 -->
    <!-- <page-loading :visible="showLoading" :progress="loadingProgress" /> -->

    <!-- 主要内容，只有加载完成后才显示 -->
    <div v-if="!isScroll" class="fixed left-24 top-112 z-99">
      <u-icon name="arrow-left" color="#fff" :size="20" @click="goBack"></u-icon>
    </div>
    <u-navbar v-else :auto-back="true" title="千人带货大赛" left-icon-color="#000" placeholder fixed></u-navbar>
    <div class="flex flex-col relative overflow-x-hidden">
      <!-- 主图片 -->
      <img src="@cdn?5dbf416b5972" class="img-container" />
      <div
        class="absolute top-540 pl-20 pr-16 py-16 right-0 concat-content text-24 text-white flex items-center justify-center"
        @click="openCustomerService"
      >
        <img src="@cdn?5d96ebab984f" class="w-24 h-24 mr-8" />
        客服
      </div>
      <!-- gmv排行榜 -->
      <div v-if="activityStatus !== 0" class="mx-24 -mt-52 z-10">
        <!-- 排行榜Loading -->
        <div v-if="rankingLoading" class="ranking-loading">
          <div class="ranking-header">
            <div class="ranking-title-skeleton"></div>
          </div>
          <div class="ranking-list">
            <div v-for="i in 3" :key="i" class="ranking-item-skeleton">
              <div class="ranking-avatar-skeleton"></div>
              <div class="ranking-info-skeleton">
                <div class="ranking-name-skeleton"></div>
                <div class="ranking-gmv-skeleton"></div>
              </div>
              <div class="ranking-reward-skeleton"></div>
            </div>
          </div>
        </div>
        <!-- 真实排行榜 -->
        <gmv-ranking
          v-else
          :activity-status="activityStatus"
          :ranking-data="rankingData"
          :page-size="pageSize"
          @page-change="handlePageChange"
          @countdown-finish="handleCountdownFinish"
        />
      </div>
      <!-- 参赛抖音号 -->
      <join-author
        v-if="activityStatus !== 0"
        class="mx-24 mt-24"
        :activity-end="activityStatus === 2"
        :ranking-data="myRankingData"
        :page-size="pageSize"
        @page-change="handlePageChange"
        @signup="handleSignup"
      />
      <!-- 奖项展示 -->
      <prize-display
        class="mx-24 z-10"
        :class="activityStatus === 0 ? '-mt-52' : 'mt-24'"
        :activity-status="activityStatus"
      />

      <!-- 全民出单奖 -->
      <public-prize class="mx-24 mt-24" />

      <!-- 晒单赢双倍奖励 -->
      <double-reward class="mx-24 mt-24" />

      <!-- 报名就送 -->
      <signup-gift class="mx-24 mt-24" @claim-reward="handleClaimReward" />

      <!-- gmv排行榜 -->
      <div v-if="activityStatus === 0" class="mx-24 mt-24 z-9">
        <!-- 排行榜Loading -->
        <div v-if="rankingLoading" class="ranking-loading">
          <div class="ranking-header">
            <div class="ranking-title-skeleton"></div>
          </div>
          <div class="ranking-list">
            <div v-for="i in 3" :key="i" class="ranking-item-skeleton">
              <div class="ranking-avatar-skeleton"></div>
              <div class="ranking-info-skeleton">
                <div class="ranking-name-skeleton"></div>
                <div class="ranking-gmv-skeleton"></div>
              </div>
              <div class="ranking-reward-skeleton"></div>
            </div>
          </div>
        </div>
        <!-- 真实排行榜 -->
        <gmv-ranking
          v-else
          :activity-status="activityStatus"
          :ranking-data="rankingData"
          :page-size="pageSize"
          :is-login="isLogin"
          @page-change="handlePageChange"
          @countdown-finish="handleCountdownFinish"
        />
      </div>
      <!-- 参赛抖音号 -->
      <join-author
        v-if="activityStatus === 0"
        class="mx-24 mt-24"
        :activity-end="activityStatus === 2"
        :ranking-data="myRankingData"
        :page-size="pageSize"
        :is-login="isLogin"
        @page-change="handlePageChange"
        @signup="handleSignup"
      />

      <!-- 活动商品 -->
      <activity-products
        class="mx-24 mt-24"
        :product-list="productList"
        :loading="productLoading"
        @product-click="handleGoToProducts"
        @go-to-products="handleGoToProducts"
      />

      <!-- 活动规则 -->
      <activity-rules class="mx-24 mt-24" />

      <!-- 底部占位，避免被固定按钮遮挡 -->
      <div class="h-200"></div>
    </div>

    <!-- 底部固定按钮组 -->
    <div
      class="fixed bottom-0 left-0 right-0 bg-white px-24 pt-12 flex items-center justify-between z-999 safe-area-bottom z-1000 box-border"
      style="max-width: 100vw; box-sizing: border-box"
    >
      <!-- 分享按钮 -->
      <div class="flex flex-col items-center pb-20 pl-24" @click="handleShare">
        <image :src="require('@cdn?503a7ff7d05d')" mode="aspectFit" class="w-36 h-36 mb-8" />
        <text class="text-24 text-#1D2129">分享</text>
      </div>

      <!-- 攻略按钮 -->
      <div class="flex flex-col items-center pb-20" @click="handleStrategy">
        <image :src="require('@cdn?1d4dbde2ece3')" mode="aspectFit" class="w-36 h-36 mb-8" />
        <text class="text-24 text-#1D2129">攻略</text>
      </div>

      <div class="flex items-center pb-20">
        <!-- 立即报名按钮 -->
        <div
          v-if="activityStatus !== 2"
          class="rounded-96"
          style="width: 480rpx; height: 100rpx; box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
          @click="handleSignup('ApplyNow')"
        >
          <image :src="require('@cdn?23fb0bce7bab')" mode="widthFix" class="w-full" />
        </div>
        <!-- 已结束 -->
        <div
          v-else
          class="rounded-96"
          style="width: 480rpx; height: 100rpx; box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
        >
          <image :src="require('@cdn?8c70b9ea67ab')" mode="widthFix" class="w-full" />
        </div>
      </div>
    </div>
    <!-- 客服弹窗 -->
    <customer-service-popup
      ref="customerServicePopup"
      :show-save-btn="false"
      popup-title="添加专属活动官"
      :popup-desc="popupDesc"
      bottom-desc="长按二维码添加活动官"
    />
    <!-- 活动分享弹窗 -->
    <activity-share-popup
      :visible="sharePopupVisible"
      :poster-url="posterUrl"
      @close="handleCloseSharePopup"
      @save-poster="handleSavePoster"
    />
    <add-author-popup
      ref="addAuthorPopup"
      :current-signed-count="myRankingData.length"
      @signup-success="handleSignupSuccess"
    />
    <login-popup
      ref="loginPopupRef"
      from-page="pages_activity/thousand-competition/index"
      :close-show-tabbar="false"
      :open-hide-tabbar="false"
      @success="onSuccess"
      @openKefu="openKefu"
    />
    <!-- 未登录提示弹窗 -->
    <no-login-popup :bottom="80" @login="handleLoginFromPopup" @openKefu="openCustomerService" />
  </div>
</template>

<script>
require('@cdn?5dbf416b5972')
import { reportWxEvent, trackEvent } from '@/common/event'
import { mapGetters } from 'vuex'
import GmvRanking from './components/gmv-ranking.vue'
import PrizeDisplay from './components/prize-display.vue'
import JoinAuthor from './components/join-author.vue'
import PublicPrize from './components/public-prize.vue'
import DoubleReward from './components/double-reward.vue'
import SignupGift from './components/signup-gift.vue'
import ActivityProducts from './components/activity-products.vue'
import ActivityRules from './components/activity-rules.vue'
import CustomerServicePopup from '@/components/common/add-showcase-customer-code.vue'
import ActivitySharePopup from './components/activity-share-popup.vue'
import { getGoodsPage } from '@/services/module/column'
import { onSaveNetworkImage } from '@/utils/tools'
import AddAuthorPopup from './components/add-author-popup.vue'
import loginPopup from '@/components/login/login-popup.vue'
import NoLoginPopup from './components/no-login-popup.vue'
import { getActivityStatus, getSummaryRankList } from './service'
import { preloadActivityImages, shouldPreload } from './utils/image-preloader'
// import PageLoading from './components/page-loading.vue'

export default {
  name: 'ThousandCompetition',
  components: {
    GmvRanking,
    PrizeDisplay,
    JoinAuthor,
    PublicPrize,
    DoubleReward,
    SignupGift,
    ActivityProducts,
    ActivityRules,
    CustomerServicePopup,
    ActivitySharePopup,
    AddAuthorPopup,
    loginPopup,
    NoLoginPopup
    // PageLoading
  },
  data() {
    return {
      isScroll: false, //判断是否在顶部
      pageSize: 10,
      rankingData: [],
      myRankingData: [],
      activityStatus: 0, // 0预热中 1进行中 2已结束
      productList: [],
      productLoading: false,
      sharePopupVisible: false, // 分享弹窗显示状态
      imagesPreloaded: false, // 关键图片是否已预加载
      showLoading: false, // 是否显示loading
      loadingProgress: 0, // 加载进度
      rankingLoading: false, // 排行榜加载状态
      shareData: {
        title: '千人带货大赛·赢万元奖励！',
        imageUrl: 'https://cdn-static.chanmama.com/sub-module/static-file/2/6/1c71ed62a5',
        path: 'pages_activity/thousand-competition/index'
      },
      posterUrl: 'https://cdn-static.chanmama.com/sub-module/static-file/2/d/28ab42a472',
      popupDesc: '咨询更多内容'
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    // 判断是否已登录
    isLogin() {
      return !!this.token
    }
  },
  onPageScroll(top) {
    this.isScroll = top.scrollTop > 50
  },
  onLoad(options) {
    console.log(options, '收益大赛')

    // 小程序扫码进入
    if (options.from_type === 'MINI_QR_CODE') {
      trackEvent('IncomeActivityQRCode', 'Scan', 'ScanByMINIQRCode')
      reportWxEvent('IncomeActivityQRCode')
    } else if (options.from_type === 'PC_QR_CODE') {
      trackEvent('IncomeActivityQRCode', 'Scan', 'ScanByPCQRCode')
      reportWxEvent('IncomeActivityQRCode')
    }

    // 预加载关键图片
    this.preloadCriticalImages()
    this.getProductData()
    this.getActivityStatusData()
    if (this.token) {
      this.getRankingData()
    }
  },
  // 微信小程序分享给好友
  onShareAppMessage() {
    return {
      title: this.shareData.title,
      path: this.shareData.path,
      imageUrl: this.shareData.imageUrl
    }
  },
  // 微信小程序分享到朋友圈
  onShareTimeline() {
    return {
      title: this.shareData.title,
      path: this.shareData.path,
      imageUrl: this.shareData.imageUrl
    }
  },
  methods: {
    handleCountdownFinish() {
      // 刷新页面活动状态和数据
      this.getActivityStatusData()
      if (this.token) {
        this.getRankingData()
      }
    },

    // 预加载关键图片
    async preloadCriticalImages() {
      // 检查是否需要预加载
      if (!shouldPreload()) {
        console.log('跳过图片预加载，直接显示页面内容')
        this.imagesPreloaded = true
        return
      }

      // 显示loading
      this.showLoading = true
      this.loadingProgress = 0

      try {
        console.log('开始图片预加载...')
        const loadingStartTime = Date.now()

        const result = await preloadActivityImages((progress, current, total) => {
          // 实时更新进度
          this.loadingProgress = progress
          console.log(`预加载进度: ${progress}% (${current}/${total})`)
        })

        console.log('图片预加载完成:', result)

        // 确保loading至少显示1.5秒，提供更好的用户体验
        const minLoadingTime = 1500
        const elapsedTime = Date.now() - loadingStartTime
        const remainingTime = Math.max(0, minLoadingTime - elapsedTime)

        setTimeout(() => {
          this.showLoading = false
          this.imagesPreloaded = true
        }, remainingTime)
      } catch (error) {
        console.error('图片预加载失败:', error)

        // 即使失败也要隐藏loading并显示页面
        setTimeout(() => {
          this.showLoading = false
          this.imagesPreloaded = true
        }, 1000)
      }
    },

    async getActivityStatusData() {
      try {
        const {
          data: { code, data, msg }
        } = await getActivityStatus({ period: 101 })
        if (code === 0) {
          this.activityStatus = data
        } else {
          uni.showToast({
            title: msg,
            icon: 'none'
          })
        }
      } catch (error) {
        console.log('🚀 ~ getActivityStatusData ~ error:', error)
      }
    },
    goBack() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
        return
      }
      uni.navigateBack()
    },
    handlePageChange(page) {
      console.log('页面切换到：', page)
      // 可以在这里处理页面切换的逻辑，比如数据请求等
    },
    handleClaimReward() {
      this.popupDesc = '咨询更多内容'
      this.$refs.customerServicePopup.onOpen(
        'https://cdn-static.chanmama.com/sub-module/static-file/6/3/678e6d6895'
      )
    },
    handleShare() {
      // 显示分享弹窗
      this.sharePopupVisible = true
    },
    handleCloseSharePopup() {
      this.sharePopupVisible = false
    },
    handleSavePoster() {
      // 保存海报逻辑
      onSaveNetworkImage(this.posterUrl)
      // this.sharePopupVisible = false
    },
    handleStrategy() {
      uni.navigateTo({
        url: '/pages_activity/thousand-competition/guide'
      })
    },
    handleSignup(type) {
      if (!this.token) {
        this.$refs.loginPopupRef.onOpen()
        return
      }

      trackEvent('IncomeActivityPage', 'Click', type)
      reportWxEvent('IncomeActivityPage')

      this.$refs.addAuthorPopup.onOpen()
    },
    handleGoToProducts() {
      uni.navigateTo({
        url: '/pagesC/selectGoods/index'
      })
    },
    openCustomerService() {
      this.popupDesc = '咨询更多内容'
      this.$refs.customerServicePopup.onOpen(
        'https://cdn-static.chanmama.com/sub-module/static-file/6/3/678e6d6895'
      )
    },
    async getProductData() {
      this.productLoading = true
      try {
        const params = {
          page: 1,
          size: 4,
          sort_column: 'base_score',
          order_by: 'desc'
        }
        const {
          data: { data }
        } = await getGoodsPage(params)
        this.productList =
          data?.list?.map((item) => ({
            id: item.product_id,
            product_id_str: item.product_id_str,
            title: item.title,
            image: item.cover,
            price: item.final_price,
            commission: item.activity_cos_ratio || item.cos_ratio,
            jx_status: item.jx_status
          })) || []
      } catch (error) {
        console.error('获取商品数据失败:', error)
      } finally {
        this.productLoading = false
      }
    },
    // 获取排行榜数据
    async getRankingData() {
      this.rankingLoading = true
      try {
        const {
          data: { code, data }
        } = await getSummaryRankList({ period: 101 })
        if (code === 0 && data) {
          // 处理top10排行榜数据
          this.rankingData =
            data.top_10?.map((item) => ({
              name: item.nickname,
              gmv: item.gmv,
              reward: item.reward,
              avatar: item.avatar,
              rank: item.rank,
              dy_id: item.dy_id,
              is_me: item.is_me
            })) || []

          // 处理个人排名数据
          this.myRankingData =
            data.mine?.map((item) => ({
              name: item.nickname,
              gmv: item.gmv,
              reward: item.reward,
              avatar: item.avatar,
              rank: item.rank,
              dy_id: item.dy_id,
              is_me: item.is_me
            })) || []

          console.log(this.myRankingData, 'myRankingData')
        }
      } catch (error) {
        console.error('获取排行榜数据失败:', error)
      } finally {
        // 模拟最少loading时间，确保用户看到loading效果
        setTimeout(() => {
          this.rankingLoading = false
        }, 800)
      }
    },
    // 处理未登录弹窗的登录点击
    handleLoginFromPopup() {
      this.$refs.loginPopupRef.onOpen()
    },
    // 登录成功回调
    onSuccess() {
      // 登录成功后获取排行榜数据
      this.getActivityStatusData()
      this.getRankingData()
    },
    handleSignupSuccess() {
      this.getRankingData()
      this.popupDesc = '领10积分奖励'
      this.$refs.customerServicePopup.onOpen(
        'https://cdn-static.chanmama.com/sub-module/static-file/6/3/678e6d6895'
      )
    }
  }
}
</script>

<style lang="scss" scoped>
// 防止横向滚动
* {
  box-sizing: border-box;
}

.img-container {
  width: 100%;
  height: 874rpx;
  flex-shrink: 0;
  max-width: 100vw;
}

.concat-content {
  background: rgb(29 33 41 / 60%);
  border-radius: 40px 0 0 40px;
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

// 排行榜骨架屏样式
.ranking-loading {
  padding: 32rpx;
  margin-bottom: 24rpx;
  background: #fff;
  border-radius: 16rpx;
}

.ranking-header {
  margin-bottom: 32rpx;
  text-align: center;
}

.ranking-title-skeleton {
  width: 200rpx;
  height: 48rpx;
  margin: 0 auto;
  background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
  border-radius: 8rpx;
  animation: skeletonShimmer 1.5s infinite;
}

.ranking-list {
  .ranking-item-skeleton {
    display: flex;
    align-items: center;
    padding: 24rpx 0;
    border-bottom: 1px solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }
  }

  .ranking-avatar-skeleton {
    width: 80rpx;
    height: 80rpx;
    margin-right: 24rpx;
    background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
    border-radius: 50%;
    animation: skeletonShimmer 1.5s infinite;
  }

  .ranking-info-skeleton {
    flex: 1;
    margin-right: 24rpx;
  }

  .ranking-name-skeleton {
    width: 120rpx;
    height: 32rpx;
    margin-bottom: 16rpx;
    background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
    border-radius: 4rpx;
    animation: skeletonShimmer 1.5s infinite;
  }

  .ranking-gmv-skeleton {
    width: 80rpx;
    height: 24rpx;
    background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
    border-radius: 4rpx;
    animation: skeletonShimmer 1.5s infinite;
  }

  .ranking-reward-skeleton {
    width: 160rpx;
    height: 40rpx;
    background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
    border-radius: 20rpx;
    animation: skeletonShimmer 1.5s infinite;
  }
}

@keyframes skeletonShimmer {
  0% {
    background-position: -200px 0;
  }

  100% {
    background-position: calc(200px + 100%) 0;
  }
}
</style>
