<template>
  <div class="page">
    <div class="top-invite-flow pt-24 pl-24 pr-24">
      <img src="@cdn?dbbecfd07f92" class="w-full h-260" alt="" />
    </div>
    <div class="pl-24 pr-24">
      <div class="mt-48">
        <img src="@cdn?961f9e98cd5f" class="w-160 h-42" alt="" />
        <div
          class="mt-32 rounded-24"
          style="
            background: linear-gradient(180deg, #fff 0%, #fff8b5 100%);
            box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%);
          "
        >
          <div class="p-32">
            <u-swiper
              :list="list"
              key-name="url"
              :autoplay="false"
              height="350"
              radius="12"
              @change="swiperChange"
            ></u-swiper>
            <div class="mt-16 flex justify-content-center">
              <div
                v-for="index in list.length"
                :key="index"
                class="circle-icon"
                :class="{ check: currentSwiperIndex === index }"
              ></div>
            </div>
            <div class="mt-32 flex align-items-center justify-content-space-between">
              <div>
                <div class="text-[#44442E] text-36 font-600">立即参加</div>
                <div class="text-[#B2AD71] text-24 font-400 mt-12">识别二维码进入小程序</div>
              </div>
              <div
                class="w-136 h-136 overflow-hidden rounded-16 bg-f flex justify-content-center align-items-center"
                style="box-shadow: 0 8rpx 48rpx -18rpx rgb(146 105 1 / 20%)"
              >
                <u--image :show-loading="loading" :src="qrcodeSrc" width="104rpx" height="104rpx"></u--image>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-48">
        <div class="flex justify-content-space-between align-items-center">
          <img src="@cdn?8e288f813e21" class="w-120 h-42" alt="" />
          <div
            class="w-88 h-42 leading-42 text-align-center rounded-38 text-24 text-[#ff5628] font-500 bg-f"
            @click="copyText"
          >
            复制
          </div>
        </div>
        <div class="mt-32 pt-24 pb-24 pl-32 pr-32 rounded-24 bg-f">
          <div class="text-28 text-[#333] min-h-80">{{ showTitle }}</div>
        </div>
        <div class="mt-24 flex justify-content-center">
          <div class="flex align-items-center" @click="changeInviteLanguage">
            <img src="@cdn?45b35166b791" class="w-40 h-40" alt="" />
            <div class="text-28 text-[#fff] font-500 ml-8">换一个</div>
          </div>
        </div>
      </div>
    </div>
    <div class="u-safe-area-inset-bottom"></div>
    <div class="h-140"></div>
    <BottomFixed bg-color="linear-gradient(270deg, #FFF 0%, #FFFDE8 100%)">
      <div class="pt-18 pb-18 pl-24 pr-24">
        <div class="flex justify-content-center align-items-center">
          <!-- <div class="flex align-items-center">
            <img src="@cdn?015dd8207e4b" class="w-40 h-40" alt="" />
            <div class="text-[#333] text-26 font-500 ml-8">分享朋友圈</div>
          </div> -->
          <div class="flex align-items-center">
            <div
              class="left-btn w-200 h-83 text-30 font-600 text-[#ff5628] leading-83 text-center relative"
              @click="copyImg"
            >
              <div class="relative">保存</div>
            </div>
            <u-button open-type="share" text="直接分享" :custom-style="linkStyle">
              <!-- <div class="right-btn w-200 h-83 text-30 font-600 text-[#fff] leading-83 text-center">直接分享</div> -->
            </u-button>
          </div>
        </div>
      </div>
    </BottomFixed>
  </div>
</template>

<script>
import BottomFixed from '@/components/common/bottom-fixed'
import { laxinQrcode } from '@/services/module/activity.js'
import { trackEvent } from '@/common/event'
import { generatePoster } from '@/services/module/instool/invite'
import { copyToClipboard } from '@/utils/tools.js'
import dayjs from 'dayjs'

export default {
  components: { BottomFixed },
  data() {
    return {
      list: [
        { url: require('@cdn?352f5728ee27'), shareImg: require('@cdn?c3d9d3afa9d0') },
        { url: require('@cdn?9579e2fccd67'), shareImg: require('@cdn?c3d9d3afa9d0') }
      ],
      currentSwiperIndex: 0,
      currentInviteLanguageIndex: 0,
      inviteLanguageList: [
        '朋友，快来薅羊毛，蝉选这边有个活动，佣金能多赚1%',
        '33w达人都在用的高佣带货平台，用蝉选带货能多拿2-5个点',
        '朋友，蝉选搞活动发补贴，我已经拿了好几百了'
      ],
      scene: null,
      qrcodeSrc: null,
      loading: false,
      linkStyle: {
        background: '#ff5628',
        borderRadius: '0 50rpx 50rpx 0',
        width: '200rpx',
        height: '83rpx',
        fontWeight: 600,
        color: '#fff',
        lineHeight: '83rpx',
        textAlign: 'center',
        fontSize: '30rpx'
      }
    }
  },
  computed: {
    showTitle() {
      return this.inviteLanguageList[this.currentInviteLanguageIndex]
    },
    sharePosterBgImg() {
      return this.list[this.currentSwiperIndex]?.url
    },
    shareImg() {
      return this.list[this.currentSwiperIndex]?.shareImg
    }
  },
  onLoad() {
    this.getQrcode()
  },
  methods: {
    copyText() {
      copyToClipboard(this.showTitle)
    },
    swiperChange(obj) {
      this.currentSwiperIndex = obj.current
    },
    changeInviteLanguage() {
      if (this.currentInviteLanguageIndex < this.inviteLanguageList.length - 1) {
        this.currentInviteLanguageIndex++
      } else {
        this.currentInviteLanguageIndex = 0
      }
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
          this.scene = scene
          this.qrcodeSrc = url
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = false
      }
    },
    async copyImg() {
      trackEvent('Invite', 'Click', 'SavePoster')
      try {
        uni.showLoading({ title: '保存图片中' })
        let {
          data: { data, errCode, errMsg }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html?t=${dayjs().valueOf()}#/pullInFission?shareBg=${
            this.sharePosterBgImg
          }&qrcode=${this.qrcodeSrc}`,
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
  },
  onShareAppMessage() {
    trackEvent('Invite', 'Click', 'DirectSharing')
    const sharePath = `pages_activity/pull-new/index?scene=${this.scene}`
    console.log({ sharePath })
    return {
      title: '抢大额现金红包！！',
      imageUrl: require('@cdn?f85c0189b655'),
      path: sharePath
    }
  },
  onShareTimeline() {
    const sharePath = `pages_activity/pull-new/index?scene=${this.scene}`
    console.log({ sharePath })
    return {
      title: '抢大额现金红包！！',
      imageUrl: require('@cdn?f85c0189b655'),
      path: sharePath
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  &::before {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    background: #ff6d39;
    content: '';
  }

  .top-invite-flow {
    background: linear-gradient(180deg, #f42b5b 0%, #ff6d39 100%);
  }

  .circle-icon {
    width: 8rpx;
    height: 8rpx;
    background: #ffdccf;
    border-radius: 50%;
    transition: all 0.3s;

    &:not(:first-child) {
      margin-left: 4rpx;
    }

    &.check {
      width: 22rpx;
      background: #ff5628;
      border-radius: 4rpx;
    }
  }

  .left-btn {
    position: relative;
    overflow: hidden;
    border-radius: 50rpx 0 0 50rpx;

    &::before {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, #ff8755 0.98%, #ffb264 100%);
      content: ' ';
      opacity: 0.245;
    }
  }

  .right-btn {
    background: #ff5628;
    border-radius: 0 50rpx 50rpx 0;
  }
}
</style>
