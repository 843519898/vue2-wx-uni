<template>
  <view class="share-options">
    <view class="share-grid">
      <view class="share-item" @click="handleSaveToAlbum">
        <view class="icon-wrapper">
          <img src="@cdn?6cee428e7e41" class="icon" />
        </view>
        <text class="label">保存到相册</text>
      </view>

      <!-- <view class="share-item" @click="handleCopyLink">
        <view class="icon-wrapper">
          <img src="@cdn?d07832b64a63" class="icon" />
        </view>
        <text class="label">复制链接</text>
      </view> -->

      <button id="shareBtn" class="share-item" @click="handleShareToWechat">
        <view class="icon-wrapper">
          <img src="@cdn?b8b124a977c6" class="icon" />
        </view>
        <text class="label">微信好友</text>
      </button>

      <button class="share-item" @click="handleShareToMoments">
        <view class="icon-wrapper">
          <img src="@cdn?fd826a3c021b" class="icon" />
        </view>
        <text class="label">朋友圈</text>
      </button>
    </view>
  </view>
</template>

<script>
import { generateCxMiniScheme } from '@/services/module/config'
import getEnv from '../../../../get-env'
const ENV = getEnv()
import { throttle } from '@/utils/tools'
import { trackEvent } from '@/common/event'
export default {
  name: 'ShareOptions',
  props: {
    imageUrl: {
      type: String,
      default: 'https://cdn-static.chanmama.com/sub-module/static-file/9/6/70930c3c7c'
    },
    jumpPath: {
      type: String,
      default: ''
    },
    query: {
      type: String,
      default: ''
    }
  },
  methods: {
    // 保存到相册
    handleSaveToAlbum: throttle(async function () {
      trackEvent('BurstBulletinPopUp', 'Click', 'burstbulletinpopup_click_savealbum')
      try {
        const [error, { tempFilePath }] = await uni.downloadFile({
          url: this.imageUrl
        })
        if (error) throw error

        await uni.saveImageToPhotosAlbum({
          filePath: tempFilePath
        })

        uni.showToast({
          title: '保存成功',
          icon: 'success'
        })
      } catch (error) {
        uni.showToast({
          title: '保存失败',
          icon: 'none'
        })
      }
    }, 2000),

    // 复制链接
    handleCopyLink: throttle(async function () {
      trackEvent('BurstBulletinPopUp', 'Click', 'copylink')
      const {
        data: { data, errCode, errMsg }
      } = await generateCxMiniScheme(
        {
          jump_wxa: {
            path: this.jumpPath,
            query: this.query,
            env_version: ENV === 'prod' ? 'release' : 'trail'
          },
          is_expire: true,
          expire_type: 1,
          expire_interval: 30,
          mini_type: ''
        },
        { commonCheck: false }
      )

      if (errCode !== 0) {
        return uni.$u.toast(errMsg)
      } else {
        try {
          uni.openEmbeddedMiniProgram({
            appId: 'wxbf43b4637ccc5574',
            path: 'pages/copy/index?link=' + encodeURIComponent(data),
            envVersion: require('@/../get-version-env')(),
            complete: () => {
              uni.hideLoading()
            },
            success: (res) => {
              // 打开小程序成功的回调函数
              console.log('打开小程序成功', res)
            },
            fail: (res) => {
              // 打开小程序失败的回调函数
              console.error('打开小程序失败', res)
            }
          })
        } catch (e) {
          console.log(e)
        }
      }
    }, 2000),

    // 分享微信好友
    handleShareToWechat: throttle(function () {
      trackEvent('BurstBulletinPopUp', 'Click', 'sharefriend')
      wx.downloadFile({
        url: this.imageUrl,
        success: (res) => {
          console.log(res)
          wx.showShareImageMenu({
            path: res.tempFilePath
          })
        },
        fail: () => {
          uni.showToast({
            title: '保存失败',
            icon: 'none'
          })
        }
      })
    }, 2000),

    // 分享到朋友圈
    handleShareToMoments: throttle(async function () {
      trackEvent('BurstBulletinPopUp', 'Click', 'sharewechatmoments')
      try {
        const [error, { tempFilePath }] = await uni.downloadFile({
          url: this.imageUrl
        })
        if (error) throw error

        await uni.saveImageToPhotosAlbum({
          filePath: tempFilePath
        })

        uni.showToast({
          title: '战报已保存至相册，快去朋友圈分享吧！',
          icon: 'none',
          duration: 5000
        })
      } catch (error) {
        uni.showToast({
          title: '保存失败',
          icon: 'none'
        })
      }
    }, 2000)
  }
}
</script>

<style lang="scss" scoped>
.share-options {
  z-index: 999;
  padding: 20rpx;

  .share-grid {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 30rpx 0;
  }

  .share-item {
    display: flex;
    flex-direction: column;
    align-items: center;

    .icon-wrapper {
      display: flex;
      width: 96rpx;
      height: 96rpx;
      margin-bottom: 10rpx;
      background: #f5f5f5;
      border-radius: 50%;
      justify-content: center;
      align-items: center;

      .icon {
        width: 96rpx;
        height: 96rpx;
      }
    }

    .label {
      font-size: 24rpx;
      color: #333;
    }
  }

  button {
    padding: 0;
    margin: 0;
    line-height: normal;
    background: none;
    border: none;
    border-radius: 0;
    outline: none;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;

    &::after {
      border: none;
    }
  }
}
</style>
