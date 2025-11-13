<template>
  <div class="page pt24 safe-area-inset-bottom">
    <!--#ifdef MP-WEIXIN-->
    <!--    <t-captcha-->
    <!--      id="captcha"-->
    <!--      app-id="2043708822"-->
    <!--      @verify="handlerVerify" />-->
    <!--#endif-->
    <u-form v-if="isRelease" ref="uForm" :model="formData" label-width="180rpx">
      <div class="box pl24 pr24">
        <u-form-item label="真实姓名"
          ><u-input v-model="formData.name" type="text" :border="false" placeholder="请输入姓名" maxlength="10"
        /></u-form-item>
        <u-form-item label="身份证号码"
          ><u-input
            v-model="formData.id_card"
            type="text"
            :border="false"
            placeholder="请输入身份证号码"
            maxlength="18"
        /></u-form-item>
        <u-form-item label="支付宝账号"
          ><u-input
            v-model="formData.pay_account"
            type="text"
            :border="false"
            placeholder="请输入支付宝账号"
            maxlength="40"
        /></u-form-item>
        <u-form-item label="手机号"
          ><u-input
            v-model="formData.pay_phone"
            type="number"
            :border="false"
            placeholder="请输入您的的手机号"
            maxlength="11"
        /></u-form-item>
      </div>
      <!--      <div class="box pl24 pr24">-->
      <!--        <u-form-item label="手机号码"><u-input v-model="info.phone" disabled type="text" :border="false"  /></u-form-item>-->
      <!--        <u-form-item label="短信验证码" label-width="170rpx" prop="name" style="height: 100rpx">-->
      <!--          <u-input v-model="formData.code" />-->
      <!--          <view slot="right" class="phone-code flex align-items-center justify-content-center">-->
      <!--            <text v-if="num === 60" @click="showSlider" class="fs28"-->
      <!--                  :class="(formData.pay_account && formData.name && formData.id_card  && agreeRules )? 'cff7752' : 'c999'">-->
      <!--              获取验证码-->
      <!--            </text>-->
      <!--            <text v-else class="fs28 c999">{{ num }}s</text>-->
      <!--          </view>-->
      <!--        </u-form-item>-->
      <!--      </div>-->
      <view class="bottom-button safe-area-inset-bottom">
        <view class="bottom-button-tips flex justify-content-center align-items-center">
          <!--          <u-checkbox-group>-->
          <!--            <u-checkbox v-model="agreeRules" shape="circle" active-color="#FF7752" size="22"></u-checkbox>-->
          <!--          </u-checkbox-group>-->
          <cx-radio :value="agreeRules" @change="(v) => (agreeRules = v)">
            <div style="width: 576rpx; height: 64rpx; line-height: 32rpx" class="c333 fs24">
              本人承诺已阅读并同意<span class="cff5110" @click.stop="seeRules">《经营服务合作协议》</span>
              本人按照协议内容向贵公司提供相应服务
            </div>
          </cx-radio>
        </view>
        <view class="flex align-items-center pl24 pr24 pt18 pb18">
          <button
            :loading="loadingSubmit"
            class="bottom-button-2 mb18"
            :class="isDisable ? 'bottom-button-disable' : ''"
            @click="savePayAccountInfo"
          >
            保存
          </button>
        </view>
        <back-app></back-app>
      </view>
    </u-form>
    <div v-else>暂无数据</div>
  </div>
</template>

<script>
import { isCardId, isMobileNumber, throttle } from '@/utils/tools'
import { doukePersonalSend, getPayAccountInfo, savePayAccountInfo } from '@/services/module/douke'
import { mapGetters } from 'vuex'
import { map } from 'ramda'
import { cmmRoutes } from '@/routes'
import { isRelease } from '@/utils/env'
import CxRadio from '@/components/common/cx-radio.vue'

export default {
  name: 'AddAccount',
  components: { CxRadio },
  data() {
    return {
      formData: {
        id: null,
        name: '',
        id_card: '',
        pay_account: '',
        // code: '',
        // number: null,
        pay_phone: ''
      },
      countDownMet: null,
      num: 60,
      loadingSubmit: false,
      agreeRules: false,
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    isDisable() {
      return !(
        this.formData.name &&
        this.formData.id_card &&
        this.formData.pay_account &&
        this.formData.pay_phone &&
        this.agreeRules
      )
    }
  },
  onLoad() {
    this.getPayAccountInfo()
  },
  methods: {
    seeRules() {
      console.log('seeRules')
      cmmRoutes.nav2_licenseAgreement()
    },
    async getPayAccountInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getPayAccountInfo()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        if (data) {
          Reflect.ownKeys(this.formData)
            |> map((item) => {
              this.formData[item] = data[item]
            })
        }
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    },
    async savePayAccountInfo() {
      if (this.isDisable) return
      if (!isCardId(this.formData.id_card)) {
        uni.showToast({
          title: '身份证格式错误',
          icon: 'none'
        })
        return
      }
      if (!isMobileNumber(this.formData.pay_phone).flag) {
        uni.showToast({
          title: isMobileNumber(this.formData.pay_phone).message,
          icon: 'none'
        })
        return
      }
      try {
        this.loadingSubmit = true
        const {
          data: { data, errCode, errMsg }
        } = await savePayAccountInfo({
          ...this.formData,
          phone: this.info.phone
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        // #ifdef MP-WEIXIN
        const pages = getCurrentPages()
        const prevPage = pages[pages.length - 2]
        if (prevPage) {
          prevPage.setData({
            //直接给上移页面赋值
            needResetPage: true
          })
        }
        // #endif
        uni.navigateBack({
          delta: 1
        })
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        this.loadingSubmit = false
      }
    },
    handlerVerify: throttle(function ({ detail: { ticket } }) {
      this.onSendCode()
    }, 1000),
    showSlider() {
      if (this.isDisable) return
      // this.handlerVerify()
      this.onSendCode()
      // this.selectComponent('#captcha').show()
    },
    onSendCode: async function () {
      this.countDownMet = setInterval(() => {
        if (this.num === 0) {
          clearInterval(this.countDownMet)
          this.num = 60
          this.countDownMet = null
        } else {
          this.num -= 1
        }
      }, 1000)
      if (this.num === 60) {
        const {
          data: { data }
        } = await doukePersonalSend()
        this.formData['number'] = data
      }
    }
  }
}
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background: #f5f5f5;

  .box {
    margin: 0 24rpx 24rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

    .phone-code {
      position: relative;
      max-width: 204rpx;
      min-width: 204rpx;

      &::before {
        position: absolute;
        top: 50%;
        left: 0;
        display: block;
        width: 2rpx;
        height: 40rpx;
        background: #ebebeb;
        content: '';
        transform: translateY(-50%);
      }
    }
  }

  .bottom-button {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    background: #fff;
    box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

    .bottom-button-tips {
      width: 100%;
      height: 96rpx;
    }

    .bottom-button-2 {
      display: flex;
      height: 85rpx;
      font-size: 28rpx;
      color: #fff;
      background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      border: none;
      border-radius: 50rpx;
      flex: 1;
      align-items: center;
      justify-content: center;

      &::after {
        display: none;
      }
    }

    .bottom-button-disable {
      opacity: 0.5;
    }
  }
}
</style>
