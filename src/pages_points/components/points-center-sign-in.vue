<template>
  <div class="bg-#fff w-full rounded-24 relative p-30 box-border mt-24">
    <div class="flex justify-between items-center">
      <div class="c-#111111 text-32 font-600 flex items-center">
        <div>签到领积分</div>
        <div class="ml-16 c-#999 text-22">{{ checkInTitle }}</div>
      </div>
      <div
        :class="[
          checkInInfo.is_used ? 'bg-#fff c-#FF5628 border-2 border-solid border-#FF5628' : 'bg-#FF5628 c-#fff'
        ]"
        class="px-24 py-16 flex-center rounded-36 font-500 text-24 box-border w-140"
        @click="checkIn(today)"
      >
        {{ checkInInfo.is_used ? '已签到' : '签到' }}
      </div>
    </div>
    <div class="mt-30 grid grid-cols-7 gap-12">
      <div v-for="(item, index) in checkInList" :key="index" @click="checkIn(item.day)">
        <div class="w-80 h-120 relative box-border">
          <img class="w-64 h-64 absolute left-8 top-0 z-1" src="@cdn?7e387e1f5ca4" alt="" />
          <div class="w-full h-30"></div>
          <div
            class="w-full h-90 flex-center rounded-16 text-24 font-500 pt-8 box-border"
            :class="[
              item.status === 0
                ? 'bg-#F5F5F5 c-#ADB2B1'
                : item.day === today
                ? 'today-check-bg c-#fff'
                : 'bg-#FFEFEB c-#FF5628'
            ]"
          >
            +{{ item.score }}
          </div>
        </div>
        <div class="mt-8 w-80 flex-center c-#999 text-24">{{ item.status === 0 ? '未签' : '已签' }}</div>
      </div>
    </div>
  </div>
</template>
<script>
import { checkInList, checkInScore } from '@/services/module/points'
import { updateScore } from '@/pages_points/points'
import { showToast } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  data() {
    return {
      checkInInfo: {},
      checkInList: [],
      checkInFlag: false
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    checkInTitle() {
      return `已连续签到${this.checkInInfo?.continuous_days ?? 0}天`
    },
    today() {
      return this.checkInInfo.continuous_days + (this.checkInInfo.is_used === 0 ? 1 : 0)
    }
  },
  async mounted() {
    // await this.getList()
  },
  methods: {
    async getList() {
      const {
        data: { data }
      } = await checkInList()
      this.checkInInfo = data
      this.checkInList = data?.list ?? []
    },
    async checkIn(day) {
      reportWxEvent('centerscore_click_signin')
      trackEvent('CenterScore', 'Click', 'SignIn')
      if (!this.token) {
        cmmRoutes.nav2_login()
        return
      }
      if (this.checkInFlag) return
      if (this.today !== day) return
      if (this.checkInInfo.is_used === 1) {
        showToast('今日已签到')
        return
      }
      this.checkInFlag = true
      try {
        const {
          data: { code, msg }
        } = await checkInScore()
        if (code === 0) {
          showToast(`签到成功，积分已增加`)
        } else {
          showToast(msg)
        }
      } finally {
        this.checkInFlag = false
        this.getList()
        updateScore()
      }
    }
  }
}
</script>

<style scoped lang="scss">
.today-check-bg {
  background: linear-gradient(180deg, #ff9073 0%, #ff5628 100%);
}
</style>
