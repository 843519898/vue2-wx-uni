<template>
  <view v-show="!isStrictRelease && showDevInput" class="switch-container flex align-items-center">
    <!--    <u-select v-show="isRelease" @confirm="confirm" v-model="showDevInput" :list="vueAppModeList" />-->
    <radio-group @change="onChange">
      <radio
        v-for="(item, index) in vueAppModeList"
        :key="index"
        class="align-items-center mr8"
        style="display: inline-flex"
        :value="item.value"
        :checked="appMode == item.value"
      >
        {{ item.label }}
      </radio>
    </radio-group>
    <view>
      <switch :checked="isRelease" @change="onReleaseChange" />
      {{ isRelease ? '现在是发布模式' : '现在是审核模式' }}
    </view>
  </view>
</template>

<script>
import { gls, sls } from '@/utils/storage'
import { signout } from '@/services/module/user'
import { mapActions } from 'vuex'
import { isStrictRelease } from '@/utils/env'
import dayjs from 'dayjs'

export default {
  name: 'SwitchApi',
  data() {
    return {
      isStrictRelease,
      showDevInput: false,
      isRelease: gls('IS_RELEASE'),
      appMode: gls('VUE_APP_MODE'),
      vueAppModeList: [
        { value: 'test', label: 'test' },
        { value: 'stage', label: 'stage' },
        { value: 'prod', label: 'prod' }
      ]
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo']),
    onOpen() {
      uni.showToast({
        title: `buildTime：${dayjs(BUILD_TIME).format('YYYY-MM-DD HH:mm:ss')}`,
        icon: 'none',
        duration: 3000
      })
      this.showDevInput = true
    },
    async onChange(v) {
      const pages = getCurrentPages()
      const page = pages[pages.length - 1]
      try {
        if (page.route !== 'pagesA/common/login/index') {
          try {
            signout({}, { commonCheck: false })
          } catch (e) {
            console.error(e)
          }
          this.clearToken()
          this.clearUserInfo()
          uni.reLaunch({
            url: '/pagesA/common/login/index'
          })
        }
      } catch (e) {
        console.error(e)
      }
      const value = v.detail.value
      this.appMode = value
      sls('VUE_APP_MODE', value)
      uni.showToast({
        title: `切换到环境${value}`,
        icon: 'none'
      })
    },
    onReleaseChange(v) {
      this.isRelease = v.detail.value
      sls('IS_RELEASE', this.isRelease)
    }
  }
}
</script>

<style lang="scss" scoped>
.switch-container {
  .wechat-btn {
    height: 65rpx;
    font-size: 28rpx;
    line-height: 65rpx;
    color: #fff;
    background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
    box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
  }
}
</style>
