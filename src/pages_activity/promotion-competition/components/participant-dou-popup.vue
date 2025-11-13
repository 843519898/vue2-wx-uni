<template>
  <div>
    <u-popup :show="show" :round="16">
      <div class="min-h-800 max-h-1214 flex flex-direction-column">
        <div class="w-full h-96 flex-center relative">
          <div class="text-#323233 text-32 font-500">{{ name }}</div>
          <div class="p-24 absolute right-0" @click="onClose">
            <img src="@cdn?2992383be4ef" class="w-24 h-24" />
          </div>
        </div>
        <div class="mt-8 flex-1">
          <scroll-view scroll-y class="px-24">
            <div
              v-for="(item, index) in list"
              :key="item"
              class="w-702 h-120 border-b-1 border-b-solid border-b-#0000000c flex items-center px-32 box-border"
              :class="{ 'border-none!': index === list.length - 1 }"
            >
              <div class="w-76 h-76 border-2 border-solid border-#e9ebf0 flex-center rounded-full overflow-hidden">
                <u-image width="76rpx" height="76rpx" :src="item.avatar" border-radius="999rpx" />
              </div>
              <div class="ml-28">
                <div class="text-#333 text-28 font-500">{{ item.nickname }}</div>
                <div v-if="region !== 4" class="mt-4 text-#999 text-24">抖音号：{{ item.dy_id }}</div>
              </div>
            </div>
          </scroll-view>
        </div>
        <div class="w-full mb-8">
          <div class="w-full h-2 bg-#f1f1f1"></div>
          <div
            v-if="region !== 4"
            class="ml-30 mt-24 w-690 h-84 rounded-12 flex-center"
            style="background: linear-gradient(180deg, #ff8d6e 0%, #ff6a42 100%)"
            @click="onSignupMore"
          >
            <div class="text-white text-34 font-600">报名更多抖音号</div>
          </div>
          <div v-else class="flex-center mt-24">
            <div class="w-312 h-84 rounded-12 flex-center" style="border: 1px solid #ff7752" @click="onJoinTeam">
              <div class="text-#ff7752 text-34 font-600">加入团队</div>
            </div>
            <div class="w-312 h-84 rounded-12 flex-center bg-#ff7752 ml-22" @click="onInvite(participant)">
              <div class="text-white text-34 font-600">邀请更多成员</div>
            </div>
          </div>
        </div>
      </div>
    </u-popup>
    <invite-popup ref="invitePopupRef" />
  </div>
</template>
<script>
import { competition_getUserParticipant } from '@/services/module/activity'
import { showToast } from '@/utils/tools'
import { regionList, truncateString } from '@/pages_activity/promotion-competition/const'
import InvitePopup from '@/pages_activity/promotion-competition/components/invite-popup.vue'

export default {
  name: 'ParticipantDouPopup',
  components: { InvitePopup },
  data() {
    return {
      show: false,
      participant: null,
      region: 1,
      race_no: ''
    }
  },
  computed: {
    list() {
      return this.participant?.participant ?? []
    },
    name() {
      if (this.region === 4) {
        return `${regionList.find((it) => it.id === this.region).name}-${truncateString(
          this.list[0]?.team_name ?? '未知团队'
        )}成员 ${this.list?.length ?? 0}`
      }
      return regionList.find((it) => it.id === this.region).name + '-已报名抖音号' + this.list.length
    }
  },
  methods: {
    onJoinTeam() {
      this.onClose()
      this.$emit('onJoinTeam', this.race_no)
    },
    onInvite(participant = '') {
      this.onClose()
      this.$refs.invitePopupRef.onOpen(participant)
    },
    onOpen(region = 1) {
      this.region = region
      this.getUserParticipant()
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onSignupMore() {
      this.onClose()
      this.$emit('onSignupMore', this.region)
    },
    async getUserParticipant() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await competition_getUserParticipant()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.participant = data.find((it) => it.region === this.region) ?? null
        console.log('getUserParticipant', this.participant)
        this.race_no = this.participant?.race_no ?? ''
        console.log('data', data)
      } catch (e) {
        console.log('err', e)
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
