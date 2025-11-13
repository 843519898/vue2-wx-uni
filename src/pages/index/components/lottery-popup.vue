<template>
  <u-popup :show="show" mode="center" :round="16" :width="477" :safe-area-inset-bottom="false" @close="onClose">
    <div class="lottery-popup">
      <img src="@cdn?19bb25623eb3" @click.stop="onClick" />
    </div>
  </u-popup>
</template>

<script>
import { queueManagement } from '@/utils/queue-management'
import { gls, sls } from '@/utils/storage'
import dayjs from 'dayjs'

const KEY = 'opened-lottery-popup'
export default {
  name: 'LotteryPopup',
  data() {
    return {
      show: false
    }
  },
  mounted() {
    if (gls(KEY)) {
      return
    }
    const endDay = dayjs('2023-04-11')
    const shouldOpen = dayjs().isBefore(endDay, 'day')
    if (shouldOpen) {
      this.onOpen()
    }
  },
  methods: {
    onOpen() {
      queueManagement.pushQueue(['lottery-popup', this.realOpen, true])
    },
    onClick() {
      uni.showTabBar()
      uni.navigateTo({
        url: '/pages_activity/lottery/index',
        success: () => {
          this.$nextTick(() => {
            this.onClose()
          })
        }
      })
    },
    realOpen() {
      this.show = true
      sls(KEY, true)
    },
    onClose() {
      this.show = false
      queueManagement.shiftQueue('lottery-popup')
    }
  }
}
</script>

<style scoped lang="scss">
.lottery-popup {
  width: 636rpx;
  height: 800rpx;
  border-radius: 16px;

  & > img {
    width: 100%;
    height: 100%;
    border-radius: 16px;
  }
}
</style>
