<template>
  <view>
    <web-view :src="webViewUrl" style="width: 100%" />
  </view>
</template>

<script>
import store from '@/store'
import { getAppInlineH5Url } from '@/utils/tools'
export default {
  name: 'QPWallet',
  computed: {
    webViewUrl() {
      const url = `${getAppInlineH5Url()}/h5/qp/money?token=${store.state.user.token}&env=wxMini#wechat_redirect`
      return url
    }
  }
}
</script>
