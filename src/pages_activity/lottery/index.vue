<template>
  <web-view v-if="url" :src="url" @message="onMessage" @load="bindload"></web-view>
</template>

<script>
import store from '@/store'
import { beforeTaskOn } from '@/mixins/lottery'
import { getAppInlineH5Url } from '@/utils/tools'
import { mapState } from 'vuex'
import { gls, rls, sls } from '@/utils/storage'
import { LOTTERY_SCROLL_TOP } from '@/utils/const/lottery-activity'

export default {
  name: 'Index',
  data() {
    return {
      url: ``,
      resolve: null,
      user_id: ''
    }
  },
  computed: {
    ...mapState('user', ['info', 'token'])
  },
  onShareAppMessage() {
    return {
      title: '[有人@你]点一下，快来免费抽iPhone14！',
      imageUrl: require('@cdn?1b72568b709c'),
      path: `pages_activity/lottery/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  onLoad(e) {
    this.user_id = +e.user_id ?? undefined
  },
  watch: {},
  onShow(options) {
    console.log('scrollTop', gls(LOTTERY_SCROLL_TOP))
    const scrollTop = gls(LOTTERY_SCROLL_TOP) || 0
    rls(LOTTERY_SCROLL_TOP)
    beforeTaskOn.value = new Promise((resolve) => {
      this.resolve = resolve
    })
    const hash = new Date().getTime()
    console.log('onShow')
    const canUseVideo = wx.canIUse('channel-video')
    let url = `${getAppInlineH5Url()}/wx/lottery?token=${
      store.state.user.token
    }&canUseVideo=${canUseVideo}&scrollTop=${scrollTop}#${hash}#wechat_redirect`
    if (this.token && this.user_id) {
      url = `${getAppInlineH5Url()}/wx/lottery?token=${
        store.state.user.token
      }&canUseVideo=${canUseVideo}&scrollTop=${scrollTop}&user_id=${this.user_id}#${hash}#wechat_redirect`
      this.user_id = ''
    }
    this.url = url
  },
  onHide() {
    this.url = ''
  },
  methods: {
    onMessage({ detail: { data } }) {
      console.log('onMessage', data)
      const taskStatus = data[0].taskStatus
      this.resolve(taskStatus)
      const scrollTop = data[0].scrollTop ?? 0
      if (scrollTop > 0) {
        sls(LOTTERY_SCROLL_TOP, scrollTop)
      }
    },
    bindload(e) {
      console.log('e', e)
    }
  }
}
</script>

<style scoped></style>
