<template>
  <div class="page-background-F5F5F5 pt24 pl24 pr24">
    <u-navbar
      v-if="!isInMiniProgram"
      placeholder
      title="系统设置"
      :title-style="{ fontWeight: 'bold' }"
      :safe-area-inset-top="true"
    >
      <div slot="left" class="u-nav-slot flex items-center outline-none">
        <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
      </div>
    </u-navbar>
    <div style="box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%)" class="bg-f br24 pt40 pb34 pl24 pr24">
      <div class="flex-between align-items-center">
        <div class="c333 fs32 font-weight-600">商品识别</div>
        <u-switch
          v-model="value"
          active-color="#FF5628"
          inactive-color="#DDDDDD"
          :size="22"
          async-change
          @change="onChange"
        ></u-switch>
      </div>
      <div class="fs20 c999 mt12">
        {{ value ? '关闭后将不会识别您复制的(剪切板)商品/视频链接' : '开启后将识别您复制的(剪切板)商品/视频链接' }}
      </div>
    </div>

    <div
      style="box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%)"
      class="bg-f br24 pt-40 pb-34 pl-24 pr-24 mt-24"
    >
      <div class="flex-between align-items-center">
        <div class="c333 fs32 font-weight-600">自动升级</div>
        <u-switch
          v-model="cosratioValue"
          active-color="#FF5628"
          inactive-color="#DDDDDD"
          :size="22"
          async-change
          @change="onChangeCosratio"
        ></u-switch>
      </div>
      <div class="fs20 c999 mt12">开启后，将会在橱窗商品有蝉选高佣时自动为您升级（不会替换定向链接商品）</div>
    </div>

    <div
      style="box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%)"
      class="bg-f br24 pt-40 pb-34 pl-24 pr-24 mt-24"
    >
      <div class="flex-between align-items-center">
        <div class="c333 fs32 font-weight-600">实付金额</div>
        <u-switch
          v-model="realPayValue"
          active-color="#FF5628"
          inactive-color="#DDDDDD"
          :size="22"
          async-change
          @change="onChangeRealPay"
        ></u-switch>
      </div>
      <div class="fs20 c999 mt12">开启后，「收益看板」内所有实付金额字段都会被展示</div>
    </div>

    <!-- <div
      v-if="!isInApp"
      style="box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%)"
      class="bg-f br24 pt-40 pb-34 pl-24 pr-24 mt-24 flex justify-content-space-between align-items-center"
      @click="onClickFace"
    >
      <div>
        <div class="c333 fs32 font-weight-600">实名认证</div>
        <div class="fs20 c999 mt-12">提升账号及余额安全</div>
      </div>
      <div class="flex-center">
        <div v-if="userFace.name" class="mr-16 c333 fs-28">{{ userFace.name }}</div>
        <div v-else class="mr-16 fs-28 c999">未认证</div>
        <img src="@cdn?e22d810251b7" class="w-10 h-20" />
      </div>
    </div> -->

    <div
      style="box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%)"
      class="bg-f flex justify-content-space-between align-items-center br24 pt44 pb44 pl24 pr24 mt24"
      @click="onOpenAbout"
    >
      <div class="fs32 font-weight-600 c333">关于我们</div>
      <img src="@cdn?e22d810251b7" class="w-10 h-20" />
    </div>
    <div v-if="!isInApp" class="fixed-bottom safe-area-padding">
      <div class="pb32">
        <u-button
          type="primary"
          color="#ffffff"
          :custom-style="{
            width: '702rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            color: '#FF5628',
            border: '2rpx solid rgba(189, 189, 189, 0.4)',
            fontSize: '28rpx'
          }"
          @click="onFuncButton()"
          >退出登录
        </u-button>
      </div>
    </div>
    <dy-agree-popup ref="dyAgreePopupRef" @ok="onAgreeFunc"></dy-agree-popup>
    <dy-confirm-popup
      ref="dyConfirmPopupRef"
      content="关闭后，重新打开需要重新授权"
      confirm-left="确认关闭"
      confirm-right="暂不关闭"
      @ok="onAgreeFunc"
    ></dy-confirm-popup>
    <no-face-popup ref="noFacePopupRef"></no-face-popup>
    <confirm-popup ref="confirmPopupRef" @cancel="handleSetConfig(false)"></confirm-popup>
  </div>
</template>

<script>
import Vue from 'vue'
import { exitLogin } from '../../common/login'
import { mapActions, mapGetters } from 'vuex'
import DyAgreePopup from '@/pagesA/components/dy-link/components/dy-agree-popup'
import { userInfo, uSwitchSetConfig, getUserFaceVerify } from '@/services/module/user'
import DyConfirmPopup from '@/pagesA/components/dy-link/components/dy-confirm-popup'
import NoFacePopup from './components/no-face-popup.vue'
import ConfirmPopup from './components/confirm-popup.vue'

export default {
  name: 'Index',
  components: { NoFacePopup, DyConfirmPopup, DyAgreePopup, ConfirmPopup },
  data() {
    return {
      value: false,
      cosratioValue: false,
      userFace: {},
      realPayValue: false,
      isInApp: Vue.prototype.isInApp,
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  onLoad() {
    // this.getUserFaceVerifyApi()
    this.setSysConfig()
  },
  methods: {
    ...mapActions('share', ['setHomeShareInfo']),
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    setSysConfig() {
      this.value = this.info?.sys_config?.clipboard_detect?.status === 2
      this.cosratioValue = this.info?.sys_config?.auto_change_cosratio?.status === 2
      this.realPayValue = this.info?.sys_config?.real_pay_switch?.status === 2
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
    onClickFace() {
      if (this.userFace?.name) {
        uni.navigateTo({
          url: '/pagesA/config/face'
        })
      } else {
        this.$refs.noFacePopupRef.onOpen()
      }
    },
    async onChange(val) {
      if (val) {
        this.$refs.dyAgreePopupRef.onOpen()
        return
      }
      this.$refs.dyConfirmPopupRef.onOpen()
    },
    onFuncButton() {
      const that = this
      wx.showModal({
        content: '是否退出登录',
        confirmColor: '#ff7752',
        success(res) {
          if (res.confirm) {
            that.confirmOut()
            that.setHomeShareInfo({})
          }
        }
      })
    },
    async confirmOut() {
      let isToRegister = this.isInMiniProgram
      // #ifdef H5
      isToRegister = true
      // #endif
      await exitLogin(null, true, isToRegister)
    },
    onAgreeFunc(val) {
      this.value = val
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
    onOpenAbout() {
      uni.navigateTo({
        url: '/pagesA/config/about'
      })
    },
    async handleSetConfig(val) {
      try {
        if (!this.token) {
          uni.showTabBar()
        }
        const {
          data: { errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'auto_change_cosratio',
          status: val ? 2 : 1
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: val ? '已开启商品自动升级' : '已关闭',
          icon: 'none'
        })
        this.cosratioValue = val
        this.updateUser()
      } catch (e) {
        console.log(e)
      }
    },
    async onChangeRealPay(val) {
      try {
        if (!this.token) {
          uni.showTabBar()
        }
        const {
          data: { errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'real_pay_switch',
          status: val ? 2 : 1
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
        uni.showToast({
          title: val ? '成功打开' : '已关闭',
          icon: 'none'
        })

        await this.updateUser()
        this.setSysConfig()
      } catch (e) {
        console.log(e)
      }
    },
    onChangeCosratio(val) {
      if (val) {
        this.handleSetConfig(true)
      } else {
        this.$refs.confirmPopupRef.open()
      }
    },

    onBackpage() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.fixed-bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
}
</style>
