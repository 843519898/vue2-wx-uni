<template>
  <u-overlay :show="show">
    <div class="w-100vw h-100vh flex-center flex-direction-column">
      <div
        class="w-638 h-888 rounded-28 flex items-center flex-direction-column"
        style="background: linear-gradient(180deg, #ffd3c7 0%, #fff 34.96%)"
      >
        <div class="text-[#111111] fs48 font-weight-600 mt64">{{ inviteInfo.team_name }}</div>
        <div class="c666 fs24 mt4">邀请你加入</div>
        <img src="@cdn?39c7daa63560" class="mt-32 w-496 h-426" />
        <img src="@cdn?66c7e46339c6" class="mt-20 w-466 h-52" />
        <div
          class="mt-54 w-566 h-84 rounded-12 flex-center text-white text-34 font-500"
          style="background: linear-gradient(180deg, #ff8d6e 0%, #ff6a42 100%)"
          @click="onJoinTeam"
        >
          立即加入
        </div>
      </div>
      <img src="@cdn?de23eb8f593a" class="w-80 h-80 mt-30" @click="onClose" />
    </div>
  </u-overlay>
</template>
<script>
import { competition_getTeamInfo } from '@/services/module/activity'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'TeamInvitePopup',
  data() {
    return {
      show: false,
      scene: '',
      inviteInfo: {
        team_name: ''
      }
    }
  },
  methods: {
    onOpen(scene = '') {
      this.scene = scene
      this.getInviteInfo()
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onJoinTeam() {
      trackEvent('StudentPromotionAdd', 'Click', 'joinNow')
      reportWxEvent('studentpromotionadd_click_joinnow')
      this.onClose()
      this.$emit('onJoinTeam', this.scene)
    },
    async getInviteInfo() {
      const {
        data: { data, errCode, errMsg }
      } = await competition_getTeamInfo({
        race_no: this.scene
      })
      this.inviteInfo = data
    }
  }
}
</script>
