<template>
  <view class="page">
    <view class="flex flex-direction-column align-items-center login-box">
      <view class="flex flex-direction-column align-items-center icon-box">
        <view class="water-img absolute">
          <img class="w100p h100p" src="@cdn?86b88f47c600" alt="" />
        </view>
        <view>
          <img class="icon-img" src="@cdn?5428817d66e7" alt="" />
        </view>
        <view class="mt20">
          <img class="title-img" src="@cdn?80b6027826a9" alt="" />
        </view>
        <!-- <view class="mt40 c333 fs32">选品上蝉选 选爆品快人一步</view> -->
        <template v-if="!canBind">
          <view v-if="checkMsg" class="mt-percentage-30 cff0037 fs32">错误原因:{{ checkMsg }}</view>
          <view v-else class="mt-percentage-30 c666 fs32">检查当前快捷登录是否绑定蝉选账号</view>

          <button
            :loading="loading.wxLogin"
            open-type="getUserInfo"
            size="default"
            class="wechat-btn flex justify-content-center align-items-center"
            type="default"
            @getuserinfo="onWechatLogin"
          >
            校验
          </button>
        </template>
        <template v-else>
          <view class="form mt50">
            <div class="input-box flex align-items-center">
              <u-input v-model="userPhone" :disabled="true" placeholder="请输入手机号" border="none" />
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
            <button
              :loading="loading.submit"
              open-type="getUserInfo"
              class="wechat-btn flex justify-content-center align-items-center"
              type="dfeault"
              @getuserinfo="onSubmit"
            >
              完成换绑
            </button>
          </view>
        </template>
      </view>
    </view>
    <bindDialog ref="bindDialog"></bindDialog>
    <HasOtherAccountDialog ref="hasOtherDialog" @close="otherDialogClose" />
  </view>
</template>

<script>
import { login } from '@/utils/weixin'
import { casAuthorize, sendCasCode, userInfo, wechatBind, wechatBindCheck } from '@/services/module/user'
import { cmmRoutes } from '@/routes'
import { mapActions, mapGetters } from 'vuex'
import timeout from '@/utils/timeout'
import BindDialog from '@/pagesA/qiepian/components/bind-dialog'
import HasOtherAccountDialog from '@/pagesA/qiepian/components/has-other-account-dialog'
import openCaptcha from '@/pagesA/slideVerify/index'
import getEnv from '../../../get-env'
import regexp from '@/utils/regexp'
import { includes, pick, trim } from 'ramda'
import { gls, rls, sls } from '@/utils/storage'
import { trackEvent } from '@/common/event'

export default {
  name: 'CheckBindWechat',
  components: {
    BindDialog,
    HasOtherAccountDialog
  },
  onUnload() {
    this.setLastPage()
  },
  onLoad() {
    trackEvent('SectionWorkbench', 'View', 'WechatBinding')
    // this.openHasOtherAccountDialog()
  },

  data() {
    return {
      loading: {
        wxLogin: false,
        send: false,
        submit: false
      },
      hasSetLastPage: false,
      canBind: false,
      userCode: '',
      userToken: '',
      checkMsg: '',
      timeCount: 0,
      userPhone: '',
      formData: {
        grant_type: 'code',
        username: '',
        password: '',
        code: '',
        captcha_ticket: gls('captcha_ticket') ?? ''
      }
    }
  },
  computed: {
    ...mapGetters('user', ['info'])
  },
  methods: {
    ...mapActions('user', ['updateUserInfo', 'updateToken']),
    showToast(error) {
      uni.showToast({ title: error, icon: 'none' })
    },
    setInfo() {
      this.formData.username = this.info.mobile
      this.userPhone = this.info.phone
    },
    async onWechatLogin() {
      try {
        this.loading.wxLogin = true
        const { errMsg, code } = await login()
        if (errMsg != 'login:ok') {
          this.showToast('获取code失败')
          return
        }
        this.setInfo()
        const {
          data: { code: checkCode, errMsg: checkMsg }
        } = await wechatBindCheck({ code })
        if (checkCode == 50010) {
          this.openHasOtherAccountDialog()
          this.checkMsg = checkMsg
          //测试-记得删
          // this.canBind = true
        } else if (checkCode !== 0) {
          this.checkMsg = checkMsg
          this.showToast(checkMsg)
        } else {
          this.canBind = true
        }
      } catch (e) {
        console.log(e)
        this.showToast('网络错误')
      } finally {
        this.loading.wxLogin = false
      }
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
        cmmRoutes.nav2_login_select()
        return
      }

      this.updateUserInfo({
        ...data
      })
    },
    setLastPage() {
      if (this.hasSetLastPage) {
        return
      }
      let pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      // #ifdef MP-WEIXIN
      prevPage.setData({
        refresh: true
      })
      // #endif
      this.hasSetLastPage = true
    },
    openQrCode() {
      this.$refs.bindDialog.show = true
    },
    openHasOtherAccountDialog() {
      this.$refs.hasOtherDialog.show = true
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
        let { username, captcha_ticket } = this.formData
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
      this.loading.submit = true
      const { errMsg, code: userCode } = await login()
      if (errMsg != 'login:ok') {
        this.showToast('获取code失败')
        this.loading.submit = false
        return
      }
      this.userCode = userCode
      try {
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
          this.userToken = data.token
          await this.bingWechat()
        }
      } catch (e) {
        this.showToast('网络错误')
        console.log(e)
      } finally {
        this.loading.submit = false
      }
    },

    async bingWechat() {
      // 绑定账号
      const {
        data: { data, bindData: msg2, errCode: bingErrCode }
      } = await wechatBind({ code: this.userCode, token: this.userToken })
      if (bingErrCode === 40022) {
        this.openQrCode()
        trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 2)
        return
      }
      if (bingErrCode === 50010) {
        this.openHasOtherAccountDialog()
        trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 2)
        return
      }
      trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 1)
      this.showToast(data)
      this.setLastPage()
      await uni.navigateBack()
    },
    otherDialogClose() {
      this.setLastPage()
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  height: 100vh;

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
    padding: 10rpx 15rpx;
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

.login-box {
  width: 750rpx;
  height: 1200rpx;
  padding-top: 80rpx;

  .water-img {
    top: 0;
    right: 0;
    width: 600rpx;
    height: 750rpx;
  }

  .icon-img {
    width: 148rpx;
    height: 144rpx;
  }

  .title-img {
    width: 120rpx;
    height: 64rpx;
  }

  .step-box {
    background-color: #f9f9f9;
    border-radius: 16rpx;

    .step-icon {
      width: 32rpx;
      height: 32rpx;
      line-height: 32rpx;
      color: #fff;
      text-align: center;
      background-color: #ff5628;
      border-radius: 16rpx;
    }

    .step-item {
      margin-bottom: 24rpx;
    }

    .step-item:last-child {
      margin-bottom: 0rpx;
    }
  }
}

.wechat-btn {
  width: 600rpx;
  height: 90rpx;
  margin-top: 15%;
  font-size: 28rpx;
  line-height: 90rpx;
  color: #fff;
  background: #ff5628;
  border-radius: 16rpx;
  box-shadow: 0 5px 20px rgb(96 82 255 / 10%);
}

.mt-percentage-30 {
  margin-top: 30%;
}
</style>
