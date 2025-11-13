<template>
  <div class="pl30 pr30 mt30">
    <div class="bg-f br24 overflow-hidden fs30 pt42 pl30 pr30 pb40">
      <div class="flex-center relative">
        <div
          class="w-422 bg-[#FFE9E2] br40 overflow-hidden h-68 flex align-items-center justify-content-around-between font-weight-600 relative"
        >
          <div
            v-for="(item, index) in navList"
            :key="index"
            :class="[navKey === index ? 'cfff' : 'text-[#FF7752]', 'z-10']"
            @click="changeNavKey(index)"
          >
            {{ item.name }}
          </div>
          <div
            :class="['br40 w-234 h-68 absolute top-0', navKey === 0 ? 'left-0' : 'right-0']"
            style="background: linear-gradient(180deg, #ff8d6e 0%, #ff6a42 100%)"
          ></div>
        </div>
        <div class="absolute right-0 top-0 flex-center h-68" @click="onClickRankTipsPopup">
          <img src="@cdn?75b096dfbe66" class="w-32 h-32" />
        </div>
      </div>
      <scroll-view v-if="navKey === 1" scroll-x class="mt42">
        <div class="flex">
          <div
            v-for="(item, index) in dayList"
            :key="index"
            :class="[
              'h-56 flex-center flex-shrink-0 fs24 pl28 pr28',
              dayCurrent === index ? 'bg-[#F5F5F5] br40 text-[#FF7752] font-weight-600' : ''
            ]"
            @click="onClickDay(index)"
          >
            {{ item.name }}
          </div>
        </div>
      </scroll-view>
      <ranking-table
        :current-tabs="currentTabs"
        :bank-list="bankList"
        :more-list="moreList"
        :mine-rank="mineRank"
        :nav-key="navKey"
        @onClickMore="onClickMore"
      ></ranking-table>
      <div id="ranking-button-bottom-id" :class="[isHistory ? 'h-10' : '', isHistory ? 'w-full' : '']">
        <ranking-button-bottom
          :class="[isHistory ? 'hidden' : '']"
          :mine-rank="mineRank"
          :current-tabs="currentTabs"
          :user-participant="userParticipant"
          @onApplication="onApplication"
          @onJoinTeam="onJoinTeam"
          @onClickTeamInviteDouPop="onClickTeamInviteDouPop"
          @onClickMoreDou="onClickMoreDou"
        ></ranking-button-bottom>
      </div>
    </div>
    <rank-tips-popup ref="rankTipsPopupRef"></rank-tips-popup>
  </div>
</template>
<script>
import { getDailyRankList, getSummaryRankList } from '../../../services/module/activity'
import { take } from 'ramda'
import { formatNumber } from '@/utils/tools'
import RankingTable from './ranking-table.vue'
import { formatTime } from '../../../utils/tools'
import { yesterday } from '../../../utils/date'
import RankTipsPopup from './rankTipsPopup.vue'
import RankingButtonBottom from './ranking-button-bottom.vue'

export default {
  name: 'RankingCard',
  components: { RankingButtonBottom, RankTipsPopup, RankingTable },
  props: {
    currentTabs: {
      type: Number,
      default: () => 0
    },
    dayList: {
      type: Array,
      default: () => []
    },
    userParticipant: {
      type: Array,
      default: () => []
    },
    period: {
      type: Number,
      default: () => 1
    },
    isHistory: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      navList: [
        {
          key: 0,
          name: '总榜'
        },
        {
          key: 1,
          name: '日榜'
        }
      ],
      dayCurrent: 0,
      navKey: 0,
      bankList: [],
      mineRank: [],
      moreList: []
    }
  },
  mounted() {
    this.getRankList()
    this.$nextTick(() => {
      const obInstance = this.createIntersectionObserver()
      obInstance.relativeToViewport({ bottom: 0 }).observe('#ranking-button-bottom-id', (res) => {
        this.$emit('setSwiperHeight', res)
      })
    })
  },
  methods: {
    formatNumber,
    take,
    changeNavKey(key) {
      this.navKey = key
      if (this.navKey === 0) {
        this.getRankList()
      } else {
        this.getDayRankList()
      }
      this.$emit('changeNavKey', this.navKey, this.dayCurrent)
    },
    async getRankList() {
      const {
        data: { data, errCode }
      } = await getSummaryRankList({
        region: 1 + this.currentTabs,
        period: this.period
      })
      this.bankList = data.top_10
      this.mineRank = data.mine
      this.moreList = data.mine |> take(1)
    },
    getApiList() {
      if (this.navKey === 0) {
        this.getRankList()
      } else {
        this.getDayRankList()
      }
    },
    async getDayRankList() {
      const {
        data: { data, errCode }
      } = await getDailyRankList({
        region: 1 + this.currentTabs,
        date: this.dayList[this.dayCurrent].value,
        period: this.period
      })
      this.bankList = data.top_10
      this.mineRank = data.mine
      this.moreList = data.mine |> take(1)
    },
    onClickMore() {
      if (this.moreList.length === 1) {
        this.moreList = this.mineRank
      } else {
        this.moreList = this.mineRank |> take(1)
      }
    },
    onClickDay(index) {
      const s = Date.parse(this.dayList[index]?.timeNumber)
      const t = new Date().getTime()
      if (s > t) {
        uni.showToast({ title: '未到达比赛日期，暂无榜单信息', icon: 'none' })
        return
      }
      this.dayCurrent = index
      this.$emit('changeNavKey', this.navKey, this.dayCurrent)
      this.getDayRankList()
    },
    getCurrentDay() {
      this.dayList.forEach((i, index) => {
        if (formatTime(yesterday()[0], 'YYYYMMDD') === i.value) {
          this.dayCurrent = index
        }
      })
    },
    onApplication() {
      this.$emit('onApplication')
    },
    onClickMoreDou() {
      this.$emit('onClickMoreDou')
    },
    onClickTeamInviteDouPop() {
      this.$emit('onClickTeamInviteDouPop')
    },
    onJoinTeam() {
      this.$emit('onJoinTeam', this.userParticipant[0]?.race_no ?? '')
    },
    onClickRankTipsPopup() {
      this.$refs.rankTipsPopupRef.onOpen()
    }
  }
}
</script>

<style scoped lang="scss"></style>
