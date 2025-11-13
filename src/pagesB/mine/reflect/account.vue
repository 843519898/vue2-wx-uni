<template>
  <view>
    <web-view :src="webViewUrl" style="width: 100%" @message="handlePostMessage" />
  </view>
</template>

<script>
import store from '@/store'
import { getAppInlineH5Url } from '@/utils/tools'
export default {
  name: 'QPWallet',
  data() {
    return {
      uuid: '',
      walletType: ''
    }
  },
  computed: {
    webViewUrl() {
      let url = `${getAppInlineH5Url()}/h5/cx/account?token=${store.state.user.token}&env=wxMini`
      if (this.uuid) {
        url += `&uuid=${this.uuid}`
      }
      if (this.walletType) {
        url += `&walletType=${this.walletType}`
      }
      url += '#wechat_redirect'
      return url
    }
  },
  onLoad(option) {
    if (option && option.uuid) {
      this.uuid = option.uuid
    }
    if (option && option.walletType) {
      this.walletType = option.walletType
    }
  },
  methods: {
    handlePostMessage(e) {
      const { data } = e.detail
      if (data.type === 'saveImageLocal' && data.url) {
        this.saveBase64ImageToLocal(data.url)
      }
    },
    saveBase64ImageToLocal(base64Url) {
      // 处理可能的 base64 前缀
      const base64Data = base64Url.includes('base64,') ? base64Url.split('base64,')[1] : base64Url

      // 将 base64 转换为临时文件路径
      const filePath = `${
        uni.getStorageSync('_USER_DATA_PATH') || (uni.env && uni.env.USER_DATA_PATH)
      }/${new Date().getTime()}.png`
      const buffer = uni.base64ToArrayBuffer(base64Data)

      uni.getFileSystemManager().writeFile({
        filePath,
        data: buffer,
        encoding: 'binary',
        success: () => {
          // 保存图片到相册
          uni.saveImageToPhotosAlbum({
            filePath,
            success: () => {
              uni.showToast({
                title: '图片已保存到相册',
                icon: 'success'
              })
            },
            fail: (err) => {
              console.error('保存图片到相册失败', err)
              uni.showToast({
                title: '保存失败',
                icon: 'none'
              })
            }
          })
        },
        fail: (err) => {
          console.error('写入文件失败', err)
          uni.showToast({
            title: '保存失败',
            icon: 'none'
          })
        }
      })
    }
  }
}
</script>
