<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="622"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="w-[622px] flex flex-col">
      <img src="@cdn?6ad611873874" class="w-616 h-232 ml-15" alt="" />
      <div class="px-40 py-48 rounded-40 bg-#fff -translate-y-80">
        <img src="@cdn?357e2cd2f694" class="w-542 h-56" alt="" />
        <div class="grid grid-cols-2 gap-x-32 gap-y-24 mt-32">
          <div v-for="(item, index) in advantageList" :key="index" class="flex align-center">
            <img src="@cdn?9b09f9d0f8f0" class="w-32 h-32 mr-8" alt="" />
            <span class="text-#4E5969 text-24">{{ item }}</span>
          </div>
        </div>
        <img src="@cdn?b81cbb379e39" class="w-551 h-88 mt-48" alt="" @click="handleClickUpgrade()" />
      </div>
    </div>

    <div class="flex flex-col items-center -translate-y-30">
      <div class="text-28 text-white/60" @click="handleDontRemindToday()">今日不再提醒</div>
      <img src="@cdn?469f8cd2fab4" class="w-48 h-48 mt-32" @click.stop="onClose" />
    </div>
  </u-popup>
</template>

<script>
import dayjs from 'dayjs'
import store from '@/store'
import { mapGetters } from 'vuex'
import { gls, sls } from '@/utils/storage'
import { trackEvent } from '@/common/event'
import { userInfo } from '@/services/module/user'
import { uSwitchSetConfig } from '@/services/module/user'
import { uSwitchPopupCheck } from '@/services/module/user'

const KEY = 'auto-commission-remind'
export default {
  name: 'AutoUpgradeCommissionPopup',
  data() {
    return {
      show: false,
      advantageList: [
        '橱窗商品高佣保障 ',
        '定向链接保护',
        '优质高佣货盘推荐',
        '免费领样',
        '1V1专属顾问',
        '更多权益敬请期待...'
      ],
      closeCallback: null,
      canShowDialog: false
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    isOpenHighCommission() {
      return this.info?.sys_config?.auto_change_cosratio?.status === 2
    }
  },
  methods: {
    async open(closeCallback) {
      if (!this.token) {
        closeCallback?.()
        return
      }
      const canShowDialog = await this.getCanShowDialog()
      if (this.isOpenHighCommission || gls(KEY) == dayjs().format('YYYY-MM-DD') || !canShowDialog) {
        uni.showToast({
          title: '商品升级成功',
          icon: 'none'
        })
        closeCallback?.()
      } else {
        this.closeCallback = closeCallback
        this.show = true
        trackEvent('GuideChangeHighPopup', 'View')
      }
    },
    async handleClickUpgrade() {
      uni.showLoading()
      try {
        const {
          data: { data, errCode, errMsg }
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
          title: '已开启自动升级',
          icon: 'none'
        })
        this.getUserInfo()
        this.onClose()
        trackEvent('GuideChangeHighPopup', 'Click', 'Verify')
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        uni.hideLoading()
      }
    },
    async getUserInfo() {
      try {
        const {
          data: { data, errCode }
        } = await userInfo({}, false, false)
        if (errCode != 0) {
          return
        }
        await store.dispatch('user/updateUserInfo', data)
      } catch (e) {
        console.log(e)
      }
    },
    async getCanShowDialog() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await uSwitchPopupCheck({
          scene: 'autoHighCommissionDialog'
        })
        if (errCode !== 0) {
          return {}
        }
        return !!data?.show
      } catch (e) {
        console.log(e)
        return false
      }
    },
    onClose() {
      this.show = false
      this.closeCallback?.()
    },
    handleDontRemindToday() {
      sls(KEY, dayjs().format('YYYY-MM-DD'))
      this.onClose()
    }
  }
}
</script>

<style scoped></style>
