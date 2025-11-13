<template>
  <div>
    <u-button @click="onClickApplicationPop">报名弹窗</u-button>
    <u-button @click="onClickparticipantDouPop">参赛抖音号弹窗</u-button>
    <u-button @click="onClickTeamInviteDouPop">团队邀请弹窗</u-button>
    <u-button @click="onClickRankTipsPopup">榜单数据说明弹窗</u-button>
    <u-button @click="onNavRules">跳转规则页</u-button>
    <application-popup ref="applicationPopupRef" />
    <participant-dou-popup
      ref="participantDouPopupRef"
      @onSignupMore="onClickApplicationPop"
      @onJoinTeam="onJoinTeam"
    />
    <join-team-popup ref="joinTeamPopupRef" />
    <team-invite-popup ref="teamInvitePopupRef" @onJoinTeam="onJoinTeam" />
    <rank-tips-popup ref="rankTipsPopupRef" />
  </div>
</template>
<script>
import ApplicationPopup from '@/pages_activity/promotion-competition/components/application-popup.vue'
import ParticipantDouPopup from '@/pages_activity/promotion-competition/components/participant-dou-popup.vue'
import JoinTeamPopup from '@/pages_activity/promotion-competition/components/join-team-popup.vue'
import TeamInvitePopup from '@/pages_activity/promotion-competition/components/team-invite-popup.vue'
import RankTipsPopup from '@/pages_activity/promotion-competition/components/rankTipsPopup.vue'

export default {
  components: { RankTipsPopup, TeamInvitePopup, JoinTeamPopup, ParticipantDouPopup, ApplicationPopup },
  methods: {
    onClickApplicationPop(region = 1) {
      this.$refs.applicationPopupRef.onOpen(region)
    },
    onClickparticipantDouPop(region = 4) {
      this.$refs.participantDouPopupRef.onOpen(region)
    },
    onJoinTeam(race_no) {
      this.$refs.joinTeamPopupRef.onOpen(race_no)
    },
    onClickTeamInviteDouPop() {
      this.$refs.teamInvitePopupRef.onOpen()
    },
    onClickRankTipsPopup() {
      this.$refs.rankTipsPopupRef.onOpen()
    },
    onNavRules() {
      uni.navigateTo({
        url: '/pages_activity/promotion-competition/rules'
      })
    }
  }
}
</script>
