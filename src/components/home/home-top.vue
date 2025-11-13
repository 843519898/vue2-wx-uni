<template>
  <div
    id="content-home-wrap"
    class="fixed left-0 top-0 right-0 z-9999"
    :style="{
      background: `rgba(255,255,255,${searchOpacity})`
    }"
  >
    <div v-if="!isInMiniProgram" :style="{ height: statusBar }"></div>
    <div
      v-if="!isInMiniProgram"
      :style="{ height: menuLineHeight + 4 + 'px' }"
      class="flex items-center w-full relative"
    >
      <platform-switch
        ref="platformSwitchRef"
        :bg-color="topBgColor"
        :platform-pages="HOME_PAGE_URL"
        location="首页"
        :show-logo="showLogo"
        class="platform-switch"
        @onBeforeEnterSwitch="onOnBeforeEnterSwitch"
        @onBeforeLeaveSwitch="onOnBeforeLeaveSwitch"
        @closeSwitchPopup="$emit('closeSwitchPopup')"
      ></platform-switch>
      <div class="absolute top-0 left-0 w-full h-full flex justify-center items-center">
        <img v-if="scrollTop > searchBoxHeight" src="@cdn?4958e3ab48d4" class="w-108 h-42 flex-shrink-0" />
        <img v-else src="@cdn?083e5fa0388b" class="w-108 h-42 flex-shrink-0" />
      </div>
      <div :style="{ width: menuWidthMargin + 'px' }"></div>
      <div
        v-if="isInApp"
        class="absolute top-0 right-20 h-full flex justify-center items-center"
        @click="onAppShare"
      >
        <img :src="shareIcon" class="w-40 h-40 flex-shrink-0" />
      </div>
    </div>
    <div v-show="searchOpacity > 0" class="search-wrap flex items-center justify-between" :style="searchWrapStyle">
      <div
        class="custom-search-bar flex items-center flex-1"
        :style="{ backgroundColor: searchStyleBg }"
        @click="goToSearch"
      >
        <img :src="searchIconUrl" class="search-icon" alt="search" />
        <span class="placeholder-text">搜索商品标题/ID/链接</span>
      </div>
      <div v-if="showBatchEdit" class="ml-16 w-96">
        <div v-if="!isEditStatus" class="flex items-center" @click="$emit('change-edit-status', true)">
          <img class="w-28 h-28 mr-8" src="@cdn?e38ac209a370" alt="" />
          <div class="text-24 c-#4E5969">批量</div>
        </div>
        <div v-else @click="$emit('change-edit-status', false)">
          <div class="c-primary text-24">退出批量</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { mapGetters } from 'vuex'
import { SEARCH_PAGE_URL, HOME_PAGE_URL } from '@/store/modules/platform'
import PlatformSwitch from '@/components/platform-switch'
// #ifdef H5
import { setShareContentNeedPath, webShareClick } from '@/utils/js-bridge'
// #endif

export default {
  name: 'HomeTop',
  components: {
    PlatformSwitch
  },
  props: {
    topBgColor: {
      type: String,
      default: '#ffffff'
    },
    isEditStatus: {
      type: Boolean,
      default: false
    },
    showBatchEdit: {
      type: Boolean,
      default: false
    },
    showLogo: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      menuLineHeight: Vue.prototype.menuLineHeight || 30,
      menuHeight: Vue.prototype.menuHeight,
      menuWidthMargin: Vue.prototype.menuWidthMargin,
      statusBar: Vue.prototype.statusBar + 'px',
      customBar: Vue.prototype.customBar + 'px',
      searchStyleBg: 'rgba(242, 243, 245, 0)',
      cxIcon: require('@cdn?083e5fa0388b'),
      shareIcon: require('@cdn?12cc65443b05'),
      isShowLogo: true,
      searchBoxHeight: 0,
      searchOpacity: 0,
      showStickSearch: false,
      searchWrapHeightCalculated: false,
      HOME_PAGE_URL,
      isInMiniProgram: Vue.prototype.isInMiniProgram,
      scrollTop: 0,
      isInApp: Vue.prototype.isInApp
    }
  },
  computed: {
    ...mapGetters('platform', ['currentPlatform']),
    searchIconUrl() {
      return 'https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec'
    },
    searchWrapStyle() {
      return {
        opacity: this.searchOpacity,
        visibility: this.searchOpacity > 0 ? 'visible' : 'hidden'
      }
    }
  },
  mounted() {
    this.getSearchBoxPosition()
    //#ifdef H5
    this.setSwiperHeight()
    //#endif
  },
  methods: {
    // 触发切换平台
    onSwitchPlatform(isPullDown = false) {
      this.$refs.platformSwitchRef.onSelectPlatform(false, isPullDown)
    },
    awaitKuaishou(resolve) {
      this.$refs.platformSwitchRef.awaitKuaishou(resolve)
    },
    getSearchBoxPosition() {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.platform-switch')
        .boundingClientRect((res) => {
          if (res) {
            this.searchBoxHeight = res.height
          }
        })
        .exec()
    },
    onScroll(top) {
      const scrollTopValue = top.scrollTop
      const threshold = 10
      const startFade = this.isInMiniProgram ? 50 : (this.searchBoxHeight || 50) - threshold

      let newOpacity
      if (scrollTopValue <= startFade) {
        newOpacity = 0
      } else {
        newOpacity = Math.min((scrollTopValue - startFade) / threshold, 1)
      }

      if (this.searchOpacity !== newOpacity) {
        this.searchOpacity = newOpacity
        this.searchStyleBg = `rgba(242, 243, 245, ${newOpacity})`
      }

      // showStickSearch 的更新逻辑保持不变，它用于控制一次性的DOM查询
      const newShowStickSearch = newOpacity > 0
      if (this.showStickSearch !== newShowStickSearch) {
        this.showStickSearch = newShowStickSearch
      }

      if (this.showStickSearch && !this.searchWrapHeightCalculated) {
        this.$nextTick(() => {
          if (this.showStickSearch && !this.searchWrapHeightCalculated) {
            const query = uni.createSelectorQuery().in(this)
            query
              .select('.search-wrap')
              .boundingClientRect((res) => {
                if (res && res.height > 0) {
                  this.$emit('sticky-top', res.bottom - 1)
                  this.searchWrapHeightCalculated = true
                }
              })
              .exec()
          }
        })
      }

      this.searchStyleBg = `rgba(242, 243, 245, ${newOpacity})`

      if (top.scrollTop > this.searchBoxHeight) {
        this.cxIcon = require('@cdn?4958e3ab48d4')
        this.shareIcon = require('@cdn?5bc490821ca2')
      } else {
        this.cxIcon = require('@cdn?083e5fa0388b')
        this.shareIcon = require('@cdn?12cc65443b05')
      }
      this.scrollTop = scrollTopValue
    },
    // 获取高度
    setSwiperHeight() {
      let element = '#content-home-wrap'
      let query = uni.createSelectorQuery().in(this)
      query.select(element).boundingClientRect()
      query.exec((res) => {
        if (res && res[0]) {
          this.$emit('sticky-top', res[0].height)
        }
      })
    },
    onOnBeforeEnterSwitch() {
      this.$emit('onBeforeEnterSwitch')
      this.isTransformSearch = true
    },
    onOnBeforeLeaveSwitch() {
      this.$emit('onBeforeLeaveSwitch')
      this.isTransformSearch = false
    },
    goToSearch() {
      uni.navigateTo({
        url: SEARCH_PAGE_URL[this.currentPlatform]
      })
    },
    onOpenPlatformSwitchPopup() {
      this.$nextTick(() => {
        this.$refs.platformSwitchRef?.onSelectPlatform(true)
      })
    },
    onAppShare() {
      // #ifdef H5
      const path = window.location.href
      setShareContentNeedPath(
        `/pages/goods/commont-more?url=${encodeURIComponent(path)}`,
        this.shareData.title,
        '',
        this.shareData.imageUrl,
        ''
      )
      setTimeout(() => {
        webShareClick()
      }, 300)
      // #endif
    }
  }
}
</script>

<style lang="scss" scoped>
.search-wrap {
  position: absolute;
  right: 0;
  left: 0;
  width: 100%;
  padding: 8rpx 20rpx;
  background-color: #fff;
  box-sizing: border-box;
  transition: opacity 0.2s ease-out;
}

.custom-search-bar {
  height: 64rpx;
  padding: 0 20rpx;
  font-size: 24rpx;
  color: #86909c;
  border-radius: 28rpx;
  transition: background-color 0.2s ease-out;
}

.search-icon {
  width: 28rpx;
  height: 28rpx;
  margin-right: 16rpx;
}
</style>
