<template>
  <view class="page">
    <u-navbar
      v-if="!isInMiniProgram"
      title="密码"
      :title-style="{ fontWeight: 'bold' }"
      :safe-area-inset-top="true"
    >
      <div slot="left" class="u-nav-slot flex items-center outline-none">
        <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
      </div>
    </u-navbar>
    <div class="c333 fs48 font-weight-600 mt-148">密码登录</div>
    <view class="form mt50">
      <div class="input-box flex align-items-center">
        <u-input v-model.trim="formData.username" maxlength="11" placeholder="请输入手机号" border="none" />
      </div>
      <div class="mt30 input-box flex align-items-center">
        <u-input
          v-model="formData.password"
          maxlength="30"
          type="password"
          placeholder="请输入密码"
          border="none"
        />
      </div>
    </view>
    <view class="mt80">
      <button class="btn-2" :loading="loading.submit" type="primary" @click="onSubmit">登录</button>
    </view>
    <div class="flex justify-content-center">
      <div class="fs30 mt30 cff5628" @click="onRegister">验证码登录</div>
    </div>
    <div class="mt112">
      <agree-login v-model="checked"></agree-login>
    </div>
    <back-app></back-app>
  </view>
</template>

<script>
import Vue from 'vue'
import { casAuthorize, createCommonToken, userInfo } from '@/services/module/user'
import { forEach, init, pick, trim } from 'ramda'
import regexp from '@/utils/regexp'
import { mapActions, mapGetters } from 'vuex'
import { loginAfter, onLoginSuccess, webLoginSuccess } from '@/utils/login'
import { cmmRoutes } from '@/routes'
import store from '@/store'
import { isDirectionFunc } from '@/common/is-direction'
import { authBindTutor } from '@/pagesA/common/authBindTutor'
import AgreeLogin from './components/agree-login'
import { gls } from '@/utils/storage'
import { HOME_PAGE_URL } from '@/store/modules/platform'

export default {
  name: 'Login',
  components: { AgreeLogin },
  data() {
    return {
      fromPage: '',
      loading: {
        submit: false
      },
      formData: {
        grant_type: 'password',
        username: '',
        password: ''
      },
      checked: [],
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    ...mapGetters('share', ['homeShareInfo'])
  },
  onLoad(option) {
    this.fromPage = option.fromPage ?? ''
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),
    showToast(error) {
      uni.showToast({ title: error, icon: 'none' })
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
        if (this.fromPage.indexOf('pages/') === -1) {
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
      let { username, password } = this.formData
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

      if (!password) {
        this.showToast('请输入密码')
        return
      }
      if (this.checked.length === 0) {
        uni.showToast({
          title: '请阅读并同意用户协议及隐私政策',
          icon: 'none'
        })
        return
      }
      await this.onLogin()
    },
    async onLogin() {
      this.loading.submit = true
      try {
        const {
          data: { data, code: errCode, msg: errMsg }
        } = await casAuthorize({
          ...pick(['grant_type'], this.formData),
          mobile: this.formData.username |> trim(),
          password: this.formData.password |> trim()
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
            // sls('username', this.formData.username)
            // sls('password', '')
            await this.updateToken(token)
            await this.getUserInfo()
            onLoginSuccess()
            console.log('loginOk' + this.homeShareInfo.invitation_record_id)
            if (this.homeShareInfo.invitation_record_id) {
              store.commit('home/setLoginFlag', true)
            }
            authBindTutor()
          }
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loading.submit = false
      }
    },
    onRegister() {
      cmmRoutes.redirect2_login_register(this.fromPage)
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

  .input-box {
    height: 90rpx;
    padding-top: 10rpx;
    padding-right: 15rpx;
    padding-bottom: 10rpx;
    padding-left: 15rpx;
    background: #f9f9f9;
    border-radius: 16rpx;
  }

  .btn-2 {
    height: 90rpx;
    font-size: 28rpx;
    line-height: 90rpx;
    color: #fff;
    background: #ff5628;
    box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
  }
}
</style>
