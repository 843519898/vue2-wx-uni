<template>
  <div class="page pt24 safe-area-inset-bottom">
    <!--#ifdef MP-WEIXIN-->
    <!--    <t-captcha-->
    <!--      id="captcha"-->
    <!--      app-id="2043708822"-->
    <!--      @verify="handlerVerify" />-->
    <!--#endif-->
    <view class="box">
      <view class="title flex align-items-center pl25">
        <img :src="require('@cdn?2f162b45740b')" style="width: 217rpx; height: 27rpx" />
      </view>
      <view class="grid grid-gap-18 grid-template-columns-3 pl24 pr24 pb32" style="gap: 10px">
        <view
          v-for="(item, index) in moneyList"
          :key="index"
          :class="[
            indexSelect === index ? 'money-active' : '',
            moneyInfo.Balance >= item ? '' : 'money-disable',
            'money-item',
            'flex',
            'align-items-center',
            'justify-content-center'
          ]"
          @click="onClickItem(item, index)"
        >
          <text class="num-font fs40">{{ item }}</text>
          <text class="fs22">元</text>
        </view>
        <view
          class="money-item flex align-items-center justify-content-center"
          :class="[
            indexSelect === moneyList.length ? 'money-active' : '',
            moneyInfo.Balance > 0 ? '' : 'money-disable'
          ]"
          @click="onClickItem(moneyInfo.Balance, moneyList.length)"
        >
          <text class="fs30">全部提现</text>
        </view>
      </view>
    </view>
    <div v-if="isRelease">
      <div v-if="payAccountInfo">
        <view class="box pl24 pt20 pr24">
          <view class="flex justify-content-space-between align-items-baseline">
            <view class="fs28 c333 font-weight-600">提现到支付宝</view>
            <view class="fs20 c666 flex align-items-center" @click="setAccount()">
              修改账号
              <u-icon name="arrow-right" style="color: #666" size="9" />
            </view>
          </view>
          <u-form ref="uForm" :model="form" label-width="170rpx">
            <u-form-item label="支付宝账户" label-width="170rpx" prop="name" style="height: 100rpx">
              <u-input
                v-model="form.account"
                border="none"
                placeholder="邮箱号码或者手机号码"
                :clearable="false"
                disabled
                disabled-color="transparent"
              />
            </u-form-item>
            <u-form-item label="账户姓名" label-width="170rpx" prop="name" style="height: 100rpx">
              <u-input
                v-model="form.name"
                border="none"
                placeholder="该账户实名认证姓名"
                :clearable="false"
                disabled
                disabled-color="transparent"
              />
            </u-form-item>
          </u-form>
        </view>
        <view class="box pl24 pt20 pr24">
          <view class="flex justify-content-space-between align-items-baseline">
            <view class="fs28 c333 font-weight-600">身份验证</view>
          </view>
          <u-form ref="uForm" :model="form" label-width="170rpx">
            <u-form-item label="手机号码" label-width="170rpx" prop="name" style="height: 100rpx">
              <u-input v-model="info.phone" disabled disabled-color="transparent" border="none" />
            </u-form-item>
            <u-form-item
              label="验证码"
              label-width="170rpx"
              prop="name"
              style="height: 100rpx"
              :border-bottom="false"
            >
              <u-input
                v-model="form.code"
                type="number"
                placeholder="输入验证码"
                :clearable="false"
                border="none"
              />
              <view slot="right" class="phone-code flex align-items-center justify-content-center">
                <text
                  v-if="num === 60"
                  class="fs28"
                  :class="form.account && form.name && indexSelect !== -1 ? 'cff7752' : 'c999'"
                  @click="showSlider"
                  >获取验证码</text
                >
                <text v-else class="fs28 c999">{{ num }}s</text>
              </view>
            </u-form-item>
          </u-form>
        </view>
      </div>
      <div v-else>
        <view class="box pl24 pt20 pr24">
          <view class="flex justify-content-space-between align-items-baseline">
            <view class="fs28 c333 font-weight-600">提现到支付宝</view>
          </view>
          <div class="flex flex-direction-column align-items-center">
            <img src="@cdn?8ac711957c28" class="mt44" style="width: 456rpx; height: 264rpx" />
            <div class="cff5110 fs24 mt32" @click="addAccount">前往设置提现账号></div>
            <div style="height: 62rpx"></div>
          </div>
        </view>
      </div>
    </div>
    <view class="box pt30 pl26 pr24 pb40">
      <view class="flex align-items-center">
        <image
          :src="require('@cdn?bfbe269d8c02')"
          class="mr16 relative"
          style="top: -2rpx; width: 30rpx; height: 30rpx"
        />
        <div class="c1D2129 fs28 font-weight-500">提现须知</div>
      </view>
      <view class="c86909C fs24 mt24">
        <view class="font-weight-500">1. 提现规则：</view>
        <view class="ml24 line-height-44">
          • 根据国家要求，单笔最高可提现金额为1万元，单笔最低可提现金额为1.00元，<text class="text-#FF5628"
            >每次提现系统将收取6.5%的提现手续费</text
          >，每张身份证每个自然月总提现金额不能超过98000元，并且每天仅可提现1次。
        </view>
        <view class="ml24 line-height-44">
          • 办理个体工商户<span class="cef4444">提供增值税专用发票</span>可走线下提现免手续费，了解详情点击<text
            class="text-#FF5628"
            @click="onContact"
            >联系小蝉同学</text
          >。
        </view>
        <view class="line-height-44">
          <span class="font-weight-500">2.资金安全提示：</span>为了您资金安全，需完成实名认证后才能提现佣金。</view
        >
        <view class="line-height-44">
          <span class="font-weight-500">3.到账时间：</span
          >提现申请成功后，预计48小时内到账，节假日顺延至72小时。</view
        >
      </view>
    </view>
    <view style="height: 144rpx"></view>
    <view class="bottom-button safe-area-inset-bottom">
      <!-- <view class="bottom-button-tips flex justify-content-center align-items-center">
        <image :src="require('@cdn?bfbe269d8c02')" class="mr8" style="width: 27rpx; height: 27rpx" />
        <text class="c333 font-weight-400 fs24">温馨提醒：您成功申请提现后，预计48小时</text>
      </view> -->
      <view class="flex align-items-center pl24 pr24 pt18 pb18">
        <!--        <button @click="onReflect" :loading="loadingSubmit" class="bottom-button-2 mb18" :class="isDisable">确认提现</button>-->
        <button
          class="bottom-button-2 mb18"
          :class="isDisable ? 'bottom-button-disable' : ''"
          @click="() => showConfirm()"
        >
          确认提现
        </button>
      </view>
    </view>
    <reflect-face-popup ref="reflectFacePopupRef"></reflect-face-popup>
    <confirm-withdraw ref="ConfirmWithdraw" @ok="onReflect" @contact="onContact" />
    <back-app></back-app>
    <CustomerServicePopup ref="customerServicePopup" />
  </div>
</template>

<script>
import {
  codeValidate,
  doukePersonalSend,
  doukePersonalWallet,
  doukePersonalWithdrawal,
  getPayAccountInfo,
  getWalletInfo,
  walletWithdrawal
} from '@/services/module/douke'
import { getUserFaceVerify } from '@/services/module/user'
import { mapGetters } from 'vuex'
import { throttle } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import ConfirmWithdraw from './components/confirm-withdraw'
import { isRelease } from '@/utils/env'
import ReflectFacePopup from './components/reflect-face-popup.vue'
import CustomerServicePopup from '@/components/common/customer-service-popup'

export default {
  name: 'Index',
  components: { ReflectFacePopup, ConfirmWithdraw, CustomerServicePopup },
  data() {
    return {
      isRelease,
      loadingSubmit: false,
      moneyList: [10, 50, 100, 500, 1000, 2000, 5000, 10000],
      indexSelect: -1,
      form: {
        account: '',
        name: '',
        code: null,
        number: null
      },
      moneyInfo: {},
      num: 60,
      countDownMet: null,
      withdrawStatusObj: {
        0: '每日可提现1次，审核成功后预估30分钟到账',
        1: '您有一笔提现待审核订单，暂不可进行提现',
        2: '您有一笔提现审核不通过，快去提现明细看看吧',
        3: '您有一笔待打款订单，暂不可进行提现',
        4: '您今天已成功提现，每日只可提现一次',
        5: '您有一笔提现打款失败，快去提现明细看看吧',
        6: '您有一笔提现待审核订单，暂不可进行提现',
        11: '本月提现金额已超过98000元'
      },
      payAccountInfo: null,
      confirmDisabled: false,
      userFace: {},
      payAccountFace: {},
      walletType: ''
    }
  },
  onLoad(option) {
    this.walletType = option?.type ?? ''
    this.walletType ? this.getWalletInfoApi() : this.getApiMoney()
    this.getUserFaceVerifyApi()
    this.getPayAccountInfo()
  },
  onShow(options) {
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.needResetPage) {
      this.walletType ? this.getWalletInfoApi() : this.getApiMoney()
      this.getUserFaceVerifyApi()
      this.getPayAccountInfo()
      // #ifdef MP-WEIXIN
      page.setData({
        needResetPage: false
      })
      // #endif
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    isDisable() {
      if (this.confirmDisabled) return true
      return !(this.form.account && this.form.name && this.indexSelect !== -1 && this.info.phone && this.form.code)
    }
  },
  methods: {
    async getWalletInfoApi() {
      try {
        const {
          data: { data, errCode }
        } = await getWalletInfo({
          wallet_type: this.walletType
        })
        this.moneyInfo = {
          Balance: Number(data?.balance ?? 0),
          IsWithdraw: data?.is_withdraw,
          ToBeRecorded: Number(data?.to_be_recorded ?? 0),
          WithdrawStatus: data?.withdraw_status
        }
      } catch (e) {
        console.log(e)
      }
    },
    async getUserFaceVerifyApi() {
      try {
        const {
          data: { data, errCode }
        } = await getUserFaceVerify()
        this.userFace = data ?? {}
      } catch (e) {
        console.log(e)
      }
    },
    async showConfirm() {
      if (this.isDisable) return
      if (!this.isSubmit()) return
      if (!this.userFace?.name) {
        this.$refs.reflectFacePopupRef.onOpen(2)
        return
      }
      try {
        this.loadingSubmit = true
        const {
          data: { data, errCode, errMsg }
        } = await codeValidate({
          code: this.form.code,
          number: this.form.number
        })
        console.log('showConfirm', data)
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        const original_amount = this.moneyList[this.indexSelect] ?? this.moneyInfo.Balance
        this.$refs.ConfirmWithdraw.onOpen(original_amount)
      } catch (e) {
        uni.showToast({
          title: '网络错误'
        })
        console.log('e', e)
      } finally {
        this.loadingSubmit = false
      }
    },
    async getPayAccountInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getPayAccountInfo()
        if (errCode !== 0) {
          uni.showToast({ title: errMsg, icon: 'none' })
          return
        }
        this.payAccountFace = data ?? {}
        this.payAccountInfo = data
        if (data) {
          this.form.name = data.name
          this.form.account = data.pay_account
          this.form.id = data.id
        }
      } catch (e) {
        uni.showToast({ title: '网络错误', icon: 'none' })
      }
    },
    addAccount() {
      cmmRoutes.nav2_mine_reflect_addAccount()
    },
    setAccount() {
      if (!isRelease) return
      if (!this.userFace?.name || this.payAccountFace?.verify_status === 3) {
        cmmRoutes.nav2_mine_reflect_addAccount()
      } else {
        if (this.payAccountFace?.day_change_times < 2 && this.payAccountFace?.month_change_times < 10) {
          this.$refs.reflectFacePopupRef.onOpen(1)
        } else {
          uni.showToast({
            title: '点击超过次数',
            icon: 'none'
          })
        }
      }
    },
    onClickItem(item, index) {
      console.log('onClickItem', item, index)
      if (index === this.moneyList.length && this.moneyInfo.Balance <= 0) return //全部提现时  金额不大于0  不能选中
      if (this.moneyInfo.Balance < item) return
      if (item < 1) {
        uni.showToast({
          title: '最低提现金额¥1',
          icon: 'none'
        })
        return
      }
      if (item > 10000) {
        uni.showToast({
          title: '提现金额最多为1万元',
          icon: 'none'
        })
        this.indexSelect = 7
        return
      }
      this.indexSelect = index
    },
    async getApiMoney() {
      const {
        data: { data }
      } = await doukePersonalWallet()
      this.moneyInfo = data
    },
    handlerVerify: throttle(function ({ detail: { ticket } }) {
      this.onSendCode()
    }, 1000),
    showSlider() {
      if (!(this.form.account && this.form.name && this.indexSelect !== -1)) {
        return
      }
      this.onSendCode()
      // this.selectComponent('#captcha').show()
    },
    onReflect: throttle(async function (amountInfo) {
      console.log('onReflect', {
        ...this.form,
        ...amountInfo
      })
      try {
        // this.form['amount'] = this.moneyList[this.indexSelect] ?? this.moneyInfo.Balance
        let formData = {
          ...this.form,
          ...amountInfo
        }
        let withdrawalApi = doukePersonalWithdrawal
        if (this.walletType) {
          formData = { ...formData, wallet_type: this.walletType }
          withdrawalApi = walletWithdrawal
        }
        const {
          data: { errCode, errMsg }
        } = await withdrawalApi(formData)
        if (errCode !== 0) {
          if (errCode === 50011) {
            uni.showModal({
              title: '提示',
              content: errMsg,
              confirmText: '我知道了',
              confirmColor: '#ff7752',
              showCancel: false
            })
          } else {
            uni.showToast({ title: errMsg, icon: 'none' })
          }
          return
        }
        uni.showToast({ title: '提交成功', icon: 'none' })
        this.confirmDisabled = true
        this.$refs.ConfirmWithdraw.onClose()
        setTimeout(() => {
          uni.redirectTo({
            url: `/pagesB/mine/reflect/detail?current=1`
          })
        }, 1000)
      } catch (e) {
        console.log('e', e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    }),
    onSendCode: throttle(async function () {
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
        this.form['number'] = data
      }
    }, 1000),
    isSubmit() {
      if (!(this.form.account && this.form.name && this.indexSelect !== -1 && this.info.phone && this.form.code))
        return false
      if (!this.form.number) {
        uni.showToast({
          title: '请先发送验证码！',
          icon: 'none'
        })
        return false
      }
      if (!this.moneyInfo.IsWithdraw) {
        uni.showToast({
          title: this.withdrawStatusObj[this.moneyInfo.WithdrawStatus],
          icon: 'none'
        })
        return false
      }
      return true
    },
    onContact() {
      this.$refs.customerServicePopup.onOpen({
        title: '',
        img: require('@cdn?a96415a698c0'),
        desc: '长按二维码联系专属微信客服'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;

  .box {
    margin: 0 24rpx 24rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
  }

  .title {
    height: 100rpx;
    background: url('~@cdn?b135d6fa949f') no-repeat;
    background-size: 100% auto;
  }

  .money-item {
    height: 88rpx;
    color: #ff7752;
    background: #fff6f3;
    border-radius: 8rpx;
  }

  .money-active {
    color: #fff !important;
    background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  }

  .money-disable {
    color: #ccc;
    background: #f9f9f9;
  }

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
</style>
