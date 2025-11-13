<template>
  <div class="page relative pb-48">
    <u-navbar
      title="积分商城"
      :auto-back="false"
      left-icon-color="#1D2129"
      :title-style="{ color: '#1D2129', fontSize: '36rpx', fontWeight: '500' }"
      placeholder
      bg-color="transparent"
      @leftClick="onLeftClick"
    ></u-navbar>
    <div class="relative pt-24">
      <div
        class="rounded-24 mx-24 p-32 relative z-1 flex"
        style="background: rgb(255 255 255 / 40%); border: 1px solid #fff; backdrop-filter: blur(2px)"
      >
        <div class="flex-1">
          <div class="flex items-center">
            <span class="text-#1D2129 text-28 font-500">我的积分</span>
            <img
              src="@cdn?178ee08a6226"
              class="w-24 h-24 ml-8"
              alt=""
              @click="showTips('我的积分', '所有蝉选积分获取汇总')"
            />
          </div>
          <div class="flex items-center mt-16">
            <span class="text-#FF5628 text-48 font-600">{{ formatKOrM(points.score) }}</span>
          </div>
          <div class="flex items-center mt-16" @click="goDetail">
            <img src="@cdn?9e04d9fe5e11" class="w-24 h-24" alt="" />
            <span class="text-#4E5969 text-24 mx-8">查看积分明细</span>
            <img src="@cdn?08ed6018ce3f" class="w-24 h-24" alt="" />
          </div>
        </div>
        <div class="flex-1 flex flex-col justify-content-space-between pt-2">
          <div class="flex items-center">
            <span class="text-#4E5969 text-24 font-400">已兑换的积分</span>
            <img
              src="@cdn?178ee08a6226"
              class="w-24 h-24 ml-8"
              alt=""
              @click="showTips('已兑换的积分', '已兑换与支出的积分汇总')"
            />
          </div>
          <div class="flex items-end pt-4">
            <span class="text-#1D2129 text-30 pb-3 mr-4">¥</span>
            <span class="text-#1D2129 text-42">{{ ((points.recorded_score || 0) / 1000).toFixed(2) }}</span>
          </div>
          <div class="text-#4E5969 text-24">共&nbsp;{{ formatNumber(points.recorded_score || 0) }}&nbsp;积分</div>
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
      },
      go: false,
      oldVal: 0,
      newVal: 0,
      initFlag: false
    }
  },
  computed: {
    ...mapGetters('points', ['points']),
    ...mapGetters('user', ['token', 'info']),
    isLogin() {
      return this.token
    }
  },
  watch: {
    points: {
      handler(val, oldVal) {
        console.log('积分积分', val, oldVal)
        this.newVal = val.score
        this.oldVal = oldVal.score
        // if (!this.initFlag) this.$refs.uCountTo.start()
        // else {
        //   this.$refs.uCountTo.displayValue = formatNumber(this.newVal)
        // }
      }
    }
  },
  async mounted() {
    this.initFlag = true
    await updateScore()
    this.initFlag = false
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
    }
  }
}
</script>
<style scoped lang="scss">
.page {
  background-image: url('~@cdn?ce2b32cf0b3f');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
