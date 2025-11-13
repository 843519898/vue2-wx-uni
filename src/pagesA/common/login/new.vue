<template>
  <view class="page">
    <div class="c333 fs48 font-weight-bold mt70">欢迎注册</div>
    <view class="form mt70">
      <div class="input-box flex align-items-center">
        <u-input v-model="formData.username" placeholder="请输入手机号" border="none" />
      </div>
      <view class="flex align-items-center input-box mt30">
        <u-input v-model="formData.code" class="flex-1" placeholder="请输入验证码" border="none" />
        <button class="get-code-btn" :disabled="timeCount > 0" :loading="loading.send" @click="onSend">
          <text v-if="timeCount == 0">获取验证码</text>
          <text v-else class="flex align-items-center">
            <text class="time c333">{{ timeCount }}s</text>
          </text>
        </button>
      </view>
      <view class="input-box mt30 flex align-items-center">
        <u-input
          v-model="formData.password"
          placeholder="请设置6-16位字母、数字密码"
          type="password"
          border="none"
        />
      </view>
      <view class="mt80">
        <button class="btn-2" :loading="loading.submit" type="primary" @click="onSubmit">注册</button>
      </view>
    </view>
  </view>
</template>

<script>
import { bindWechat, casAuthorize, sendCasCode, userInfo } from '@/services/module/user'
import { pick, trim } from 'ramda'
import timeout from '@/utils/timeout'
import { mapActions } from 'vuex'
import { isWechatBindPhoneOk, loginAfter, onLoginSuccess, webLoginSuccess } from '@/utils/login'
import regexp from '@/utils/regexp'
import { gls, rls, sls } from '@/utils/storage'
import getEnv from '../../../../get-env'
import openCaptcha from '@/pagesA/slideVerify'
import { isDirectionFunc } from '@/common/is-direction'
import { authBindTutor } from '@/pagesA/common/authBindTutor'

export default {
  name: 'New',
  onLoad(query) {
    const unionId = query?.unionId ?? gls('BIND_UER_UNION_ID')
    this.unionId = unionId
  },
  data() {
    return {
      unionId: '',
      loading: {
        send: false,
        submit: false
      },
      timeCount: 0,
      formData: {
        grant_type: 'code',
        username: '',
        code: '',
        password: '',
        captcha_ticket: gls('captcha_ticket') ?? ''
      }
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),

    showToast(error) {
      uni.showToast({ title: error, icon: 'none' })
    },

    handlerVerify(ticket) {
      this.formData.captcha_ticket = ticket
      sls('captcha_ticket', ticket)
      this.onSend()
    },

    async countDown() {
      this.timeCount--
      await timeout(1000)
      if (this.timeCount > 0) {
        this.countDown()
      }
    },

    async getUserInfo() {
      let {
        data: { data, errCode }
      } = await userInfo({}, false)
      if (errCode != 0) {
        return
      }
      await this.updateUserInfo(data)
      const direction = await isDirectionFunc()
      if (!direction) return

      loginAfter()
      webLoginSuccess()
    },

    async onSubmit() {
      const { username, code, password, captcha_ticket } = this.formData

      if (!username) {
        this.showToast('请输入手机号')
        return
      }

      if (!regexp.phone.test(username)) {
        this.showToast('手机号格式错误')
        return
      }

      if (!code) {
        this.showToast('请先输入验证码')
        return
      }

      if (!password) {
        this.showToast('请先设置密码')
        return
      }

      if (!captcha_ticket) {
        this.showToast('请先发送验证码')
        return
      }

      try {
        this.loading.submit = true

        const {
          data: { data, code: errCode, msg: errMsg }
        } = await casAuthorize({
          ...pick(['grant_type'], this.formData),
          mobile: this.formData.username |> trim(),
          password: this.formData.password |> trim(),
          code: this.formData.code |> trim()
        })
        if (errCode != 0) {
          this.showToast(errMsg)
          return
        } else {
          const casToken = data.token
          const {
            data: { data: data2, errCode, errMsg }
          } = await bindWechat({
            token: casToken,
            unionid: this.unionId
          })
          if (errCode != 0) {
            this.formData.captcha_ticket = ''
            rls('captcha_ticket')
            this.showToast(errMsg)
            return
          } else {
            await this.updateToken(data2?.token)
            await this.getUserInfo()
            onLoginSuccess()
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

    async onSend() {
      const { username, captcha_ticket } = this.formData
      if (!username) {
        uni.showToast({ title: '请填写手机号', icon: 'none' })
        return
      } else if (!regexp.phone.test(username |> trim())) {
        uni.showToast({
          title: '手机号格式错误',
          icon: 'none'
        })
        return
      }

      try {
        this.loading.send = true
        const isPhoneOk = await isWechatBindPhoneOk(username |> trim())
        if (!isPhoneOk) {
          return
        }
        const {
          data: { code: errCode, msg: errMsg }
        } = await sendCasCode({
          action: 'authorizeWithRegister',
          mobile: username |> trim(),
          ticket: do {
            if (getEnv() === 'dev') {
              captcha_ticket || 'empty'
              // 'Ieru&2yTdgtRg12121FrsFvJkhgU'
            } else {
              captcha_ticket || 'empty'
            }
          }
        })

        if (errCode == 40101) {
          openCaptcha('https://captcha-service.chanmama.com', 'JINGXUAN', (data) => {
            this.handlerVerify(data.ticket)
          })
          return
        }

        if (errCode != 0) {
          this.formData.captcha_ticket = ''
          rls('captcha_ticket')
          this.showToast(errMsg)
          return
        }

        this.timeCount = 60
        this.countDown()
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'none' })
      } finally {
        this.loading.send = false
      }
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
    background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
    box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
  }

  .input-box {
    height: 90rpx;
    padding-top: 10rpx;
    padding-right: 15rpx;
    padding-bottom: 10rpx;
    padding-left: 15rpx;
    background: #f9f9f9;
    border-radius: 16rpx;
  }

  .get-code-btn {
    margin-right: 0;
    margin-left: 0;
    font-size: 28rpx;
    color: #ff7752;
    background: transparent;

    &::after {
      border: 0 none transparent;
    }
  }
}
</style>
