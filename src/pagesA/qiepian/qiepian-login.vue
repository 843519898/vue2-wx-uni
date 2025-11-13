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
        <view class="mt40 c333 fs32">选品上蝉选 选爆品快人一步</view>
        <view class="mt-percentage-30 c666 fs32">即将进入切片工作台</view>
        <view class="mt20 c333 fs36">您将获得</view>
        <view class="step-box p32 fs24 mt46">
          <view v-for="(item, index) in stepArr" :key="item" class="step-item flex">
            <view class="step-icon mr16">{{ index + 1 }}</view>
            <view class="c666">{{ item }}</view>
          </view>
        </view>
        <button
          :loading="loading.wxLogin"
          open-type="getUserInfo"
          size="default"
          class="wechat-btn flex justify-content-center align-items-center"
          type="default"
          @getuserinfo="onWechatLogin"
        >
          快捷登录
        </button>
      </view>
    </view>
    <bindDialog ref="bindDialog"></bindDialog>
    <HasOtherAccountDialog ref="hasOtherDialog" />
  </view>
</template>

<script>
import { login } from '@/utils/weixin'
import { userInfo, wechatBind } from '@/services/module/user'
import { cmmRoutes } from '@/routes'
import { mapActions } from 'vuex'
import { showToast } from '@/utils/tools'
import BindDialog from '@/pagesA/qiepian/components/bind-dialog'
import HasOtherAccountDialog from '@/pagesA/qiepian/components/has-other-account-dialog'
import { trackEvent } from '@/common/event'

export default {
  name: 'QiepianLogin',
  components: {
    BindDialog,
    HasOtherAccountDialog
  },
  onUnload() {
    this.setLastPage()
  },
  onLoad() {
    trackEvent('SectionWorkbench', 'View', 'WechatBinding')
  },
  data() {
    return {
      loading: {
        wxLogin: false
      },
      debugWx: null,
      stepArr: ['新出炉的kol达人直播和商品素材', '高销量商品视频推荐', '手把手切片培训教程'],
      hasSetLastPage: false
    }
  },
  methods: {
    ...mapActions('user', ['updateUserInfo']),
    async onWechatLogin() {
      try {
        this.loading.wxLogin = true
        const { errMsg, code } = await login()
        if (errMsg != 'login:ok') {
          this.showToast('获取code失败')
          return
        }
        const {
          data: { data, errMsg: msg2, errCode }
        } = await wechatBind({ code })
        if (errCode === 40022) {
          this.openQrCode()
          trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 2)
          return
        }
        if (errCode === 50010) {
          this.openHasOtherAccountDialog()
          trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 2)
          return
        }
        if (errCode != 0) {
          showToast(msg2)
          trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 2)
          return
        } else {
          trackEvent('SectionWorkbench', 'Click', 'WechatBinding', 1)
          showToast(data)
          await this.getUserInfo()
          this.setLastPage()
          await uni.navigateBack()
        }
      } catch (e) {
        console.log(e)
        this.showToast('网络错误')
      } finally {
        this.loading.wxLogin = false
        trackEvent('SectionWorkbench', 'Click', 'WechatBinding')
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
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  height: 100vh;
  overflow: hidden;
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
