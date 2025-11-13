<template>
  <div
    class="fixed bottom-0 left-0 right-0 bg-[#ff683f] pl30 pr30 safe-area-padding"
    style="z-index: 100; box-shadow: 0 -2px 8px 0 #00000014"
  >
    <div class="bg-f pl30 pr30 pb30 pt30" style="border-radius: 0 0 24rpx 24rpx">
      <scroll-view scroll-y class="max-h-800">
        <div
          v-for="(item, index) in moreList"
          :key="index"
          class="bg-[#F5F5F5] flex align-items-center justify-content-space-between h-104"
        >
          <div class="c999 fs24 w-100 flex-shrink-0 text-align-center">{{ item.rank }}</div>
          <div v-if="currentTabs === 3" class="c333 font-weight-500 fs24 flex-1 flex-center">
            <div class="ellipsis-1">{{ item.team_name }}</div>
          </div>
          <div v-if="currentTabs === 3" class="c333 font-weight-500 fs24 flex-1 flex-center">
            <div class="ellipsis-1">{{ item.participant_count }}</div>
          </div>
          <div v-if="currentTabs !== 3" class="c333 font-weight-500 fs24 flex-1 flex align-items-center">
            <img :src="item.avatar" class="w-60 h-60 br36 mr14 flex-shrink-0 ml10" />
            <div class="ellipsis-1">{{ item.nickname }}</div>
          </div>
          <div class="c333 fs24 num-font font-weight-600 flex-1 text-align-center">
            {{ formatNumber(item.gmv) }}
          </div>
          <div
            class="min-w-180 max-w-180 c999 fs24 flex justify-content-end flex-1 pr18 box-sizing-border-box"
            style="white-space: pre"
          >
            {{ isRankPrize(currentTabs, item.rank, navKey) }}
          </div>
        </div>
      </scroll-view>
      <div v-if="mineRank.length > 1" class="flex-center pt24" @click="onClickMore">
        <span class="fs24 c666">参赛抖音号 ({{ mineRank.length }}) </span>
        <img
          src="@cdn?f4b24bc76484"
          :class="['w-24 h-24', moreList.length === 1 ? '' : 'rotate-img']"
          style="transition: all 300ms"
        />
      </div>
      <ranking-button-bottom
        :class="[isHistory ? 'hidden' : '']"
        :mine-rank="mineRank"
        :current-tabs="currentTabs"
        :user-participant="userParticipant"
        :nav-key="navKey"
        @onApplication="onApplication"
        @onJoinTeam="onJoinTeam"
        @onClickTeamInviteDouPop="onClickTeamInviteDouPop"
        @onClickMoreDou="onClickMoreDou"
      ></ranking-button-bottom>
    </div>
  </div>
</template>
<script>
import { getDailyRankList, getSummaryRankList } from '../../../services/module/activity'
import { take } from 'ramda'
import { formatNumber } from '@/utils/tools'
import RankingButtonBottom from './ranking-button-bottom.vue'
import { isRankPrize } from '../prize'

export default {
  name: 'BottomApplication',
  components: { RankingButtonBottom },
  props: {
    currentTabs: {
      type: Number,
      default: () => 0
    },
    userParticipant: {
      type: Array,
      default: () => []
    },
    dayList: {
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
      mineRank: [],
      moreList: [],
      navKey: 0
    }
  },
  computed: {
    textTitle() {
      switch (this.currentTabs) {
        case 0:
          return '抖音达人带货等级L0～2'
        case 1:
          return '抖音达人带货等级L3～4'
        case 2:
          return '抖音达人带货等级L5及L5以上'
        case 3:
          return '一个蝉选账号只能加入一个团队'
        default:
          return ''
      }
    },
    userParticipantList() {
      return this.userParticipant[0]?.participant ?? []
    },
    isDayRanking() {
      return this.navKey === 1
    }
  },
  methods: {
    formatNumber,
    isRankPrize,
    async getRankList() {
      this.navKey = 0
      const {
        data: { data, errCode }
      } = await getSummaryRankList({
        region: 1 + this.currentTabs,
        period: this.period
      })
      this.mineRank = data.mine
      this.moreList = data.mine |> take(1)
    },
    async getDayRankList(dayCurrent = 0) {
      this.navKey = 1
      const {
        data: { data, errCode }
      } = await getDailyRankList({
        region: 1 + this.currentTabs,
        date: this.dayList[dayCurrent].value,
        period: this.period
      })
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
    }
  }
}
</script>
<style scoped lang="scss">
.rotate-img {
  rotate: 180deg;
}
</style>
