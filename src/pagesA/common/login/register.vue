<template>
  <view class="page">
    <u-navbar
      v-if="!isInMiniProgram"
      title="验证码登录"
      :title-style="{ fontWeight: 'bold' }"
      :safe-area-inset-top="true"
    >
      <div slot="left" class="u-nav-slot flex items-center outline-none">
        <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
      </div>
    </u-navbar>
    <view class="c333 fs48 font-weight-600 mt-148">验证码登录</view>
    <view class="form mt50">
      <div class="input-box flex align-items-center">
        <u-input v-model="formData.username" placeholder="请输入手机号" border="none" />
      </div>
      <view class="flex align-items-center input-box mt30">
        <u-input v-model="formData.code" class="flex-1" placeholder="请输入验证码" border="none" />
        <button class="get-code-btn" :disabled="timeCount > 0" :loading="loading.send" @click="onSend">
          <text v-if="timeCount == 0">获取验证码</text>
          <text v-else class="holdOn flex align-items-center">
            <text class="time c999">{{ timeCount }}s</text>
          </text>
        </button>
      </view>
    </view>

    <view class="mt80">
      <button :loading="loading.submit" class="btn-2" type="primary" @click="onSubmit">登录</button>
    </view>

    <view class="flex justify-content-center">
      <view class="fs30 mt30 cff5628" @click="onLogin">密码登录</view>
    </view>
    <div class="mt112">
      <agree-login v-model="checked"></agree-login>
    </div>
    <back-app></back-app>
  </view>
</template>

<script>
import Vue from 'vue'
import { casAuthorize, createCommonToken, sendCasCode, userInfo } from '@/services/module/user'
import timeout from '@/utils/timeout'
import { forEach, includes, init, pick, trim } from 'ramda'
import regexp from '@/utils/regexp'
import { mapActions, mapGetters } from 'vuex'
import { loginAfter, onLoginSuccess, webLoginSuccess } from '@/utils/login'
import { cmmRoutes } from '@/routes'
import store from '@/store'
import { gls, rls, sls } from '@/utils/storage'
import { isDirectionFunc } from '@/common/is-direction'
import openCaptcha from '@/pagesA/slideVerify/index'
import getEnv from '../../../../get-env'
import { authBindTutor } from '@/pagesA/common/authBindTutor'
import AgreeLogin from './components/agree-login'
import { HOME_PAGE_URL } from '@/store/modules/platform'

export default {
  name: 'Register',
  components: { AgreeLogin },
  data() {
    return {
      fromPage: '',
      loading: {
        submit: false,
        send: false
      },
      timeCount: 0,
      formData: {
        grant_type: 'code',
        username: '',
        password: '',
        code: '',
        captcha_ticket: gls('captcha_ticket') ?? ''
      },
      checked: [],
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  onLoad(option) {
    this.fromPage = option.fromPage ?? ''
  },
  computed: {
    ...mapGetters('share', ['homeShareInfo'])
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),
    showToast(error) {
      uni.showToast({ title: error, icon: 'none' })
    },

    async countDown() {
      this.timeCount--
      await timeout(1000)
      if (this.timeCount > 0) {
        this.countDown()
      }
    },

    handlerVerify(ticket) {
      this.formData.captcha_ticket = ticket
      sls('captcha_ticket', ticket)
      this.onSend()
    },
    async onSend() {
      try {
        let { username, captcha_ticket: captchaTicket } = this.formData
        if (!username) {
          this.showToast('请填写手机号')
          return
        } else if (!regexp.phone.test(username |> trim())) {
          uni.showToast({
            title: '手机号格式错误',
            icon: 'none'
          })
          return
        }

        this.loading.send = true

        const {
          data: { code: errCode, msg: errMsg }
        } = await sendCasCode({
          action: 'authorizeWithRegister',
          mobile: username |> trim(),
          ticket: captchaTicket || 'empty'
        })

        if (errCode == 40101) {
          openCaptcha('https://captcha-service.chanmama.com', 'JINGXUAN', (data) => {
            console.log(data, 'data')
            this.handlerVerify(data.ticket)
          })
          return
        }

        if (errCode != 0) {
          this.showToast(errMsg)
          this.formData.captcha_ticket = ''
          rls('captcha_ticket')
          return
        }

        this.timeCount = 60

        this.countDown()
      } catch (e) {
        console.log(e)
        this.showToast('网络错误')
      } finally {
        this.loading.send = false
      }
    },
    async getUserInfo() {
      let {
        data: { data, errCode }
      } = await userInfo({}, false)
      if (errCode != 0) {
        return
      }
      this.updateUserInfo({
        ...data
      })

      const direction = await isDirectionFunc()
      if (!direction) return
      const pages = getCurrentPages()
      if (pages?.length >= 2) {
        uni.$emit('onSuccessLoginEvent') // tabbar页面需要事件触发
        // #ifdef MP-WEIXIN
        pages
          |> init()
          |> forEach((x) => {
            x.setData({
              backSuccessInfo: true
            })
          })
        // #endif
        const lastPage = pages[pages.length - 2]
        let delta = 2
        // TODO:登录
        if (pages.length === 2 && pages[0]?.route === 'pagesA/common/login/index') {
          const url = HOME_PAGE_URL[store.state.platform.currentPlatform]
          uni.reLaunch({ url })
          return
        }
        if (lastPage?.route !== 'pagesA/common/login/index') {
          delta = 1
        }
        uni.navigateBack({ delta }) // 登入成功后返回原先的界面
      } else if (this.fromPage) {
        if (this.fromPage.includes('pagesB/ding/index')) {
          uni.reLaunch({ url: '/pagesB/ding/index' })
          return
        }
        if (this.fromPage.indexOf('pages/') === -1 && !this.fromPage.includes('pages_')) {
          uni.reLaunch({
            url: '/pages/index/index'
          })
        } else {
          uni.reLaunch({
            url: this.fromPage
          })
        }
      } else {
        loginAfter()
      }
      webLoginSuccess()
    },

    async onSubmit() {
      let { username, code, captcha_ticket } = this.formData
      if (!username) {
        this.showToast('请输入手机号')
        return
      }
      if (!regexp.phone.test(username)) {
        this.showToast('手机号格式错误')
        return
      }
      if (!code) {
        this.showToast('请输入验证码')
        return
      }
      if (!captcha_ticket && !includes(getEnv(), ['dev', 'test'])) {
        this.showToast('请先发送验证码')
        return
      }
      if (this.checked.length === 0) {
        uni.showToast({
          title: '请阅读并同意用户协议及隐私政策',
          icon: 'none'
        })
        return
      }
      try {
        this.loading.submit = true
        const {
          data: { data, code: errCode, msg: errMsg }
        } = await casAuthorize({
          ...pick(['code', 'grant_type'], this.formData),
          mobile: this.formData.username |> trim()
        })
        if (errCode != 0) {
          this.showToast(errMsg)
          return
        } else {
          const casToken = data.token
          const {
            data: {
              data: { token },
              errCode,
              errMsg
            }
          } = await createCommonToken({
            token: casToken,
            type: gls('isValuationRegisterUser') ? 'AuthorEvaluation' : ''
          })
          if (errCode != 0) {
            this.showToast(errMsg)
          } else {
            await this.updateToken(token)

            await this.getUserInfo()
            onLoginSuccess()

            // console.log('loginOk' + this.homeShareInfo.invitation_record_id)
            if (this.homeShareInfo.invitation_record_id) {
              store.commit('home/setLoginFlag', true)
            }

            authBindTutor()
          }
        }
      } catch (e) {
        this.showToast('网络错误')
        console.log(e)
      } finally {
        this.loading.submit = false
      }
    },
    onLogin() {
      cmmRoutes.redirect2_login_login(this.fromPage)
    },
    onBackpage() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  padding: 50rpx;

  .btn-2 {
    height: 90rpx;
    font-size: 28rpx;
    line-height: 90rpx;
    color: #fff;
    background: #ff5628;
    box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
  }

  .input-box {
    height: 90rpx;
    padding: 10rpx 15rpx;
    background: #f9f9f9;
    border-radius: 16rpx;
  }

  .get-code-btn {
    margin-right: 0;
    margin-left: 0;
    font-size: 28rpx;
    color: #ff5628;
    background: transparent;

    &::after {
      border: 0 none transparent;
    }
  }
}
</style>
