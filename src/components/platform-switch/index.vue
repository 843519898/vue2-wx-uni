<template>
  <div class="platform-container relative">
    <u-overlay
      :show="showSwitchPlatform"
      :z-index="9900"
      :duration="350"
      :opacity="isOpenPlatformSwitchGuide ? 0.65 : 0"
      @click="onCloseSwitchPopup"
    ></u-overlay>
    <!-- 切换平台占位 -->
    <u-transition :show="!showSwitchPlatform">
      <div
        v-if="showLogo && !isInMiniProgram"
        class="platform-group flex items-center relative ml-8 z-9999"
        :class="[!isStaticShow ? 'pl-40' : 'pl-20', platformUrls.length === 1 ? 'justify-center' : '']"
        :style="customStyle"
        @click.stop="isStaticShow ? null : onSelectPlatform()"
      >
        <div v-if="!platformUrls.length">
          <img class="platform-img opacity-0" />
        </div>
        <div
          v-for="(platform, index) in platformUrls"
          :key="index"
          :class="['platform ', { active: platform.type === currentPlatform }]"
        >
          <img
            class="platform-img"
            :src="platform.type === currentPlatform ? platform.selectUrl : platform.unSelectUrl"
          />
        </div>
      </div>
    </u-transition>
    <u-transition :show="showSwitchPlatform">
      <div class="platform-group flex items-center ml-20 relative pl40"></div>
    </u-transition>
    <u-transition
      :show="showSwitchPlatform"
      mode="slide-down"
      :custom-style="{
        width: screenWidth + 'px',
        background: platformBgColor,
        clipPath: `ellipse(100% 100% at 50% 0%)`,
        position: 'fixed',
        left: 0,
        right: 0,
        top: 0,
        zIndex: 9999,
        height: '418rpx'
      }"
      :duration="showSwitchPlatform ? 150 : 200"
      @beforeEnter="$emit('onBeforeEnterSwitch')"
      @beforeLeave="$emit('onBeforeLeaveSwitch')"
    >
      <div
        class="platform-list flex h-418 px-86 relative"
        :class="[
          platforms.length > 2 ? 'justify-between' : 'justify-around',
          platformUrls.length === 1 ? 'w-full' : ''
        ]"
      >
        <img src="@cdn?716c8a629dd5" class="absolute left-0 top-0 h-418 w-442" />
        <div
          v-for="(item, index) in platformUrlsPopup"
          :key="index"
          class="flex flex-col items-center mt-192 z-99"
          :class="platformUrls.length === 1 ? 'w-full' : ''"
          @click="goPlatformHome(item)"
        >
          <img class="w-96 h-96" :src="item.type === currentPlatform ? item.selectUrl : item.unActiveUrl" />
          <div class="text-#1D2129 text-24 mt-16" :class="{ 'font-600': item.type === currentPlatform }">
            {{ item.name }}
          </div>
        </div>
      </div>
    </u-transition>
    <img
      v-show="showSwitchPlatform && isOpenPlatformSwitchGuide"
      src="@cdn?9cfe2538afe6"
      class="h-226 w-624 fixed left-100"
      style="z-index: 99999"
      :style="{ top: platformListHeight + 'px' }"
      @click="onCloseSwitchPopup"
    />
    <u-overlay
      :show="showTipOverlay"
      :z-index="9900"
      :duration="350"
      :opacity="0"
      @click="onCloseTipOverlay"
    ></u-overlay>
  </div>
</template>

<script>
import Vue from 'vue'
import { mapGetters, mapState } from 'vuex'
import store from '@/store'
import { platformEnum, switchTabUrls } from '../../store/modules/platform'
import { gls, sls } from '@/utils/storage'
import { trackEvent, reportWxEvent } from '@/common/event'
import { openRouteLink } from '@/utils/js-bridge'
import { isRelease } from '@/utils/env'

const guideKey = `PLATFORM_SWITCH_GUIDE_OPENED`

const PLATFORM_URLS = [
  {
    name: isRelease ? '抖音选品' : '选品',
    type: platformEnum.DOUYIN,
    selectUrl: require('@cdn?dacf708376a1'),
    unSelectUrl: require('@cdn?5f09763fd586'),
    unActiveUrl: require('@cdn?c32e49642e59')
  },
  {
    name: isRelease ? '小红书' : '选品',
    type: platformEnum.XIAOHONGSHU,
    selectUrl: require('@cdn?7c0c9e0fa4eb'),
    unSelectUrl: require('@cdn?f6f60e14af37'),
    unActiveUrl: require('@cdn?521d22629098')
  },
  {
    name: isRelease ? '快手选品' : '选品',
    type: platformEnum.KUAISHOU,
    selectUrl: require('@cdn?b5556fa0ddf6'),
    unSelectUrl: require('@cdn?740ee5f9bc4f'),
    unActiveUrl: require('@cdn?da997ba9424d')
  },
  {
    name: '视频号',
    selectUrl: require('@cdn?8b18e93e4a8a'),
    unSelectUrl: require('@cdn?586a8f3a132c'),
    unActiveUrl: require('@cdn?661198f8ac8e'),
    type: platformEnum.SHIPINHAO
  }
]

export default {
  name: 'PlatformSwitch',
  props: {
    bgColor: {
      type: String,
      default: ''
    },
    platformPages: {
      type: Object,
      default: () => {}
    },
    location: {
      type: String,
      default: ''
    },
    customStyle: {
      type: Object,
      default: () => {}
    },
    isStaticShow: {
      type: Boolean,
      default: false
    },
    showTip: {
      type: Boolean,
      default: false
    },
    showLogo: {
      type: Boolean,
      default: true
    },
    platforms: {
      type: Array,
      default: () => PLATFORM_URLS
    }
  },
  data() {
    return {
      showSwitchPlatform: false,
      screenWidth: 0,
      platformGroupWidth: 0,
      platformListHeight: 0,
      isOpenPlatformSwitchGuide: false,
      showSecondGuide: false,
      tipStyle: {
        background: '#fff',
        width: '400rpx',
        borderRadius: '8rpx',
        boxSizing: 'border-box'
      },
      arrowPosition: {
        top: '-8rpx',
        left: '48rpx'
      },
      position: {
        top: '190rpx',
        left: '106rpx'
      },
      showTipOverlay: false,
      resolve: undefined,
      isRelease,
      isPullDown: false,
      isInApp: Vue.prototype.isInApp,
      isInMiniProgram: Vue.prototype.isInMiniProgram,
      PLATFORM_URLS
    }
  },
  computed: {
    ...mapState('platform', ['currentShowPlatformSwitch']),
    ...mapGetters('platform', ['currentPlatform']),
    ...mapGetters('user', ['info']),
    platformBgColor() {
      if (this.bgColor.includes('linear-gradient')) {
        return this.bgColor
      }
      if (!this.bgColor) {
        return `linear-gradient(90deg, #C9F0E1 0%, #C0D1FA 100%)`
      }
      const color1 = this.convertHexToRGBA(this.bgColor, 0.33)
      const color2 = this.convertHexToRGBA(this.bgColor, 0.6)
      const rgbaColor = `linear-gradient(180deg, ${color1} 0%, ${color2} 100%)`
      return this.convertLinearGradientToHex(rgbaColor)
    },
    platformUrls() {
      if (!this.currentPlatform || !isRelease) return []

      let platformUrls = [...this.PLATFORM_URLS]

      // 将currentPlatform对应的平台移至platformUrls最后一项
      const currentPlatformIndex = platformUrls.findIndex((item) => item.type === this.currentPlatform)
      if (currentPlatformIndex !== -1) {
        const currentPlatformItem = platformUrls.splice(currentPlatformIndex, 1)[0]
        platformUrls.push(currentPlatformItem)
      }

      return platformUrls
    },
    platformUrlsPopup() {
      return this.PLATFORM_URLS
    },
    tipText() {
      const platformList = this.PLATFORM_URLS.filter((item) => item.type !== this.currentPlatform)
      return `点击切换至${platformList.map((item) => item.name.replace('选品', '')).join('、')}平台搜索`
    }
  },
  watch: {
    showTip: {
      immediate: true,
      handler(val) {
        if (val) {
          this.showTipOverlay = true
          this.showSecondGuide = true
        }
      }
    },
    currentShowPlatformSwitch: {
      deep: true,
      handler(val) {
        if (!val) {
          this.showSwitchPlatform = false
        }
      }
    },
    platforms: {
      immediate: true,
      deep: true,
      handler(val) {
        if (val && val.length > 0) {
          this.PLATFORM_URLS = []
          const platformTypeStr = PLATFORM_URLS.map((item) => item.type)
          val.forEach((item) => {
            if (platformTypeStr.includes(item.type)) {
              this.PLATFORM_URLS.push(item)
            }
          })
        } else {
          this.PLATFORM_URLS = val
        }
      }
    }
  },
  async mounted() {
    const systemInfo = uni.getSystemInfoSync()
    this.screenWidth = systemInfo.screenWidth || 375
  },
  methods: {
    onCloseGuidePopup() {
      const guideOpened = gls(guideKey)
      if (!guideOpened) {
        sls(guideKey, true)
      }
      if (this.resolve) {
        this.resolve({
          data: 1
        })
      }
    },
    awaitKuaishou(resolve) {
      this.resolve = resolve
      if (gls(guideKey)) {
        resolve()
      }
    },
    convertHexToRGBA(hex, opacity) {
      // 去除可能存在的 # 符号
      hex = hex.replace('#', '')

      // 提取 RGB 分量
      const r = parseInt(hex.substring(0, 2), 16)
      const g = parseInt(hex.substring(2, 4), 16)
      const b = parseInt(hex.substring(4, 6), 16)

      // 构建 RGBA 格式的颜色
      const rgbaColor = `rgba(${r}, ${g}, ${b}, ${opacity})`

      return rgbaColor
    },
    convertLinearGradientToHex(linearGradient) {
      // 匹配 rgba 格式的颜色值
      const rgbaRegex = /rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/g

      // 替换 rgba 格式的颜色值为十六进制格式
      const hexLinearGradient = linearGradient.replace(rgbaRegex, (match, r, g, b, a) => {
        const hexColor = `#${parseInt(r).toString(16).padStart(2, '0')}${parseInt(g)
          .toString(16)
          .padStart(2, '0')}${parseInt(b).toString(16).padStart(2, '0')}`
        return hexColor
      })

      return hexLinearGradient
    },
    onSelectPlatform(isAutoShow = false, isPullDown = false) {
      this.isPullDown = isPullDown
      store.commit('platform/clickSwitchPlatform', 'click')

      uni.pageScrollTo({
        scrollTop: 0, // 滚动到顶部
        duration: 100, // 滚动动画时长，单位为毫秒
        success: () => {
          if (isAutoShow) {
            const guideOpened = gls(guideKey)
            if (!guideOpened) {
              this.isOpenPlatformSwitchGuide = true
              sls(guideKey, true)
            } else {
              this.isOpenPlatformSwitchGuide = false
            }
          }

          this.$nextTick(() => {
            setTimeout(() => {
              this.showSwitchPlatform = true
              store.commit('platform/openPlatformSwitch')
              store.commit('platform/clickSwitchPlatform', '')
            }, 200)

            this.getPlatformListHeight()
          })
        }
      })
    },
    onCloseSwitchPopup() {
      if (this.isOpenPlatformSwitchGuide) {
        this.isOpenPlatformSwitchGuide = false
        this.onCloseGuidePopup()
      }
      this.$nextTick(() => {
        this.showSwitchPlatform = false
      })
      this.$emit('closeSwitchPopup')
    },
    goPlatformHome(item) {
      const path = this.platformPages[item.type]
      if (!path) return uni.showToast({ title: '暂无该平台相关页面', icon: 'none' })
      // 视频号 跳转蝉选优选
      if (item.type === platformEnum.SHIPINHAO) {
        // #ifdef MP-WEIXIN
        uni.navigateToMiniProgram({
          appId: 'wxb3e8615a6e18a125',
          path
        })
        // #endif
        // #ifdef H5
        openRouteLink(`cxapp://wxmini?path=${path}?id=gh_ab1af37cca1c`)
        // #endif
        return
      }
      store.commit('platform/clickGoToPlatform', true)

      this.onCloseSwitchPopup()

      // 使用定时器解决部分页面切换动画还未加载完
      setTimeout(() => {
        if (this.currentPlatform === item.type) return

        reportWxEvent(
          this.isPullDown ? 'changeplatform_click_pulldownchangeplatform' : 'changeplatform_click_change'
        )
        trackEvent(
          'ChangePlatform',
          'Click',
          this.isPullDown ? 'PullDownChangePlatform' : 'Change',
          JSON.stringify({
            location: this.location,
            platform: item.name
          }),
          ''
        )

        if (this.isInApp && path.startsWith('cxapp://')) {
          openRouteLink(path)
        } else {
          store.commit('platform/setCurrentPlatform', item.type)
          const isUseSwitchTab = switchTabUrls.includes(path)
          console.log('🚀 ~ goPlatformHome ~ isUseSwitchTab:', isUseSwitchTab)
          const routeJumpFunc = isUseSwitchTab ? uni.switchTab : uni.redirectTo
          routeJumpFunc({
            url: path,
            success() {
              store.commit('platform/clickGoToPlatform', false)
            }
          })
        }
      }, 200)
    },
    // 获取.platform-list的高度
    getPlatformListHeight() {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.platform-list')
        .boundingClientRect((data) => {
          if (data) {
            this.platformListHeight = data.height
          }
        })
        .exec()
    },
    onCloseTipOverlay() {
      this.showTipOverlay = false
      this.showSecondGuide = false
      this.$emit('onShowTip', false)
    }
  }
}
</script>

<style lang="scss" scoped>
.platform-container {
  ::v-deep .u-transition {
    z-index: 20009 !important;
  }

  .platform-group {
    display: flex;

    .platform {
      position: relative;
      width: 48rpx;
      height: 48rpx;
      margin-left: -18rpx;
      overflow: hidden;
      border-radius: 50%;

      &-img {
        width: 48rpx;
        height: 48rpx;
      }
    }

    .active {
      z-index: 100;
      width: 56rpx;
      height: 56rpx;
      margin-left: -18rpx;

      .platform-img {
        width: 56rpx;
        height: 56rpx;
      }
    }
  }

  .platform-list {
    clip-path: ellipse(100% 100% at 50% 0%);
  }
}
</style>
