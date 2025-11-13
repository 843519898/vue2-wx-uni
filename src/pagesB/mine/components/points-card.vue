<template>
  <div class="w-full grid grid-cols-2 gap-14 box-border mt-24 px-24">
    <div
      class="pl-32 pr-24 py-24 rounded-24 flex flex-col"
      style="background: linear-gradient(135deg, #fff 0%, #f7f7f7 100%); border: 4rpx solid #fff"
      @click="goCenter"
    >
      <div class="flex w-full justify-between box-border items-center">
        <div class="c-#333 text-28 font-600">积分中心</div>
        <img class="w-24 h-24" src="@cdn?d8cf2a54a30b" alt="" />
      </div>
      <div class="mt-20 flex w-full justify-between box-border items-center">
        <div class="c-#333 text-24 flex-shrink-0">今日待领取积分</div>
        <div class="flex items-center">
          <img class="w-42 h-42" src="@cdn?7c609dd70b9d" alt="" />
          <div class="ml-8 c-#FF5628 font-500 text-28">{{ getNumberKShow(totalScore) }}</div>
        </div>
      </div>
    </div>
    <div
      class="pl-32 pr-24 py-24 rounded-24 flex flex-col"
      style="background: linear-gradient(135deg, #fff 0%, #f7f7f7 100%); border: 4rpx solid #fff"
      @click="goMall"
    >
      <div class="flex w-full justify-between box-border items-center">
        <div class="c-#333 text-28 font-600 flex items-center">
          积分商城
          <!--          <div class="bg-[#FFECE7] text-[#FF5628] text-20 ml-8 border-[#FF5628] rounded-8 pt-3 pb-3 pl-12 pr-12">-->
          <!--            京东e卡-->
          <!--          </div>-->
        </div>
        <img class="w-24 h-24" src="@cdn?d8cf2a54a30b" alt="" />
      </div>
      <div class="mt-20 flex w-full justify-between box-border items-center">
        <div class="c-#333 text-24 flex-shrink-0">我的积分</div>
        <div class="flex items-center">
          <img class="w-42 h-42" src="@cdn?7c609dd70b9d" alt="" />
          <div v-if="points && points.score" class="ml-8 c-#FF5628 font-500 text-28">
            {{ getNumberKShow(points.score) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { waitingGetScore } from '@/services/module/points'
import { showToast } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { getNumberKShow } from '../../../utils/tools'
import { trackEvent, reportWxEvent } from '@/common/event'

export default {
  data() {
    return {
      totalScore: 0
    }
  },
  computed: {
    ...mapGetters('points', ['points'])
  },
  // mounted() {
  //   this.getData()
  // },
  methods: {
    getNumberKShow,
    goCenter() {
      trackEvent('Mine', 'Click', 'CenterScore')
      reportWxEvent('mine_click_centerscore')
      uni.navigateTo({ url: '/pages_points/points-center' })
    },
    goMall() {
      trackEvent('Mine', 'Click', 'ScoreShop')
      reportWxEvent('mine_click_scoreshop')
      uni.navigateTo({ url: '/pages_points/points-mall' })
    },
    async getData() {
      this.totalScore = 0
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await waitingGetScore()
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        this.totalScore = data?.waiting_get_score ?? 0
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
