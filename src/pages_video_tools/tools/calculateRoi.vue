<template>
  <view>
    <web-view :src="url" style="width: 100%"></web-view>
  </view>
</template>

<script>
import { getAppInlineH5Url } from '@/utils/tools'
import { trackEvent } from '@/common/event'
import { gls } from '@/utils/storage'

export default {
  data() {
    return {
      url: ''
    }
  },
  onShareAppMessage() {
    trackEvent('ROICalculator', 'Click', 'ShareFriends')
    return {
      title: '用这个ROI计算神器，投流不亏本！赶紧试一试~',
      imageUrl: require('@cdn?bc10eaaf8161'),
      path: `pages_video_tools/tools/calculateRoi?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  onLoad() {
    this.url = getAppInlineH5Url() + '/wx/calculateRoi?env=web'
  }
}
</script>

<style lang="scss" scoped></style>
