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
      <div class="c333 font-weight-600 fs44">商品识别授权提醒</div>
      <div class="c666 fs32 mt32">请授权您的剪切板信息</div>
      <div class="c666 fs32 mt8">以便我们提供商品识别功能</div>
      <div class="c999 fs24 mt32">您也可以在【我的-系统设置】页面中自行开启</div>
      <div class="flex mt40 h-94 w-682" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c666 fs32" @click="onFuncAgree(1)">不同意</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32 font-weight-500" @click="onFuncAgree(2)">同意授权</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { uSwitchSetConfig } from '@/services/module/user'
import { userInfo } from '@/services/module/user'
import { mapActions, mapGetters } from 'vuex'

export default {
  name: 'DyAgreePopup',
  data() {
    return {
      show: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async onFuncAgree(status) {
      try {
        if (!this.token) {
          uni.showTabBar()
        }
        const {
          data: { errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'clipboard_detect',
          status: status
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: status === 1 ? '已关闭' : '成功打开',
          icon: 'none'
        })
        this.updateUser()
        this.onClose()
        this.$emit('ok', status === 2)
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
