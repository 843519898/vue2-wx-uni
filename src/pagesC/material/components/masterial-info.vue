<template>
  <div class="bg-f p24" style="border-radius: 0 0 24rpx 24rpx">
    <div class="flex">
      <div class="relative" style="width: 240rpx; height: 320rpx" @click="onCopy">
        <cmm-image
          :src="videoInfo.aweme_cover | cdnImgResize(200)"
          width="240rpx"
          height="320rpx"
          border-radius="16rpx"
        ></cmm-image>
        <div class="time-fix flex align-items-center justify-content-space-between pl20 pr20">
          <img src="@cdn?20acc86ae4de" style="width: 24rpx; height: 28rpx" />
          <div class="cfff fs24">{{ sec2Time(videoInfo.duration) }}</div>
        </div>
      </div>
      <div class="flex-1 ml16 flex flex-direction-column justify-content-space-between">
        <div>
          <div class="ellipsis-2 font-weight-600 fs32 c333">
            {{ hasPath(['aweme_title'], videoInfo) ? videoInfo.aweme_title : '--' }}
          </div>
          <div
            v-if="videoInfo.music_title"
            class="music flex justify-content-space-between align-items-center p14 mt16"
          >
            <div class="flex align-items-center">
              <img src="@cdn?b01da4088b32" class="move-item" style="width: 32rpx; height: 32rpx" />
              <span class="fs22 c333 ml8 ellipsis-1" style="max-width: 250rpx; min-width: 250rpx">{{
                hasPath(['music_title'], videoInfo) ? videoInfo.music_title : '--'
              }}</span>
            </div>
            <div class="fs22 cff5628" @click="copyText(videoInfo.music_title)">复制音乐</div>
          </div>
          <div class="flex justify-content-space-between mt16">
            <div class="fs26 c666 flex-1 flex items-center" @click.stop="onOpenTalent(item)">
              <div class="ellipsis-1 mr-4 in-block">
                {{ hasPath(['nickname'], videoInfo) ? videoInfo.nickname : '--' }}
              </div>
              <u-icon name="arrow-right"></u-icon>
            </div>
            <div class="fs26 c666">
              粉丝 {{ hasPath(['follower_count'], videoInfo) ? getNumberShow(videoInfo.follower_count) : '--' }}
            </div>
          </div>
        </div>
        <div v-if="isRelease" class="flex mt32">
          <div
            class="copy-title flex align-items-center justify-content-center fs28 font-weight-600 c333"
            @click="copyText(videoInfo.aweme_title)"
          >
            复制标题
          </div>
          <div
            class="copy-link fs28 cfff font-weight-600 flex align-items-center justify-content-center ml26"
            @click="onCopy"
          >
            复制视频链接
          </div>
        </div>
      </div>
    </div>
    <img src="@cdn?d5e561cb62cd" class="mt-15 w-full" style="height: 120rpx" @click="goKjWechat" />
    <div class="mt-15">
      <div class="flex justify-content-space-between">
        <span class="font-weight-600 fs28 c333">视频 ({{ videoInfo.duration }}s)</span>
      </div>
      <div class="mt-12 fs24 c999">对标优秀作品，采集优质素材</div>
      <div
        style="background: #f9f9f9"
        class="br16 mt32 w-702 h-354 flex flex-direction-column align-items-center justify-content-center relative"
      >
        <template v-if="watermarkFlag">
          <cmm-image :src="videoInfo.aweme_cover | cdnImgResize(20)" width="240rpx" height="354rpx"></cmm-image>
          <div
            class="absolute w-full h-full bg-#00000080 z-2 br16 flex flex-direction-column align-items-center justify-content-center"
            style="backdrop-filter: blur(10px)"
          >
            <div class="text-32 text-#fff font-600 flex">已去水印，蝉选用户专享</div>
            <div
              class="mt-28 w-220 h-60 box-border rounded-50 border-2 border-solid border-#d9d9d9 flex-center text-#fff text-24 font-500"
              @click="onWatermarkDetail"
            >
              查看详情
            </div>
          </div>
        </template>
        <template v-else>
          <div class="text-32 text-#333 font-600 flex">
            蝉选用户专享
            <div class="text-#ff6035 ml-8">限时免费</div>
          </div>
          <div
            class="mt-28 w-220 h-60 box-border rounded-50 border-2 border-solid border-#d9d9d9 flex-center text-#333 text-24 font-500"
            @click="onGotoWaterMark"
          >
            视频去水印
          </div>
        </template>
      </div>
    </div>
    <div class="mt48">
      <div class="flex justify-content-space-between">
        <span class="font-weight-600 fs28 c333">台词 ({{ dataWord.length }}字)</span>
        <div
          v-if="dataWord"
          class="copy-lines font-weight-500 flex align-items-center justify-content-center cff5628 fs24"
          @click="copyText(dataWord)"
        >
          复制
        </div>
      </div>
      <div class="mt12 fs24 c999">优秀的文案吸引用户停留，获得官方推荐</div>
      <template v-if="!loading">
        <div
          v-if="!wordInfo.exist"
          style="background: #f9f9f9"
          class="br16 mt32 p80 flex flex-direction-column align-items-center justify-content-center"
        >
          <div class="text-32 text-#333 font-600 flex">
            蝉选用户专享
            <div class="text-#ff6035 ml-8">限时免费</div>
          </div>
          <div
            style="width: 220rpx; height: 60rpx; border: 2rpx solid #d9d9d9"
            class="br50 font-weight-500 c333 fs24 flex mt-28 align-items-center justify-content-center"
            @click="onGotoTextTools"
          >
            提取台词
          </div>
        </div>
        <div
          v-else-if="!wordInfo.text && wordInfo.exist"
          style="background: #f9f9f9"
          class="br16 mt32 p24 flex align-items-center justify-content-center"
        >
          <img src="@cdn?cb6de7aabffa" style="width: 200rpx; height: 200rpx" />
          <div class="flex flex-direction-column justify-content-center ml30">
            <span class="c333 font-weight-600 fs28">这是一个没有台词的视频</span>
            <div
              style="width: 220rpx; height: 60rpx; border: 2rpx solid #d9d9d9"
              class="br50 font-weight-500 c333 fs24 flex mt32 align-items-center justify-content-center"
              @click="onCopy"
            >
              复制链接去看看
            </div>
          </div>
        </div>
        <div v-else style="background: #f9f9f9" class="br16 mt32 p24">
          <div :class="['fs26', 'ellipsis-2']" style="color: #ff885c">{{ wordInfo.text }}</div>
          <u-divider v-if="wordInfo.text" bg-color="#F9F9F9" color="#888888" :half-width="200" :margin-top="24"
            >以上是前5s开场文案</u-divider
          >
          <div class="text-28 text-#666 font-600 flex items-center justify-center">已提取台词，蝉选用户专享</div>
          <div class="flex justify-content-center mt32">
            <div
              class="button-more font-weight-600 fs24 c333 flex align-items-center justify-content-center"
              @click="onGoTextToolsDetail"
            >
              查看详情
            </div>
          </div>
          <!--          <text v-if="!wordStyle" class="fs26 mt24" style="color: #888">{{ allWord }}</text>-->
          <!--          <div v-if="allWord" class="flex justify-content-center mt32">-->
          <!--            <div-->
          <!--              class="button-more font-weight-600 fs24 c333 flex align-items-center justify-content-center"-->
          <!--              @click="onClickMore"-->
          <!--            >-->
          <!--              {{ wordStyle ? '查看更多' : '收起' }}-->
          <!--            </div>-->
          <!--          </div>-->
        </div>
      </template>
    </div>
    <copy-link-popup ref="copyLinkPopupRef"></copy-link-popup>
  </div>
</template>

<script>
import { hasPath, join, pluck } from 'ramda'
import { copyToClipboard, getNumberShow, sec2Time } from '@/utils/tools'
import timeout from '@/utils/timeout'
import {
  getNoWatermarkLimit,
  getVideoOcrtext,
  getVideoShortTextAndType,
  getVideoText,
  getVideoTextDetail,
  unlockVideoText
} from '../../../services/module/video'
import { checkOneAwemeNoWatermark } from '@/services/module/material'
import { myCache } from '@/utils/storage'
import { reportWxEvent, trackEvent } from '@/common/event'
import { mapGetters } from 'vuex'
import { lastNDay } from '@/utils/date'
import CopyLinkPopup from '@/components/dy-link/copy-link-popup.vue'
import { isRelease } from '@/utils/env'
import { cmmRoutes } from '@/routes'

export default {
  name: 'MasterialInfo',
  components: { CopyLinkPopup },
  props: {
    videoInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isRelease,
      word: '',
      allWord: '',
      dataWord: '',
      lock: '',
      count: 0,
      wordStyle: true,
      loading: true,
      showTimeLock: false,
      watermarkFlag: false,
      limitVideo: true,
      wordInfo: {}
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  watch: {
    videoInfo(newVal, oldVal) {
      this.getWord(newVal)
      this.checkWatermark(newVal)
    }
  },
  beforeDestroy() {
    this.showTimeLock = false
  },
  methods: {
    hasPath,
    copyToClipboard,
    getNumberShow,
    sec2Time,
    onGotoWaterMark() {
      console.log(
        'path',
        `/pages/index/index?word=${encodeURIComponent(JSON.stringify(this.videoInfo?.short_link))}`
      )
      // uni.navigateToMiniProgram({
      //   appId: 'wx834725106b8f58a0',
      //   path: `pages/index/index?word=${encodeURIComponent(JSON.stringify(this.videoInfo?.short_link))}`,
      //   envVersion: 'release'
      //   // envVersion: require('@/../get-version-env')()
      //   // extraData: {
      //   //   formCxWxapp: {
      //   //     cx_token: this.token ?? '',
      //   //     user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
      //   //   }
      //   // }
      // })
      uni.navigateToMiniProgram({
        appId: 'wx356ebceeaabf57ec',
        path: `package-tools/watermark/index?word=${encodeURIComponent(
          JSON.stringify(this.videoInfo?.short_link)
        )}&isAutoGetData=true`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: this.token ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    onGotoTextTools() {
      uni.navigateToMiniProgram({
        appId: 'wx0de94807fae25a30',
        path: `package-tools/copywriting/index?word=${encodeURIComponent(
          JSON.stringify(this.videoInfo?.short_link)
        )}&isAutoGetData=true`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: this.token ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    onGoTextToolsDetail() {
      uni.navigateToMiniProgram({
        appId: 'wx0de94807fae25a30',
        path: `package-tools/copywriting/detail?aweme_id=${this.videoInfo.aweme_id}&aweme_type=${this.wordInfo?.aweme_type}`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: this.token ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    onWatermarkDetail() {
      console.log('path', `/pagesA/video/detail?aweme_id=${this.videoInfo.aweme_id}`)
      uni.navigateToMiniProgram({
        appId: 'wx356ebceeaabf57ec',
        path: `package-tools/watermark/detail?aweme_id=${this.videoInfo.aweme_id}`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: this.token ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    async checkWatermark({ aweme_id }) {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await checkOneAwemeNoWatermark(
          {
            aweme_id
          },
          false
        )
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.watermarkFlag = data ?? false
      } catch (e) {
        console.log('e,', e)
      }
    },
    async getWord({ aweme_id }) {
      try {
        this.loading = true
        const {
          data: { errCode, data, errMsg }
        } = await getVideoShortTextAndType({
          aweme_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.wordInfo = data
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    copyText(text) {
      this.$refs.copyLinkPopupRef.onOpen(text)
    },
    onCopy() {
      const { short_link, is_short_link } = this.videoInfo
      const res = wx.getSystemInfoSync()

      if (is_short_link) {
        this.$refs.copyLinkPopupRef.onOpen(
          short_link,
          res.platform === 'android'
            ? '已复制链接，请打开抖音APP查看视频'
            : '已复制链接，请打开抖音APP点击右上角「搜索」'
        )
        // copyToClipboard(
        //   short_link,
        //   res.platform === 'android'
        //     ? '已复制链接，请打开抖音APP查看视频'
        //     : '已复制链接，请打开抖音APP点击右上角「搜索」'
        // )
      } else {
        this.$refs.copyLinkPopupRef.onOpen(short_link)
        // copyToClipboard(short_link, '已复制链接，请打开抖音APP查看视频')
      }
    },
    onOpenTalent(item) {
      uni.navigateTo({
        url: `/pagesC/talent/briefReport?source_position=${1}&author_id=${
          this.videoInfo?.author_id
        }&currentTabs=0&start_date=${lastNDay(7)[0]}&end_date=${lastNDay(7)[1]}`
      })
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    }
  }
}
</script>

<style lang="scss" scoped>
.time-fix {
  position: absolute;
  right: 12rpx;
  bottom: 12rpx;
  left: 12rpx;
  height: 64rpx;
  background: rgb(0 0 0 / 50%);
  border-radius: 16rpx;
}

.music {
  background: rgb(254 182 125 / 10%);
  border-radius: 16rpx;
}

.copy-title {
  width: 180rpx;
  height: 72rpx;
  border: 2rpx solid rgb(189 189 189 / 40%);
  border-radius: 36rpx;
}

.copy-link {
  width: 236rpx;
  height: 72rpx;
  background: #ff5110;
  border-radius: 36rpx;
}

.copy-lines {
  width: 88rpx;
  height: 42rpx;
  border: 2rpx solid #ff9274;
  border-radius: 38rpx;
}

.button-more {
  width: 152rpx;
  height: 60rpx;
  border: 2rpx solid rgb(189 189 189 / 40%);
  border-radius: 36rpx;
}

.move-item {
  animation: move 5s infinite linear;
}
@keyframes move {
  0% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(180deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
