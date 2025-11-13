<template>
  <div class="pl30 pr30 mt30">
    <div class="br24 bg-f pl30 pr30 pt38 pb30">
      <img src="@cdn?56c7e4bcaf6e" class="w-432 h-86" />
      <div class="flex justify-content-space-between mt30">
        <img
          :src="currentTabs === 2 ? require('@cdn?4e4469bae175') : require('@cdn?15eb143e47f8')"
          class="w-200 h-254 flex-shrink-0"
        />
        <img
          :src="
            currentTabs === 0
              ? require('@cdn?452cd32471f1')
              : currentTabs === 1
              ? require('@cdn?dfb93330a9bb')
              : require('@cdn?7dc68e9cbc88')
          "
          class="w-200 h-254 flex-shrink-0"
        />
        <img src="@cdn?0ec237eb1189" class="w-200 h-254 flex-shrink-0" />
      </div>
      <img src="@cdn?d912f0fcb015" class="w-630 h-122 mt16" />
      <template v-if="!isPromotionBegin">
        <div v-if="userParticipant.length > 0 && currentTabs === 3">
          <div class="flex justify-content-space-between nowrap">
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
                <img :src="item.avatar" class="w-64 h-64 br64" />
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
        </div>
        <div v-else-if="userParticipant.length === 0">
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
            <img src="@cdn?baec47367813" class="w-20 h-20" />
          </div>
        </div>
        <div v-else>
          <div class="flex justify-content-space-between nowrap">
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
                <img :src="item.avatar" class="w-64 h-64 br64" />
                <div
                  v-if="index === 2"
                  class="w-64 h-64 br64 absolute flex-center"
                  style="background: rgb(0 0 0 / 50%)"
                >
                  <img src="@cdn?84a5d190d1be" class="w-32 h-32" />
                </div>
              </div>
            </div>
            <div class="flex-shrink-0" style="transform: translateX(-25rpx)">
              <u-button
                type="primary"
                plain
                color="#ffffff"
                :custom-style="{
                  width: '294rpx',
                  height: '92rpx',
                  borderRadius: '12rpx',
                  fontSize: '34rpx',
                  fontWeight: 600,
                  background: 'linear-gradient(180deg, #FF8D6E 0%, #FF6A42 100%)'
                }"
                @click="onApplication"
                >报名更多抖音号
              </u-button>
            </div>
          </div>
          <div class="flex-center mt24">
            <span class="c999 fs20 mr6" @click="navGuide"
              ><span class="c666">参与方式：</span>{{ textTitle }}</span
            >
            <img src="@cdn?baec47367813" class="w-20 h-20" @click="navGuide" />
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { take } from 'ramda'

export default {
  name: 'ApplicationCard',
  props: {
    currentTabs: {
      type: Number,
      default: () => 0
    },
    isPromotionBegin: {
      type: Boolean,
      default: () => false
    },
    userParticipant: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    userParticipantList() {
      return this.userParticipant[0]?.participant ?? []
    },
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
    }
  },
  methods: {
    take,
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
    navGuide() {
      uni.navigateTo({
        url: '/pages_activity/promotion-competition/guide'
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
