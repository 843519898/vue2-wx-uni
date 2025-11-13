<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    round="24rpx"
    @close="onClose"
  >
    <div class="w-682 flex flex-direction-column align-items-center pt32">
      <div class="c333 font-weight-600 fs32">{{ title }}</div>
      <div class="c999 fs24 mt32">{{ content }}</div>
      <div class="flex mt40 h-94 w-682" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c666 fs32" @click="onFuncAgree">{{ confirmLeft }}</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32 font-weight-500" @click="onClose">{{ confirmRight }}</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { uSwitchSetConfig } from '@/services/module/user'
import { mapActions } from 'vuex'
import { userInfo } from '@/services/module/user'

export default {
  name: 'DyConfirmPopup',
  props: {
    title: {
      type: String,
      default: () => '确认关闭商品识别'
    },
    content: {
      type: String,
      default: () => '若要关闭商品识别，请到系统设置中关闭'
    },
    confirmLeft: {
      type: String,
      default: () => '去关闭'
    },
    confirmRight: {
      type: String,
      default: () => '暂不关闭'
    }
  },
  data() {
    return {
      show: false
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async onFuncAgree() {
      if (this.confirmLeft === '去关闭') {
        this.onClose()
        this.$emit('ok', false)
        uni.navigateTo({
          url: '/pagesA/config/index'
        })
        return
      }
      try {
        const {
          data: { errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'clipboard_detect',
          status: 1
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '已关闭',
          icon: 'none'
        })
        this.updateUser()
        this.onClose()
        this.$emit('ok', false)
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

<style scoped></style>
