<template>
  <div>
    <u-navbar title="蝉选·账号估值" :auto-back="false" placeholder :title-style="{ fontWeight: 500 }">
      <div slot="left" class="flex align-items-center">
        <div class="w-45 h-45 flex-center" @click="leftClick">
          <img src="@cdn?9e9981c88f40" class="w-16 h-30" />
        </div>
        <u-line direction="column" :hairline="false" length="16" margin="0 10px"></u-line>
        <div class="w-45 h-45 flex-center" @click="rightClick">
          <img src="@cdn?2fb4c298d3d8" class="w-38 h-38" />
        </div>
      </div>
    </u-navbar>
  </div>
</template>
<script>
import { reportWxEvent, trackEvent } from '../../../common/event'

export default {
  name: 'CxNavbar',
  methods: {
    leftClick() {
      reportWxEvent('valuationresultpage_click_back')
      trackEvent('Valuationresultpage', 'Click', 'Back')
      uni.navigateBack({
        delta: 1
      })
    },
    rightClick() {
      reportWxEvent('valuationresultpage_click_backtohome')
      trackEvent('Valuationresultpage', 'Click', 'Backtohome')
      uni.reLaunch({
        url: '/pages/index/index'
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
