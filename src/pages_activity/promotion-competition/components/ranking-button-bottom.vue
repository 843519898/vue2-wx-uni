<template>
  <div>
    <div v-if="userParticipant.length > 0 && currentTabs === 3">
      <div class="flex justify-content-space-between nowrap mt25">
        <div class="flex align-items-center" @click="onClickMoreDou">
          <div class="fs24 c666">已报名（{{ userParticipantList.length }}）</div>
          <div
            v-for="(item, index) in take(3)(userParticipantList)"
            :key="index"
            class="w-72 h-72 bg-f flex-center br72"
            :style="{
              transform: `translateX(-${index * 20}rpx)`
            }"
          >
            <img :src="item.avatar" class="w-64 h-64 br64 flex-shrink-0" />
            <div
              v-if="index === 2"
              class="w-64 h-64 br64 absolute flex-center"
              style="background: rgb(0 0 0 / 50%)"
            >
              <img src="@cdn?84a5d190d1be" class="w-32 h-32" />
            </div>
          </div>
        </div>
        <div class="flex-shrink-0 flex align-items-center" style="transform: translateX(-20rpx)">
          <u-button
            type="primary"
            plain
            color="#FF7752"
            :custom-style="{
              width: '124rpx',
              height: '80rpx',
              borderRadius: '12rpx 0 0 12rpx',
              fontSize: '28rpx',
              fontWeight: 600
            }"
            @click="onJoinTeam"
            >加入
          </u-button>
          <u-button
            type="primary"
            plain
            color="#ffffff"
            :custom-style="{
              width: '174rpx',
              height: '80rpx',
              borderRadius: '0 12rpx 12rpx 0',
              fontSize: '28rpx',
              fontWeight: 600,
              background: 'linear-gradient(180deg, #FF8D6E 0%, #FF6A42 100%)',
              marginLeft: '-4rpx',
              border: '2rpx solid #FF7752'
            }"
            @click="onClickTeamInviteDouPop"
            >邀请成员
          </u-button>
        </div>
      </div>
      <u-button
        type="primary"
        plain
        color="#ffffff"
        :custom-style="{
          height: '92rpx',
          borderRadius: '12rpx',
          fontSize: '36rpx',
          fontWeight: 600,
          background: 'linear-gradient(180deg, #FF8D6E 0%, #FF6A42 100%)',
          marginTop: '32rpx'
        }"
        @click="onClickGoods"
        >带货提升GMV
      </u-button>
    </div>
    <div v-else-if="userParticipant.length > 0" class="pt34">
      <div class="flex">
        <u-button
          type="primary"
          plain
          color="#FF7752"
          :custom-style="{
            height: '80rpx',
            borderRadius: '12rpx',
            fontSize: '28rpx',
            fontWeight: 500,
            border: '1px solid #FF7752'
          }"
          @click="onApplication"
          >报名更多抖音号
        </u-button>
        <u-button
          type="primary"
          plain
          color="#ffffff"
          :custom-style="{
            height: '80rpx',
            borderRadius: '12rpx',
            fontSize: '28rpx',
            fontWeight: 500,
            background: 'linear-gradient(180deg, #FF8D6E 0%, #FF6A42 100%)',
            marginLeft: '18rpx'
          }"
          @click="onClickGoods"
          >带货提升GMV
        </u-button>
      </div>
    </div>
    <div v-else>
      <u-button
        type="primary"
        plain
        color="#ffffff"
        :custom-style="{
          width: '630rpx',
          height: '92rpx',
          borderRadius: '12rpx',
          fontSize: '36rpx',
          fontWeight: 600,
          background: 'linear-gradient(180deg, #FF8D6E 0%, #FF6A42 100%)'
        }"
        @click="onApplication"
        >立即报名
      </u-button>
      <div class="flex-center mt24">
        <span class="c999 fs20 mr6"><span class="c666">参与方式：</span>{{ textTitle }}</span>
        <img src="@cdn?baec47367813" class="w-20 h-20" @click="navGuide" />
      </div>
    </div>
  </div>
</template>
<script>
import { take } from 'ramda'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'RankingButtonBottom',
  props: {
    currentTabs: {
      type: Number,
      default: () => 0
    },
    userParticipant: {
      type: Array,
      default: () => []
    },
    mineRank: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    textTitle() {
      switch (this.currentTabs) {
        case 0:
          return '带货等级L0-2达人可报名，使用蝉选进行橱窗带货即可'
        case 1:
          return '带货等级L3-4达人可报名，使用蝉选进行橱窗带货即可'
        case 2:
          return '带货等级Lv5及以上达人可报名，使用蝉选进行橱窗带货即可'
        case 3:
          return '一个蝉选账号只能加入一个团队'
        default:
          return ''
      }
    },
    userParticipantList() {
      return this.userParticipant[0]?.participant ?? []
    }
  },
  methods: {
    take,
    onApplication() {
      this.$emit('onApplication')
    },
    onClickGoods() {
      trackEvent('StudentPromotion', 'Click', 'LiftGMVCargo')
      reportWxEvent('studentpromotion_click_liftgmvcargo')
      uni.navigateTo({
        url: '/pagesC/selectGoods/index'
      })
    },
    onJoinTeam() {
      this.$emit('onJoinTeam', this.userParticipant[0]?.race_no ?? '')
    },
    onClickTeamInviteDouPop() {
      this.$emit('onClickTeamInviteDouPop')
    },
    onClickMoreDou() {
      this.$emit('onClickMoreDou')
    },
    navGuide() {
      uni.navigateTo({
        url: '/pages_activity/promotion-competition/guide'
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
