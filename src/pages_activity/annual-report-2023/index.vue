<template>
  <view>
    <web-view :src="webViewUrl" style="width: 100%" />
  </view>
</template>

<script>
import { getAppInlineH5Url } from '@/utils/tools'
import store from '@/store'
import mixin from './mixin'
export default {
  name: 'AnnualReport2023',
  mixins: [mixin],
  computed: {
    webViewUrl() {
      const url = `${getAppInlineH5Url()}/wx/annualReport2023?token=${
        store.state.user.token
      }&env=web#wechat_redirect`
      console.log(url)
      return url
    }
  },
  onLoad() {
    // const eventChannel = this.getOpenerEventChannel()
    // eventChannel.on('acceptDataFromOpenerPage', (data) => {
    //   this.url = data.url
    // })
  },
  methods: {}
}
</script>

<style lang="scss" scoped></style>
