<template>
  <div class="page relative">
    <u-navbar
      title="积分中心"
      :auto-back="false"
      left-icon-color="#1D2129"
      :title-style="{ color: '#1D2129', fontSize: '36rpx', fontWeight: '500' }"
      placeholder
      bg-color="transparent"
      @leftClick="onLeftClick"
    ></u-navbar>
    <div class="relative pt-16">
      <div class="bg-transparent rounded-24 mx-24 relative z-1">
        <img src="@cdn?3325d81e725b" class="w-full h-268 z-2 relative" alt="" />
        <div class="absolute z-3 w-full h-268 px-24 py-32 box-border bg-transparent left-0 top-0">
          <div class="flex items-center">
            <img src="@cdn?439f602d55cf" class="w-28 h-28" alt="" />
            <span class="fs-28 fw-500 mx-8">我的积分</span>
            <img
              src="@cdn?178ee08a6226"
              class="w-24 h-24"
              alt=""
              @click="showTips('我的积分', '所有蝉选积分汇总')"
            />
          </div>
          <div class="mt-16 h-56">
            <span class="text-#1D2129 text-56 font-800">{{ formatKOrM(currentScore) }}</span>
            <span class="text-#86909C text-24 font-400 ml-16"
              >当前积分价值: ¥{{ getScorePrice(currentScore) }}</span
            >
          </div>
          <div class="border-bottom-4 mt-24 mb-24"></div>
          <div class="flex justify-between">
            <div class="flex items-center text-#1D2129">
              <span class="text-24">待结算积分激励</span>
              <span class="text-32 font-800 mx8"> {{ formatKOrM(currentPendingScore) }}</span>
              <img
                src="@cdn?178ee08a6226"
                class="w-24 h-24"
                alt=""
                @click="showTips('待结算积分激励', '待结算与到账的积分汇总')"
              />
            </div>
            <div class="text-#86909C text-20 flex items-end leading-[2]">次月 10-15 日固定结算</div>
          </div>
        </div>
        <img src="@cdn?9481ef840403" class="w-300 h-73 absolute right-14 top-12 z-10" alt="" @click="goMall" />
        <div class="flex pt-20 mt--32 bg-white text-#4E5969 text-24 rounded-b-24">
          <div class="flex-1 h-80 flex-center" @click="goDetail">
            <img class="mr-8 w-28 h-28" src="@cdn?df2c80fe2ef6" alt="" />
            <span class="leading-[1]">积分明细</span>
          </div>
          <div class="flex-1 h-80 flex-center" @click="goRules">
            <img class="mr-8 w-28 h-28" src="@cdn?cd511a80f144" alt="" />
            <span class="leading-[1]">积分规则</span>
          </div>
        </div>
      </div>
    </div>
    <u-popup :show="showTipsPopup" mode="center" :round="16" :custom-style="{ width: `85%` }">
      <div class="relative text-align-center p-48">
        <div class="absolute right-32 top-32" @click="showTipsPopup = false">
          <img src="@cdn?e5234fd1e925" class="w-32 h-32" alt="" />
        </div>
        <div class="text-#111111 text-36 font-500">{{ tipsPopup.title }}</div>
        <div class="text-#4E5969 text-28 mt-20">{{ tipsPopup.desc }}</div>
      </div>
    </u-popup>

    <!--  蝉蝉图标  -->
    <!--    <img class="right-0 top-170 absolute w-470 h-320" src="@cdn?20566bfcadc8" alt="" />-->
    <!--  规则  -->
    <!--    <div class="rules absolute right-0 bottom-326 text-20 c-#fff pl-22 py-10 pr-10" @click="goRules">规则</div>-->
    <!--    &lt;!&ndash;  跳转按钮 积分中心/商城 &ndash;&gt;-->
    <!--    <div class="skip-button absolute right-24 bottom-206 flex-center px-20 py-16">-->
    <!--      <template v-if="!isMall">-->
    <!--        <div class="flex-center" @click="goMall">-->
    <!--          <img class="w-32 h-32" src="@cdn?3a322abf4c20" alt="" />-->
    <!--          <div class="text-24 font-600 c-#FF5628 ml-8">积分商城</div>-->
    <!--        </div>-->
    <!--      </template>-->
    <!--      <template v-else>-->
    <!--        <div class="flex-center" @click="goCenter">-->
    <!--          <div class="text-24 c-#FF5628 font-600">积分中心赚积分</div>-->
    <!--          <img class="w-24 h-24" src="@cdn?fdbe7e8e4ba5" alt="" />-->
    <!--        </div>-->
    <!--      </template>-->
    <!--    </div>-->
    <!--    &lt;!&ndash;  积分数字模块  &ndash;&gt;-->
    <!--    <div class="absolute left-42 bottom-206">-->
    <!--      <div class="c-#fff text-36 font-600 num-font">{{ getNumberKShow(newVal, true, true) }}</div>-->
    <!--      <div class="flex-center h-52 leading-52 mt-6" @click="goDetail">-->
    <!--        <img class="w-52 h-52" src="@cdn?e0c182c25451" alt="" />-->
    <!--        <div class="ml-12 flex-center c-#fff text-24">-->
    <!--          <div>积分明细</div>-->
    <!--          <img class="w-24 h-24 ml-2" src="@cdn?44f756d9a96c" alt="" />-->
    <!--        </div>-->
    <!--      </div>-->
    <!--      <div v-if="isLogin" class="absolute -bottom-30 text-20 c-#fff w-max">-->
    <!--        <template v-if="newVal >= 100">当前积分排第{{ points.rank }}名</template>-->
    <!--        <template v-else>积分超过100展示排名</template>-->
    <!--      </div>-->
    <!--    </div>-->
  </div>
</template>
<script>
import { formatNumber, getNumberKShow, formatKOrM } from '../../utils/tools'
import { mapGetters } from 'vuex'
import { updateScore } from '@/pages_points/points'
import { cmmRoutes } from '@/routes'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  props: {
    isMall: {}
  },
  data() {
    return {
      showTipsPopup: false,
      tipsPopup: {
        title: '',
        desc: ''
      }
    }
  },
  computed: {
    ...mapGetters('points', ['points']),
    ...mapGetters('user', ['token', 'info']),
    isLogin() {
      return this.token
    },
    currentScore() {
      return this.points && this.points.score !== undefined ? this.points.score : 0
    },
    currentPendingScore() {
      return this.points && this.points.pending_settlement_score !== undefined
        ? this.points.pending_settlement_score
        : 0
    }
  },
  async mounted() {
    await updateScore()
  },
  methods: {
    formatKOrM,
    getNumberKShow,
    formatNumber,
    showTips(title, desc) {
      this.tipsPopup.title = title
      this.tipsPopup.desc = desc
      this.showTipsPopup = true
    },
    goRules() {
      reportWxEvent('centerscore_click_rule')
      trackEvent('CenterScore', 'Click', 'Rule')
      uni.navigateTo({ url: '/pages_points/points-rules' })
    },
    goCenter() {
      reportWxEvent('scoreshop_click_centerscoreget')
      trackEvent('ScoreShop', 'Click', 'CenterScoreGet')
      uni.navigateTo({ url: '/pages_points/points-center' })
    },
    goMall() {
      reportWxEvent('centerscore_click_scoreshop')
      trackEvent('CenterScore', 'Click', 'ScoreShop')
      uni.navigateTo({ url: '/pages_points/points-mall' })
    },
    goDetail() {
      if (this.isMall) {
        reportWxEvent('scoreshop_click_scoredetail')
        trackEvent('ScoreShop', 'Click', 'ScoreDetail')
      } else {
        reportWxEvent('centerscore_click_scoredetail')
        trackEvent('CenterScore', 'Click', 'ScoreDetail')
      }
      if (!this.token) {
        cmmRoutes.nav2_login()
        return
      }
      uni.navigateTo({ url: '/pages_points/points-detail' })
    },
    onLeftClick() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    },
    getScorePrice(score) {
      const price = Math.floor(score / 10) / 100
      return price.toFixed(2)
    }
  }
}
</script>
<style scoped lang="scss">
.rules {
  background: rgb(255 255 255 / 40%);
  border: 1px solid rgb(255 255 255 / 71%);
  border-radius: 40rpx 0 0 40rpx;
  backdrop-filter: blur(10px);
}

.skip-button {
  background: #fff;
  border-radius: 46rpx;
  box-shadow: 0 -2px 6.2px 0 rgb(255 89 43 / 24%) inset, 0 4px 9px 0 rgb(255 86 40 / 76%);
}

.page {
  background-image: url('~@cdn?931289a192d9');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
