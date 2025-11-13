<template>
  <view>
    <web-view v-if="showWebView" :src="webViewUrl" style="width: 100%" />
  </view>
</template>

<script>
import store from '@/store'
import { getAppInlineH5Url } from '@/utils/tools'
export default {
  name: 'QPWallet',
  data() {
    return {
      timestamp: new Date().getTime(),
      showWebView: true,
      isFirstLoad: true,
      type: '' // 添加type字段
    }
  },
  computed: {
    webViewUrl() {
      // 构建基础URL
      let url = `${getAppInlineH5Url()}/h5/cx/money?token=${store.state.user.token}&env=wxMini`

      // 添加walletType参数（如果有type）
      if (this.type) {
        url = `${url}&walletType=${this.type}`
      }

      // 添加微信重定向参数
      url = `${url}#wechat_redirect`

      // 添加随机参数到URL上但避免破坏原URL结构
      return this.timestamp ? `${url}&_t=${this.timestamp}` : url
    }
  },
  onLoad(option) {
    console.log(option, '1111111')
    // 获取传入的type参数并保存
    if (option && option.type) {
      this.type = option.type
    }
    // 首次加载，不需要特殊处理
    console.log('页面首次加载')
  },
  onShow() {
    // 只有非首次加载才刷新H5页面
    if (!this.isFirstLoad) {
      console.log('返回到页面，刷新H5')
      this.refreshWithoutLoop()
    } else {
      // 首次加载后设置标志位
      this.isFirstLoad = false
      console.log('首次显示，不刷新')
    }
  },
  methods: {
    // 这个方法会导致死循环，保留但不使用
    refreshWebView() {
      // 死循环方法，不再使用
      console.warn('这个方法会导致死循环')
    },

    // 新的安全刷新方法
    refreshWithoutLoop() {
      // 先隐藏WebView
      this.showWebView = false
      // 更新时间戳参数
      this.timestamp = new Date().getTime()
      console.log('更新时间戳：', this.timestamp)

      // 延迟后重新显示WebView，强制重新加载
      setTimeout(() => {
        this.showWebView = true
        console.log('WebView已重新显示')
      }, 300)
    }
  }
}
</script>
