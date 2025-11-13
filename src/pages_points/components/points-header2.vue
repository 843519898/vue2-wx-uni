<template>
  <div class="page h-600 relative">
    <u-navbar
      :title="isMall ? '积分商城' : '积分中心'"
      :auto-back="false"
      left-icon-color="#fff"
      :title-style="{ color: '#fff', fontSize: '34rpx' }"
      placeholder
      bg-color="transparent"
      @leftClick="onLeftClick"
    ></u-navbar>
    <!--  底部背景图  -->
    <div
      style="background: linear-gradient(180deg, rgb(255 119 68 / 0%) 0%, #f5f5f5 100%)"
      class="w-full absolute bottom-0 h-206"
    ></div>
    <!--  蝉蝉图标  -->
    <!--    <img class="right-0 top-170 absolute w-470 h-320" src="@cdn?20566bfcadc8" alt="" />-->
    <!--  规则  -->
    <div class="rules absolute right-0 bottom-326 text-20 c-#fff pl-22 py-10 pr-10" @click="goRules">规则</div>
    <!--  跳转按钮 积分中心/商城 -->
    <div class="skip-button absolute right-24 bottom-206 flex-center px-20 py-16">
      <template v-if="!isMall">
        <div class="flex-center" @click="goMall">
          <img class="w-32 h-32" src="@cdn?3a322abf4c20" alt="" />
          <div class="text-24 font-600 c-#FF5628 ml-8">积分商城</div>
        </div>
      </template>
      <template v-else>
        <div class="flex-center" @click="goCenter">
          <div class="text-24 c-#FF5628 font-600">积分中心赚积分</div>
          <img class="w-24 h-24" src="@cdn?fdbe7e8e4ba5" alt="" />
        </div>
      </template>
    </div>
    <!--  积分数字模块  -->
    <div class="absolute left-42 bottom-206">
      <!--      <u-count-to-->
      <!--        ref="uCountTo"-->
      <!--        font-size="40rpx"-->
      <!--        separator=","-->
      <!--        :bold="true"-->
      <!--        :start-val="oldVal"-->
      <!--        :end-val="newVal"-->
      <!--        :duration="1000"-->
      <!--        :autoplay="false"-->
      <!--        color="#fff"-->
      <!--      ></u-count-to>-->
      <div class="c-#fff text-36 font-600 num-font">{{ getNumberKShow(newVal, true, true) }}</div>
      <div class="flex-center h-52 leading-52 mt-6" @click="goDetail">
        <img class="w-52 h-52" src="@cdn?e0c182c25451" alt="" />
        <div class="ml-12 flex-center c-#fff text-24">
          <div>积分明细</div>
          <img class="w-24 h-24 ml-2" src="@cdn?44f756d9a96c" alt="" />
        </div>
      </div>
      <div v-if="isLogin" class="absolute -bottom-30 text-20 c-#fff w-max">
        <template v-if="newVal >= 100">当前积分排第{{ points.rank }}名</template>
        <template v-else>积分超过100展示排名</template>
      </div>
    </div>
  </div>
</template>
<script>
import { formatNumber, getNumberKShow } from '../../utils/tools'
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
      go: false,
      oldVal: 0,
      newVal: 0,
      initFlag: false
    }
  },
  computed: {
    ...mapGetters('points', ['points']),
    ...mapGetters('user', ['token']),
    isLogin() {
      return this.token
    }
  },
  watch: {
    points: {
      handler(val, oldVal) {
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
    getNumberKShow,
    formatNumber,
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
  background-image: url('~@cdn?6c5763f1ebe9');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
