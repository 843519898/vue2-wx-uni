<template>
  <div class="fs28 w-full bg-[#507ff6] box-border">
    <cx-navbar></cx-navbar>
    <!-- 顶部信息 -->
    <div class="w-full h-762 pt-436 head-bg box-border">
      <div class="w-702 h-146 rounded-24 bg-#fff m-auto flex-between px-36 box-border">
        <div class="flex flex-1 items-center">
          <img :src="douCurrent.info.avatar_medium" class="w-96 h-96 rounded-1/2" />
          <div class="ml-26 flex-1">
            <div class="c111 font-600 fs32 ellipsis-1">{{ douCurrent.info.nickname }}</div>
            <div class="c999 mt-4 ellipsis-1">抖音号 {{ douCurrent.info.dy_id }}</div>
          </div>
        </div>
        <div class="w-116 h-56 flex-center rounded-56 border-2 border-solid border-[#e1e1e1]" @click="openDou">
          <img src="@cdn?7dc5e9f42400" class="w-24 h-24" />
          <div class="ml-4 fs20 c666">切换</div>
        </div>
      </div>
    </div>
    <div class="w-full h-520 -mt-150 neck-bg px-80 pt-62 box-border relative">
      <div class="fs20 cfff">估值时间：{{ reportInfo.stats.evaluate_date }}</div>
      <div class="mt-28 flex items-center" @click="openIllustrate(true)">
        <div class="cfff mr-4 font-700 fs40">账号估值</div>
        <img src="@cdn?2f430764fe64" class="w-34 h-34" />
      </div>
      <div class="mt-36 p-10 box-border bg-#fff rounded-30">
        <div
          class="h-234 ca34514 border-2 border-solid border-[#ffebd1] rounded-30 flex-center flex-col relative bg-gradient-to-b from-[#FFF8DF] to-[#fff]"
        >
          <img src="@cdn?e9b95855e67a" class="w-70 h-70 absolute" style="top: -2rpx; right: -2rpx" />
          <div class="font-700">
            <span class="fs64 num-font">￥</span>
            <span class="fs92 num-font">{{ reportInfo.value.amount_str }}</span>
          </div>
          <div class="font-500 fs24 mt-10">
            超过了
            <span class="font-700 fs32 num-font">{{ round((reportInfo.value.exceed_percent || 0) * 100) }}%</span>
            同级别账号
          </div>
        </div>
      </div>
      <!--      <div class="mt-96 fs40 font-700 cfff">2024年预估赚</div>-->
      <!--      <div>-->
      <!--        <div class="flex-center h-92 bg-#fff rounded-24 ca34514 font-600 fs48 num-font-light mt-26">-->
      <!--          ￥<span class="ml-12 num-font-light">{{ reportInfo.value.predict_amount_str }}</span>-->
      <!--        </div>-->
      <!--        <div class="mt-34 fs20 cfff">-->
      <!--          数据周期：<span class="ceee3e3">{{ reportInfo.stats.time_range }}</span>-->
      <!--        </div>-->
      <!--      </div>-->
    </div>
    <div class="w-full h-68 bg-gradient-to-b from-[#4777eb] to-[#507ff6]"></div>
    <div class="w-full px-24 box-border">
      <!-- 账号基础信息 -->
      <img src="@cdn?516a45c77641" class="w-306 h-64 ml-36 -mb-12" />
      <div :class="{ gaussian: !isShared }">
        <base-info :report-info="reportInfo" @openIllustrate="openIllustrate" @onOpenCode="goHome" />
      </div>
      <!-- 带货能力分析 -->
      <div class="w-full flex-center mt-68">
        <img src="@cdn?7b1f5222e5c2" class="w-314 h-58 text-center" />
      </div>
      <ability-analysis :is-shared="isShared" :ability="reportInfo.ability" />
      <!-- 带货商品分析 -->
      <div class="w-full flex-center mt-68 relative">
        <img src="@cdn?3fd7e55d7337" class="w-314 h-58 text-center" />
        <img src="@cdn?c317eb2c3ffb" class="w-100 h-120 absolute" style="top: -80rpx; left: -24rpx" />
      </div>
      <div :class="{ gaussian: !isShared }">
        <goods-analysis
          :product="reportInfo.product"
          :goods-estommission="goodsEstommission"
          :dou-current="douCurrent"
          :is-from-history="isFromHistory"
        />
      </div>
      <!-- 粉丝画像 -->
      <div class="w-full flex-center mt-68 relative">
        <img src="@cdn?db0c371c3a51" class="w-314 h-58 text-center" />
        <img src="@cdn?ebdac4f40ec1" class="w-106 h-110 absolute" style="top: -50rpx; left: -24rpx" />
        <img src="@cdn?f00c0ee9cd8b" class="w-88 h-144 absolute" style="top: -60rpx; right: -24rpx" />
      </div>
      <div :class="{ gaussian: !isShared }">
        <fans-portrait :portrait="reportInfo.portrait" />
      </div>
      <!-- 对标达人推荐 -->
      <div class="w-full flex-center flex-col mt-68">
        <img src="@cdn?2e4a8fffeef8" class="w-314 h-58 text-center" />
        <div class="fs20 cfff opacity-90 mt-8">关注后将自动为你监控对标账号动态</div>
      </div>
      <div :class="{ gaussian: !isShared }">
        <author-recommend />
      </div>
    </div>
    <div class="h-244"></div>
    <!-- 底部按钮区 -->
    <div v-if="isShared" class="bottom-button safe-area-padding">
      <div class="w-full py-20 px-24 box-border flex-between">
        <!--        <div-->
        <!--          class="w-226 h-80 flex-center rounded-40 bg-gradient-to-r from-[#FF8A54] to-[#FF4744]"-->
        <!--          @click="goHome"-->
        <!--        >-->
        <!--          <img src="@cdn?2727e6c19c9a" class="w-32 h-32" />-->
        <!--          <div class="font-600 fs28 cfff ml-6">去带货</div>-->
        <!--        </div>-->
        <div class="flex-center ml-24 flex-1 h-80 box-border">
          <div class="flex-shrink-0">
            <u-button
              id="shareBtn"
              type="primary"
              open-type="share"
              color="#FFFFFF"
              :custom-style="{
                width: '182rpx',
                height: '80rpx',
                fontWeight: 600,
                color: '#FF5047',
                fontSize: '28rpx',
                border: '2rpx solid #ff5348',
                borderRadius: '40rpx 40rpx'
              }"
              @click="shareLocked"
            >
              分享好友
            </u-button>
          </div>
        </div>
      </div>
    </div>
    <!-- 未解锁时的分享按钮 -->
    <div v-else class="bottom-share">
      <u-button open-type="share" :custom-style="bigLinkStyle" @click="shareUnLock"></u-button>
    </div>
    <add-dou-popup
      ref="addDouPopupRef"
      :parent-page="AUTH_ACCOUNT_PREVIEW"
      @onSuccess="onSuccessDou"
    ></add-dou-popup>
    <valuation-poster-popup ref="valuationPosterPopupRef"></valuation-poster-popup>
    <illustrate-popup ref="illustratePopupRef" />
    <share-success-popup ref="shareSuccessPopupRef"></share-success-popup>
    <teacher-popup ref="teacherPopupRef"></teacher-popup>
  </div>
</template>

<script>
import BaseInfo from './components/base-info.vue'
import AbilityAnalysis from './components/ability-analysis.vue'
import GoodsAnalysis from './components/goods-analysis.vue'
import FansPortrait from './components/fans-portrait.vue'
import AuthorRecommend from './components/author-recommend.vue'
import AddDouPopup from './components/add-dou-popup.vue'
import CxNavbar from './components/cx-navbar.vue'
import { getNumberShow, round, showToast } from '@/utils/tools'
import { getEvaluationDetail, estommission, unlockReport } from '@/services/module/evaluation'
import { gls } from '@/utils/storage'
import ValuationPosterPopup from './components/valuation-poster-popup.vue'
import IllustratePopup from './components/illustrate-popup.vue'
import { reportWxEvent, trackEvent } from '@/common/event'
import ShareSuccessPopup from './components/share-success-popup.vue'
import TeacherPopup from './components/teacher-popup.vue'
import { AUTH_ACCOUNT_PREVIEW } from '@/utils/const/parent-page'

export default {
  components: {
    TeacherPopup,
    ShareSuccessPopup,
    ValuationPosterPopup,
    CxNavbar,
    BaseInfo,
    AbilityAnalysis,
    GoodsAnalysis,
    FansPortrait,
    AuthorRecommend,
    AddDouPopup,
    IllustratePopup
  },
  data() {
    return {
      report_id: '',
      isShared: false,
      isFromHistory: false,
      douCurrent: {
        info: {}
      },
      goodsEstommission: {},
      reportInfo: {
        value: {},
        base: {},
        product: {
          sales_top3: []
        },
        ability: {},
        portrait: {
          age: [],
          city: [],
          gender: [],
          province: []
        },
        stats: {}
      },
      linkStyle: {
        border: 'none',
        display: 'flex',
        padding: '0',
        margin: '0',
        background: 'transparent'
      },
      bigLinkStyle: {
        border: 'none',
        padding: '0',
        margin: '0',
        display: 'flex',
        background: 'transparent',
        width: '620rpx',
        height: '124rpx',
        position: 'absolute',
        left: '66rpx',
        right: '66rpx',
        bottom: '66rpx',
        borderRadius: '124rpx'
      },
      timeOut: '',
      AUTH_ACCOUNT_PREVIEW
    }
  },
  onShareAppMessage(res) {
    if (res.from === 'button' && !this.isShared) {
      this.timeOut = setTimeout(() => {
        this.$refs.shareSuccessPopupRef.onOpen()
      }, 200)
    }
    return {
      title: '免费账号评估！全面了解你的账号情况',
      imageUrl: require('@cdn?27ac783b98f0'),
      path: `pagesB/valuation/index?channel_id=10021`
    }
  },
  onLoad(option) {
    reportWxEvent('valuationresultpage_view_')
    trackEvent('Valuationresultpage', 'View')
    if (option.report_id) {
      this.report_id = option.report_id
      this.isFromHistory = true
      this.getReportDetail()
    } else {
      this.reportInfo = JSON.parse(gls('valuationGenerateResultData'))
      this.report_id = this.reportInfo.report_id
      this.isShared = !this.report_id
      console.log('-------', JSON.parse(JSON.stringify(this.reportInfo)))
    }
    this.getDouList(option?.author_id)
  },
  onUnload() {
    clearTimeout(this.timeOut)
  },
  methods: {
    async getReportDetail() {
      const {
        data: { data, errCode, errMsg }
      } = await getEvaluationDetail({
        report_id: this.report_id
      })
      if (errCode !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      this.reportInfo = data
      this.isShared = !data.report_id
    },
    async getDouList(author_id) {
      this.$nextTick(() => {
        this.$refs.addDouPopupRef?.getDouList().then((res) => {
          this.douCurrent = res.filter((item) => item.author_id == author_id)[0]
          if (!this.isFromHistory) {
            this.getEstommission()
          }
        })
      })
    },
    async getEstommission() {
      const {
        data: { data, errCode, errMsg }
      } = await estommission({
        access_id: this.douCurrent?.access_id
      })
      if (errCode !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      this.goodsEstommission = data
    },
    openDou() {
      reportWxEvent('valuationresultpage_click_switch')
      trackEvent('Valuationresultpage', 'Click', 'Switch')
      this.$refs.addDouPopupRef.onOpen(this.douCurrent)
    },
    onSuccessDou(j) {
      this.douCurrent = j
      uni.redirectTo({
        url: `/pagesB/valuation/index?author_id=${this.douCurrent.author_id}`
      })
    },
    // 解锁报告
    async getUnlockReport() {
      const {
        data: { data, errCode, errMsg }
      } = await unlockReport({
        report_id: this.report_id
      })
      if (errCode !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      this.isShared = true
      this.getReportDetail()
    },
    // 去首页
    goHome() {
      // reportWxEvent('valuationresultpage_click_takegoods')
      // trackEvent('Valuationresultpage', 'Click', 'Takegoods')
      // uni.reLaunch({
      //   url: '/pages/index/index'
      // })
      reportWxEvent('valuationresultpage_click_addatutor')
      trackEvent('Valuationresultpage', 'Click', 'Addatutor')
      this.$refs.teacherPopupRef.onOpen()
    },
    // 生成海报
    async generatePoster() {
      reportWxEvent('valuationresultpage_click_pickupacourse')
      trackEvent('Valuationresultpage', 'Click', 'Pickupacourse')
      this.$refs.valuationPosterPopupRef.onOpen(this.douCurrent, this.reportInfo)
    },
    // 数据说明弹窗
    openIllustrate(isValue = true) {
      const text = isValue
        ? '估值金额是根据您的抖音账号粉丝数、带货转化、权重等维度综合计算所得，不代表实际交易价格。'
        : '权重是【蝉选】对平台用户的评分体系，权重越高，作品的基础流量池越大，更容易上热门哦~'
      this.$refs.illustratePopupRef.onOpen(text)
    },
    shareLocked() {
      console.log('已解锁的分享按钮')
      reportWxEvent('valuationresultpage_click_sharefriend')
      trackEvent('Valuationresultpage', 'Click', 'Sharefriend')
    },
    shareUnLock() {
      console.log('未解锁的分享按钮')
      reportWxEvent('valuationresultpage_click_sharefriendsunlock')
      trackEvent('Valuationresultpage', 'Click', 'Sharefriendsunlock')
      if (this.report_id) {
        this.getUnlockReport()
      }
    },
    getNumberShow,
    round
  }
}
</script>

<style scoped>
.head-bg {
  background: url('~@cdn?0ee22b4cf0b4') no-repeat;
  background-size: 100% auto;
}

.neck-bg {
  background: url('~@cdn?dd84df6f7890') no-repeat;
  background-size: 100% auto;
}

.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);
}

.bottom-share {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 492rpx;
  background: url('~@cdn?8e7dbcdae608') no-repeat;
  background-size: cover;
}

.gaussian {
  pointer-events: none;
  filter: blur(8px);
}
</style>
