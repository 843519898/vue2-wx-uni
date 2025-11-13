<template>
  <div class="relative">
    <u-popup
      :show="show"
      mode="center"
      :close-on-click-overlay="false"
      :safe-area-inset-bottom="false"
      @touchmove.stop.prevent
    >
      <!--      <div v-if="isNewUser">-->
      <!--        <div class="guide">-->
      <!--          <img src="@cdn?083d810a6827" style="width: 550rpx; height: 104rpx" class="guide-img" />-->
      <!--        </div>-->
      <!--        <img src="@cdn?b7f0e8c2e1a3" style="width: 200rpx; height: 90rpx" class="guide-button" @click="close" />-->
      <!--      </div>-->
      <div class="ding-box">
        <img src="@cdn?0886edfc1008" style="width: 622rpx; height: 566rpx" />
        <img src="@cdn?a54453b0f76b" class="close-icon" @click.stop="close" />
        <img src="@cdn?fabc0797f9b1" class="experience-icon" @click.stop="onClick" />
      </div>
    </u-popup>
  </div>
</template>

<script>
import { queueManagement } from '@/utils/queue-management'
import { gls, sls } from '@/utils/storage'
import { mapGetters } from 'vuex'
import { reportWxEvent } from '@/common/event'

let KEY = 'opened-direction-popup'
let KEY2 = 'isFirstBootStatus'
export default {
  name: 'HomeGuidePopup',
  data() {
    return {
      show: false,
      isNewUser: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  mounted() {
    KEY = 'opened-direction-popup-' + this.info?.id
    KEY2 = 'isFirstBootStatus' + this.info?.id
    if (gls(KEY)) {
      return
    }

    if (this.token) {
      const isNewUser = gls(KEY2) === 0
      if (!isNewUser) {
        return
      }
      this.open()
    }
  },
  methods: {
    open() {
      queueManagement.pushQueue(['direction-popup', this.realOpen, true])
    },
    realOpen() {
      this.isNewUser = gls(KEY2) === 0
      this.show = true
      sls(KEY, true)
      sls(KEY2, 1)
    },
    close() {
      this.$emit('ok')
      this.show = false
      queueManagement.shiftQueue()
    },
    onClick() {
      uni.showTabBar()
      uni.navigateTo({
        url: '/pagesB/ding/index',
        complete: () => {
          this.$nextTick(() => {
            this.close()
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.guide {
  position: fixed;
  top: 800rpx;
  left: 0;
  width: 100%;
  height: 240rpx;
  box-shadow: rgb(33 33 33 / 80%) 0 0 0 0, rgb(33 33 33 / 50%) 0 0 0 5000px;
}

.guide-img {
  position: absolute;
  top: -104rpx;
  right: 64rpx;
}

.guide-button {
  position: fixed;
  bottom: 80rpx;
  left: 50%;
  transform: translateX(-50%);
}

.ding-box {
  position: fixed;
  top: 400rpx;
  right: 64rpx;
  left: 64rpx;
  width: 622rpx;
  height: 566rpx;

  .close-icon {
    position: absolute;
    top: 24rpx;
    right: 24rpx;
    z-index: 10;
    width: 30rpx;
    height: 30rpx;
  }

  .experience-icon {
    position: absolute;
    right: 164rpx;
    bottom: 48rpx;
    left: 164rpx;
    z-index: 10;
    width: 294rpx;
    height: 100rpx;
  }
}
</style>
