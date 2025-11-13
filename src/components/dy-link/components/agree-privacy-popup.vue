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
      <div class="c333 font-weight-600 fs44">温馨提示</div>
      <div class="c666 fs32 mt32 pl48 pr48" style="line-height: 26px">
        感谢您使用蝉选，蝉选尊重并严格保护用户隐私， 请您仔细阅读并充分理解相关条款，以帮助您了解
        维护自己隐私权的方式。
      </div>
      <div class="c666 fs32 pl48 pr48" style="line-height: 26px">
        您点击同意即表示您已阅读并通过<span class="cff5628" @click="onClickH5(1)">《用户协议》</span> 和<span
          class="cff5628"
          @click="onClickH5(2)"
          >《隐私政策》</span
        >，我们将尽全力保护您的个人信息 和合法权益，感谢您信任并使用蝉选
      </div>
      <div class="flex mt40 h-94 w-682" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c666 fs32" @click="onNoAgree">不同意</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32 font-weight-500" @click="onFuncAgree">同意</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { getPrivacyVerify } from '../../../services/module/user'
import { userInfo } from '@/services/module/user'
import { mapActions, mapGetters } from 'vuex'
import { exitLogin } from '../../../common/login'
import { getBaseJxUrl } from '../../../utils/tools'

export default {
  name: 'AgreePrivacyPopup',
  data() {
    return {
      show: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  mounted() {
    uni.$on('onAgreePrivacyPopup', (data) => {
      this.onOpen()
    })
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
      try {
        if (!this.token) {
          uni.showTabBar()
        }
        const {
          data: { errCode, errMsg }
        } = await getPrivacyVerify()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        // this.updateUser()
        this.onClose()
        uni.reLaunch({
          url: `/pages/index/index`
        })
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
    },
    async onNoAgree() {
      await exitLogin()
    },
    onClickH5(number) {
      uni.navigateTo({
        url: '/pages/goods/commont-more',
        success: (msg) => {
          msg.eventChannel.emit('acceptDataFromOpenerPage', {
            url: `${getBaseJxUrl()}/h5/privacy-word/${number === 1 ? 'service' : 'policy'}`
          })
        }
      })
    }
  }
}
</script>

<style scoped></style>
