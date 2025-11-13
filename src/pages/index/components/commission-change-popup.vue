<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :close-on-click-overlay="false"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div
      class="w-682 bg-f br28 pl58 pr58 pt48 pb48 flex-center flex-direction-column relative box-sizing-border-box"
    >
      <img src="@cdn?a767fe4457f2" class="w-506 h-40" />
      <img src="@cdn?9b78baa012ac" class="w-550 h-686 relative top-[-20px]" />
      <div class="c666 fs32">
        官方公众号及时推送调佣、掉链等信息,并有<span class="c333 font-weight-500">专属客服</span>协助处理～
      </div>
      <u-button
        v-if="status === 1"
        type="primary"
        color="#FF5628"
        :custom-style="{
          width: '566rpx',
          height: '90rpx',
          borderRadius: '16rpx',
          fontWeight: '600',
          marginTop: '32rpx'
        }"
        @click="getKnow"
        >我知道了</u-button
      >
      <u-button
        v-if="status === 2"
        type="primary"
        color="#FF5628"
        :custom-style="{
          width: '566rpx',
          height: '90rpx',
          borderRadius: '16rpx',
          fontWeight: '600',
          marginTop: '32rpx'
        }"
        @click="goAdd"
        >关注公众号，开启通知</u-button
      >
      <u-button
        v-if="status === 3"
        type="primary"
        color="#FF5628"
        :custom-style="{
          width: '566rpx',
          height: '90rpx',
          borderRadius: '16rpx',
          fontWeight: '600',
          marginTop: '32rpx'
        }"
        @click="addDouyin"
        >{{ isRelease ? '授权抖音号，开启通知' : '' }}</u-button
      >
    </div>
    <div class="flex-center mt32">
      <img src="@cdn?21875d99a803" class="w-80 h-80" @click="onClose" />
    </div>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess" />
  </u-popup>
</template>
<script>
import { setWxConfigOn } from '../../../services/module/commssion'
import AuthDouPopup from '../../../components/common/auth-dou-popup.vue'
import { gls, sls } from '@/utils/storage'
import { isRelease } from '@/utils/env'

export default {
  name: 'CommissionChangePopup',
  components: { AuthDouPopup },
  data() {
    return {
      show: false,
      status: 1,
      isRelease
    }
  },
  methods: {
    onOpen(status = 1) {
      uni.hideTabBar()
      this.status = status
      this.show = true
      sls('showCommissionChangeNotice', true)
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    },
    async getKnow() {
      try {
        const {
          data: { data, errCode, msg }
        } = await setWxConfigOn()
        if (errCode != 0) {
          uni.showToast({
            title: msg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '调佣、掉链等通知开启成功',
          icon: 'none'
        })
        this.onClose()
      } catch (e) {
        console.log(e)
      }
    },
    goAdd() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
    },
    addDouyin() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getKnow()
    }
  }
}
</script>

<style scoped lang="scss"></style>
