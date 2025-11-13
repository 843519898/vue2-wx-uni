<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="477"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="w-630 bg-#fff rounded-24 pt-64 pl-40 pr-40 pb-60 relative flex flex-direction-column items-center">
      <img src="@cdn?47159c4f3e39" class="w-32 h-32 absolute right-40 top-40" @click="onClose" />
      <img src="@cdn?9a7eaaa4887c" class="w-332 h-220" />
      <div class="text-#111 text-44 font-600">恭喜您！换高佣成功</div>
      <div class="mt-16 text-#333">开启自动换高佣，保持最高佣金</div>
      <div
        class="h-90 bg-primary w-530 mt-66 rounded-12 flex items-center justify-center text-#FFF text-32 font-600"
        @click="setConfig"
      >
        确定
      </div>
    </div>
  </u-popup>
</template>

<script>
import { gls, sls } from '@/utils/storage'
import { mapActions, mapGetters } from 'vuex'
import timeout from '@/utils/timeout'
import { uSwitchSetConfig } from '@/services/module/user'
import { userInfo } from '../../../services/module/user'
import { queueManagement } from '@/utils/queue-management'

export default {
  name: 'AutoCommisonPopup',
  data() {
    return {
      show: false,
      second: 3,
      intervalMet: null
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    onOpen() {
      if (this.info?.sys_config?.auto_change_cosratio?.status === 1) {
        this.second = 3
        this.realOpen()
        // queueManagement.pushQueue([`autoCommissionPopup`, this.realOpen, true])
      }
    },
    onClose() {
      this.show = false
      this.second = 4
      // queueManagement.shiftQueue()
    },
    realOpen() {
      this.show = true
      // sls('autoCommissionPopup', true)
    },
    async setTime() {
      if (this.second > 3) return
      if (this.second <= 0) {
        this.setConfig()
        return
      }
      await timeout(1000)
      this.second--
      this.setTime()
    },
    async setConfig() {
      try {
        const {
          data: { errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'auto_change_cosratio',
          status: 2
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '已为你开启自动提佣',
          icon: 'none'
        })
        this.onClose()
        this.updateUser()
      } catch (e) {
        console.log(e)
      }
    },
    async updateUser() {
      const {
        data: { data, errCode }
      } = await userInfo({}, false)
      if (errCode != 0) {
        return
      }
      await this.updateUserInfo(data)
    }
  }
}
</script>

<style scoped lang="scss"></style>
