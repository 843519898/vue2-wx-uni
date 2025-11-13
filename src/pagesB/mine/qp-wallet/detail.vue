<template>
  <view>
    <web-view :src="webViewUrl" style="width: 100%" />
  </view>
</template>

<script>
import store from '@/store'
import { getAppInlineH5Url } from '@/utils/tools'
export default {
  name: 'QPWalletDetail',
  computed: {
    webViewUrl() {
      const url = `${getAppInlineH5Url()}/wx/qp-wallet/list?token=${
        store.state.user.token
      }&env=web#wechat_redirect`
      console.log(url)

      return url
    }
  }
}
</script>
