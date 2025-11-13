<template>
  <view>
    <web-view :src="url" style="width: 100%" />
  </view>
</template>

<script>
import { getAppInlineH5Url } from '@/utils/tools'
import store from '@/store'
import { gls } from '@/utils/storage'

export default {
  name: 'AnnualReport',
  computed: {
    url() {
      return `${getAppInlineH5Url()}/wx/annualReport?token=${store.state.user.token}#wechat_redirect`
    }
  },
  onLoad() {
    // const eventChannel = this.getOpenerEventChannel()
    // eventChannel.on('acceptDataFromOpenerPage', (data) => {
    //   this.url = data.url
    // })
  },
  onShareAppMessage() {
    return {
      title: '@你有一份年终带货报告待领取',
      imageUrl: require('@cdn?368f93b1a7d4'),
      path: `pages_activity/annual-report/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  }
}
</script>

<style lang="scss" scoped></style>
