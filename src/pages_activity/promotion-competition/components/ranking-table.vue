<template>
  <div>
    <table class="u-table-competition w100p mt40">
      <tr class="u-tr-th">
        <th class="min-w-100 max-w-100 justify-content-center">排名</th>
        <th v-if="currentTabs === 3" class="justify-content-center">团队名</th>
        <th v-if="currentTabs === 3" class="justify-content-center">成员人数</th>
        <th v-if="currentTabs !== 3" class="justify-content-center">达人</th>
        <th class="justify-content-center">GMV</th>
        <th class="min-w-180 max-w-180 justify-content-end pr18">预估奖励</th>
      </tr>
      <tr v-for="(item, index) in bankList" :key="index" class="table">
        <td class="min-w-100 max-w-100 justify-content-center">
          <div v-if="item.rank === 1">
            <img src="@cdn?7cba748fd58c" class="w-40 h-40" />
          </div>
          <div v-else-if="item.rank === 2">
            <img src="@cdn?200c6ace562f" class="w-40 h-40" />
          </div>
          <div v-else-if="item.rank === 3">
            <img src="@cdn?af7a7dda030b" class="w-40 h-40" />
          </div>
          <div v-else class="c999">
            {{ item.rank }}
          </div>
        </td>
        <td v-if="currentTabs === 3" class="justify-content-center">
          <span class="font-weight-500 ml14 ellipsis-1">{{ item.team_name }}</span>
        </td>
        <td v-if="currentTabs === 3" class="justify-content-center">
          <span class="font-weight-500 ml14 ellipsis-1">{{ item.participant_count }}</span>
        </td>
        <td v-if="currentTabs !== 3">
          <img :src="item.avatar" class="w-60 h-60 br60 ml10 flex-shrink-0" />
          <span class="font-weight-500 ml14 ellipsis-1">{{ item.nickname }}</span>
        </td>
        <td class="num-font font-weight-600 justify-content-center">{{ formatNumber(item.gmv) }}</td>
        <td class="min-w-180 max-w-180 justify-content-end pr18" style="white-space: pre">
          {{ isRankPrize(currentTabs, item.rank, navKey) }}
        </td>
      </tr>
    </table>
    <div v-if="bankList.length === 0" class="flex-center pt184 pb184">
      <img src="@cdn?5081452f6ae9" class="w-228 h-304" />
    </div>
    <div v-for="(item, index) in moreList" :key="index" class="bg-[#F5F5F5] flex align-items-center h-104">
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
    <div v-if="mineRank.length > 1" class="flex-center pt24" @click="onClickMore">
      <span class="fs24 c666">参赛抖音号 ({{ mineRank.length }}) </span>
      <img
        src="@cdn?f4b24bc76484"
        :class="['w-24 h-24', moreList.length === 1 ? '' : 'rotate-img']"
        style="transition: all 300ms"
      />
    </div>
  </div>
</template>
<script>
import { formatNumber } from '@/utils/tools'
import { isRankPrize } from '../prize'

export default {
  name: 'RankingTable',
  props: {
    currentTabs: {
      type: Number,
      default: () => 0
    },
    bankList: {
      type: Array,
      default: () => []
    },
    moreList: {
      type: Array,
      default: () => []
    },
    mineRank: {
      type: Array,
      default: () => []
    },
    navKey: {
      type: Number,
      default: () => 0
    }
  },
  computed: {
    isDayRanking() {
      return this.navKey === 1
    }
  },
  methods: {
    formatNumber,
    isRankPrize,
    onClickMore() {
      this.$emit('onClickMore')
    }
  }
}
</script>

<style scoped lang="scss">
.rotate-img {
  rotate: 180deg;
}
</style>
