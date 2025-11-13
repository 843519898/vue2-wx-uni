<template>
  <div
    class="activity-icon fixed"
    style="bottom: 150rpx"
    :style="{
      right: iconShow ? '0rpx' : '-90rpx'
    }"
  >
    <img src="@cdn?bc296e9945b1" style="width: 133rpx; height: 130rpx" @click="gotoActivity" />
  </div>
</template>

<script>
import { trackEvent } from '@/common/event'
import { rls } from '@/utils/storage'
import { LOTTERY_SCROLL_TOP } from '@/utils/const/lottery-activity'

export default {
  name: 'ActivityIcon',
  props: {
    iconShow: Boolean,
    // 是否是首页icon
    isIndex: {
      type: Boolean,
      default: true
    }
  },
  mounted() {},
  methods: {
    gotoActivity() {
      trackEvent('Home', 'Click', 'AnnualReportSuspendButton')
      if (this.isIndex) {
        rls(LOTTERY_SCROLL_TOP)
      }
      uni.navigateTo({
        url: '/pages_activity/lottery/index'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.activity-icon {
  right: 30rpx;
  bottom: 8%;
  transition: all 0.3s linear;
  //animation: ease 0.3s;
  //@keyframes heart {
  //  0% {
  //    right: -90rpx;
  //  }
  //  100% {F
  //    right: 30rpx;
  //  }
  //}
}
</style>
