<template>
  <u-popup
    :show="showPlatformSwitchGuidePopup"
    mode="top"
    :overlay-opacity="0.65"
    :overlay-style="{ backgroundColor: 'rgba(17, 17, 17, 0.65)' }"
    bg-color="transparent"
    close-on-click-overlay
    @close="onClose"
  >
    <div class="relative">
      <div
        class="bg-white rounded-30 flex items-center justify-center absolute left-6"
        :style="{ minWidth: platformGroupWidth + 'px', height: '88rpx', top: statusBar + 'px' }"
      >
        <platform-switch class="platform-switch-component" is-static-show />
      </div>
      <img
        src="@cdn?d6a70fbf8a2f"
        class="h-252 absolute left-80"
        style="width: 632rpx"
        :style="{ top: statusBar + 5 + platformGroupHeight / 2 + 'px' }"
        @click="onNextGuide"
      />
    </div>
  </u-popup>
</template>

<script>
import Vue from 'vue'
import { gls, sls } from '@/utils/storage'
import { mapGetters } from 'vuex'
import PlatformSwitch from '@/components/platform-switch'
export default {
  name: 'PlatformSwitchGuidePopup',
  components: {
    PlatformSwitch
  },
  data() {
    return {
      showPlatformSwitchGuidePopup: false,
      statusBar: Vue.prototype.statusBar,
      platformGroupWidth: 0,
      platformGroupHeight: 0
    }
  },
  computed: {
    ...mapGetters('user', ['info'])
  },
  methods: {
    getPlatformWidth() {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('.platform-switch-component')
        .boundingClientRect((data) => {
          if (data) {
            this.platformGroupWidth = data.width + 10
            this.platformGroupHeight = data.height
          }
        })
        .exec()
    },
    open() {
      this.showPlatformSwitchGuidePopup = true
      setTimeout(() => {
        this.getPlatformWidth()
      }, 100)
    },
    onNextGuide() {
      this.showPlatformSwitchGuidePopup = false
      this.$emit('nextGuide')
    },
    onClose() {
      this.onNextGuide()
      // this.showPlatformSwitchGuidePopup = false
      // const guideKey = `PLATFORM_SWITCH_GUIDE_OPENED`
      // const guideOpened = gls(guideKey)
      // if (!guideOpened) {
      //   sls(guideKey, true)
      // }
    }
  }
}
</script>

<style lang="scss" scoped></style>
