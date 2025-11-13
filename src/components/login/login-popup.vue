<template>
  <div class="relative page">
    <u-popup
      :show="show"
      :overlay-style="{ zIndex: overlayzIndex }"
      :z-index="zIndex"
      mode="bottom"
      :round="24"
      bg-color="#fff"
      @close="onClose"
    >
      <div v-if="!quickNumber" class="h-466 box-border px-48 flex flex-col box">
        <div class="flex py-32 items-center" @longtap="openDebugWx">
          <div class="c-#000 font-500 text-30">登录蝉选</div>
        </div>
        <button
          id="wechat-btn"
          :loading="loading.wxLogin"
          open-type="getUserInfo"
          size="default"
          type="default"
          class="wechat-btn w-full flex-center"
          @getuserinfo="onWechatLogin"
        >
          快捷登录/注册
        </button>
        <div class="mt-32 grid grid-cols-2 gap-40 h-90">
          <div
            style="border: 2rpx solid #ffb09b"
            class="c-primary text-28 flex-center h-full rounded-16"
            @click="eachLogin"
          >
            其他方式登录
          </div>
          <div
            style="border: 2rpx solid #ccc"
            class="c-#666 text-28 flex-center h-full rounded-16"
            @click="onClose"
          >
            暂不登录
          </div>
        </div>
        <div class="py-40">
          <login-agree v-model="checked" />
        </div>
      </div>
      <div v-else class="h-466 box-border px-48 flex flex-col box">
        <div class="flex py-32 items-center">
          <div class="c-#999 font-500 text-30 flex items-center" @click="quickBack">
            <img class="w-32 h-32" src="@cdn?e27dcfdcd5a3" alt="" />
            <div>返回</div>
          </div>
        </div>
        <div class="py-32">
          <div class="c-#333 text-32 font-600">验证手机号快捷登录/注册</div>
          <div class="mt-20 c-#666 text-28">蝉选将基于手机号为您保存个性化数据， 更好地提供服务</div>
        </div>
        <button
          open-type="getPhoneNumber"
          size="default"
          type="default"
          class="wechat-btn w-full flex-center"
          @getphonenumber="getPhoneNumber"
        >
          立即验证
        </button>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import loginAgree from '@/components/login/login-agree.vue'
import { cmmRoutes } from '@/routes'
import { login } from '@/utils/weixin'
import store from '@/store'
import { authBindTutor } from '@/utils/authBindTutor'
import { oneClickLoginMini, userInfo, wechatCodeLogin } from '@/services/module/user'
import { gls, sls } from '@/utils/storage'
import { onLoginSuccess, webLoginSuccess } from '@/utils/login'
import { isStrictRelease } from '@/utils/env'
import { isDirectionFunc } from '@/common/is-direction'

export default {
  name: 'CheckShowcasePopup',
  components: { loginAgree },
  props: {
    zIndex: {
      type: Number,
      default: () => {
        return 10076
      }
    },
    overlayzIndex: {
      type: Number,
      default: () => {
        return 10075
      }
    },
    openHideTabbar: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    closeShowTabbar: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    fromPage: {
      type: String,
      default: () => {
        return ''
      }
    }
  },
  data() {
    return {
      show: false,
      checked: [],
      loading: {
        wxLogin: false
      },
      debugWx: null,
      quickNumber: false
    }
  },
  computed: {
    ...mapGetters('share', ['homeShareInfo'])
  },
  mounted() {
    uni.$on('closeLoginPopup', this.successClose)
  },
  beforeDestroy() {
    uni.$off('closeLoginPopup', this.successClose)
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),
    onOpen(params = {}) {
      this.reset()
      if (this.openHideTabbar) uni.hideTabBar()
      this.quickNumber = params?.quickNumber ?? false
      this.show = true
    },
    onClose() {
      this.show = false
      if (this.closeShowTabbar) uni.showTabBar()
    },
    successClose() {
      if (!this.show) return
      if (this.closeShowTabbar) uni.showTabBar()
      this.show = false
      this.$emit('success')
    },
    eachLogin() {
      cmmRoutes.nav2_login_register(this.fromPage)
    },
    quickBack() {
      this.quickNumber = false
    },
    openDebugWx() {
      if (isStrictRelease) {
        return
      }
      this.showToast('debug微信登录开启')
      this.debugWx = true
    },
    reset() {
      this.loading.wxLogin = false
      this.checked.length = 0
      this.debugWx = null
      this.isNewUser = false
      this.quickNumber = false
    },
    async onWechatLogin() {
      try {
        if (this.checked.length === 0) {
          uni.showToast({
            title: '请阅读并同意用户协议及隐私政策',
            icon: 'none'
          })
          return
        }
        this.loading.wxLogin = true
        const { errMsg, code } = await login()
        if (errMsg != 'login:ok') {
          this.showToast('获取code失败')
          return
        }
        console.log('获取code', code)
        await this.codeLogin(code)
        console.log('loginOk' + this.homeShareInfo.invitation_record_id)
        if (this.homeShareInfo.invitation_record_id) {
          store.commit('home/setLoginFlag', true)
        }
        authBindTutor()
        // uni.$emit('loginOk' + this.homeShareInfo.invitation_record_id)
      } catch (e) {
        console.log(e)
        this.showToast('网络错误')
      } finally {
        this.loading.wxLogin = false
      }
    },
    showToast(error) {
      uni.showToast({ title: error, icon: 'none' })
    },
    async getPhoneNumber(e) {
      if (!e.detail?.code) {
        return
      }
      console.log(e)
      console.log(e.detail.code)
      const unionId = gls('BIND_UER_UNION_ID')
      const {
        data: { code, data, msg }
      } = await oneClickLoginMini({ code: e.detail.code, union_id: unionId })
      if (code !== 0) {
        this.showToast(msg)
        return
      }
      const { token } = data
      await this.updateToken(token)
      await this.getUserInfo()
      onLoginSuccess()
      this.$emit('success')
      this.onClose()
    },
    async codeLogin(code) {
      let {
        data: { errMsg, errCode, data }
      } = await wechatCodeLogin({
        code,
        debug: this.debugWx
      })
      // errCode = 50014
      if (errCode === 50009) {
        const unionId = data
        sls('BIND_UER_UNION_ID', unionId)
        this.quickNumber = true
        // cmmRoutes.nav2_login_select(unionId)
        return
      }
      // 不让用户注册
      if (errCode === 50014) {
        const result = await uni.showModal({
          title: '登录失败',
          confirmColor: '#ff7752',
          confirmText: '联系客服',
          cancelText: '取消登录',
          content: '仅蝉选合作业务人员使用，非特定用户无法登录，请联系客服了解详情'
        })
        if (result[0]) {
          // 报错
          return
        } else {
          const { confirm } = result[1]
          if (confirm) {
            this.$emit('openKefu')
            // this.openKefu()
          }
        }
        return
      }
      if (errCode !== 0) {
        this.showToast(errMsg)
        return
      }
      const { token } = data
      await this.updateToken(token)
      await this.getUserInfo()
      onLoginSuccess()
      this.$emit('success')
      this.onClose()
    },
    async getUserInfo() {
      let {
        data: { errCode, data, errMsg }
      } = await userInfo({}, false)
      if (errCode != 0) {
        this.showToast(errMsg)
        return
      }

      /*手机号不存在，说明是微信新用户*/
      if (!data?.phone) {
        this.quickNumber = true
        return
      }

      this.updateUserInfo({
        ...data
      })

      const direction = await isDirectionFunc()
      if (!direction) return
      this.onClose()
      webLoginSuccess()
      // const pages = getCurrentPages()
      // if (pages?.length > 1) {
      //   uni.$emit('onSuccessLoginEvent') // tabbar页面需要事件触发
      //   // #ifdef MP-WEIXIN
      //   pages
      //     |> init()
      //     |> forEach((x) => {
      //       x.setData({
      //         backSuccessInfo: true
      //       })
      //     })
      //   // #endif
      //   uni.navigateBack() // 登入成功后返回原先的界面
      // } else if (this.fromPage) {
      //   if (this.fromPage.indexOf('pages/') === -1) {
      //     uni.switchTab({
      //       url: '/pages/index/index'
      //     })
      //   } else {
      //     uni.switchTab({
      //       url: this.fromPage
      //     })
      //   }
      // } else {
      //   loginAfter()
      // }
      //uni.navigateBack() // 登入成功后返回原先的界面
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  .u-popup {
    z-index: 10075 !important;
  }

  .box {
    .wechat-btn {
      height: 90rpx;
      font-size: 28rpx;
      line-height: 90rpx;
      color: #fff;
      background: #ff5628;
      border-radius: 16rpx;
      //box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
    }
  }
}
</style>
