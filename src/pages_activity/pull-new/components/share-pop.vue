<template>
  <u-popup :show="show" mode="center" bg-color="transparent" @close="close" @open="open">
    <div>
      <div class="p-40 bg-f rounded-32">
        <img src="@cdn?f5c30bd74866" class="w-560 h-615" alt="" />
        <div class="mt-32">
          <div class="flex align-items-center justify-content-space-between">
            <div>
              <div class="text-[#333] font-600 text-36">立即参加</div>
              <div class="text-24 text-[#999] mt-12">识别二维码进入小程序</div>
            </div>
            <u--image :show-loading="loading" :src="qrcodeSrc" width="136rpx" height="136rpx"></u--image>
          </div>
        </div>
      </div>
      <div class="mt-40 flex justify-content-space-between">
        <u-button text="保存海报" :custom-style="postomerStyle" @click="copyImg"></u-button>
        <div class="ml-20">
          <u-button text="直接分享" :custom-style="linkStyle" open-type="share"></u-button>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { laxinQrcode } from '@/services/module/activity.js'
import { generatePoster } from '@/services/module/instool/invite'
import dayjs from 'dayjs'
import { trackEvent } from '@/common/event'
export default {
  data() {
    return {
      show: false,
      qrcodeSrc: null,
      loading: false,
      postomerStyle: {
        backgroundColor: '#fff',
        color: '#333',
        fontWeight: 600,
        paddingTop: '30rpx',
        paddingBottom: '30rpx',
        width: '310rpx',
        height: '110rpx',
        borderRadius: '32rpx',
        fontSize: '36rpx'
      },
      linkStyle: {
        backgroundColor: '#00D079',
        color: '#fff',
        fontWeight: 600,
        paddingTop: '30rpx',
        paddingBottom: '30rpx',
        width: '310rpx',
        height: '110rpx',
        borderRadius: '32rpx',
        fontSize: '36rpx',
        border: 'none'
      }
    }
  },
  methods: {
    open() {
      this.qrcodeSrc = null
      this.show = true
      this.getQrcode()
    },
    async getQrcode() {
      this.loading = true
      try {
        const {
          data: {
            data: { url, scene },
            errMsg,
            errCode
          }
        } = await laxinQrcode()
        if (!errCode) {
          this.$emit('shareLinkScene', scene)
          this.qrcodeSrc = url
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = false
      }
    },
    close() {
      this.show = false
    },
    async copyImg() {
      trackEvent('Invite', 'Click', 'SavePoster')
      try {
        uni.showLoading({ title: '保存图片中' })
        let {
          data: { data, errCode, errMsg }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html?t=${dayjs().valueOf()}#/pullInFission?qrcode=${
            this.qrcodeSrc
          }`,
          viewport: {
            width: 640,
            height: 855,
            deviceScaleFactor: 2
          }
        })
        if (errCode != 0) {
          this.$nextTick(() => {
            showToast(errMsg)
          })
          return
        }
        this.savePoster(data.fullPath)
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    savePoster(fullPath) {
      uni.downloadFile({
        url: fullPath,
        success: (res) => {
          if (res.statusCode === 200) {
            let file = res.tempFilePath
            uni.saveImageToPhotosAlbum({
              filePath: file,
              success: function () {
                uni.showToast({
                  title: '保存成功',
                  icon: 'none'
                })
              },
              fail: function () {
                wx.showModal({
                  title: '提示',
                  content: '用户拒绝授权访问本地相册将导致图片无法保存！如需继续操作，请点击确定前往开启授权。',
                  success: function (res) {
                    if (res.confirm) {
                      //点击确定后前往授权设置页面
                      wx.openSetting()
                    }
                  }
                })
              }
            })
          }
        }
      })
    }
  }
}
</script>

<style></style>
