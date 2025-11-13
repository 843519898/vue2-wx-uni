<template>
  <div>
    <u-popup :show="show" mode="center" :safe-area-inset-bottom="false" :round="round" @close="close">
      <u-image
        :src="require('@cdn?de1e39edaa0a')"
        :radius="round"
        width="80vw"
        height="calc(80vw*1.15)"
        mode="widthFix"
        alt=""
        @click="onClick"
      />
    </u-popup>
  </div>
</template>

<script>
import { queueManagement } from '@/utils/queue-management'
import dayjs from 'dayjs'
import { gls, sls } from '@/utils/storage'

const KEY = 'opened-material-popup'
export default {
  name: 'MaterialPopup',
  data() {
    return {
      show: false,
      round: 24
    }
  },
  mounted() {
    if (gls(KEY)) {
      return
    }
    const endDay = dayjs('2023-03-20')
    const shouldOpen = dayjs().isBefore(endDay, 'day')
    if (shouldOpen) {
      this.open()
    }
  },
  methods: {
    open() {
      queueManagement.pushQueue(['material-popup', this.realOpen, true])
    },
    onClick() {
      uni.reLaunch({
        url: '/pages/materialLibrary/index?currentTab=1',
        complete: this.$nextTick(() => {
          uni.showTabBar()
          this.close()
        })
      })
    },
    realOpen() {
      this.show = true
      sls(KEY, true)
    },
    close() {
      this.show = false
      queueManagement.shiftQueue('material-popup')
    }
  }
}
</script>

<style scoped></style>
