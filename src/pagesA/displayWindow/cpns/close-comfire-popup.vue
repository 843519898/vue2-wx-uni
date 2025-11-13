<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    round="24rpx"
    @close="onClose"
  >
    <div class="w-540 flex flex-direction-column align-items-center pt32">
      <div class="c333 font-weight-600 fs32">{{ title }}</div>
      <div class="c999 fs24 mt-32 pl-24 pr-24 text-center">
        <span v-if="isMutiple"
          >已选商品中有{{ targeted_cos_num }}个为定向链接，更换后可能导致与原链接被替换为新的链接，是否继续？</span
        >
        <span v-else>该商品为定向链接，更换后可能导致原链接接被替换为新的链接，是否继续？</span>
      </div>
      <div class="flex mt40 h-94 w-540" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c666 fs32" @click="onClose">{{ confirmLeft }}</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32 font-weight-500" @click="onFuncAgree">{{ confirmRight }}</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { mapActions } from 'vuex'
import { userInfo } from '@/services/module/user'
import { addStoreChangeAuthorV3 } from '@/services/module/store'

export default {
  name: 'CloseComfirePopup',
  props: {
    title: {
      type: String,
      default: () => '确定更换高佣链接'
    },
    confirmLeft: {
      type: String,
      default: () => '取消'
    },
    confirmRight: {
      type: String,
      default: () => '继续换高佣'
    }
  },
  data() {
    return {
      show: false,
      targeted_cos_num: 0,
      isMutiple: false,
      params: {}
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    onOpen(targeted_cos_num = 0, isMutiple = false, params) {
      this.targeted_cos_num = targeted_cos_num
      this.isMutiple = isMutiple
      this.params = params
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async onFuncAgree() {
      const {
        data: { data, errCode, errMsg }
      } = await addStoreChangeAuthorV3({
        ...this.params
      })
      if (errCode !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      this.$emit('needRefresh')
      this.onClose()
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
