<template>
  <div style="padding-bottom: 200rpx; background: #f5f5f5">
    <div class="flex align-items-center justify-content-center" style="width: 100%; height: 400rpx">
      <div v-if="loading">
        <u-loading-icon mode="circle" color="#FF7752" />
      </div>
      <cx-video v-else :src="textInfo.aweme_url" class="w100p h100p" video-class="w100p h100p" />
    </div>
    <div class="bg-f pt32 pb32 pl24 pr24">
      <div class="c333 font-weight-500 fs34">{{ textInfo.title }}</div>
      <div class="flex mt16 fs24 c999">
        <div v-if="aweme_type == 1" style="margin-right: 64rpx">
          发布时间：{{ formatUnixTime(textInfo.aweme_time) }}
        </div>
        <div>点赞数：{{ getNumberShow(textInfo.digg_count) }}</div>
      </div>
    </div>

    <div class="w100p" :class="{ allScreen: isAllScreen }">
      <div style="width: 100%; height: 36rpx; background: #f5f5f5"></div>
      <div class="bg-f br16 pt32 pb32 pl24 pr24" style="margin-top: -12rpx">
        <div class="flex align-items-center mb24" @click="turnTextarea">
          <img v-if="isAllScreen" src="@cdn?25d59b18de99" class="icon-box" />
          <img v-else src="@cdn?87592fe484f9" class="icon-box" />
          <div class="fs24 c999 ml24">{{ isAllScreen ? '收起文案' : '点击下方文案，直接编辑' }}</div>
        </div>
        <div class="copywriting-detail-box br16" style="background: #f9f9f9">
          <u--textarea
            v-if="isAllScreen"
            v-model="copywriting"
            placeholder="文案详情"
            height="calc(72vh)"
            border="none"
            maxlength="-1"
            focus
            :confirm-type="null"
          ></u--textarea>
          <div v-else class="pt24 pb24 pl24 pr24" style="min-height: calc(32vh)" @click="isAllScreen = true">
            <u--text :text="copywriting" size="24rpx" color="#666"></u--text>
          </div>
        </div>
      </div>
    </div>
    <view class="pages-foot safe-area-padding flex-center bg-f z3 pl24 pr24">
      <view class="add-btn plain-btn mb18 mr18" @click="goWater"> 视频去水印 </view>
      <view class="add-btn plain-btn mb18 mr18" @click="goExamine"> 文案审查 </view>
      <view class="add-btn bg-btn mb18" @click="onCopy"> 复制文案 </view>
    </view>
  </div>
</template>

<script>
import { toolEditVideoText, toolVideoTextDetail } from '@/services/module/video'
import { copyToClipboard, formatUnixTime, getNumberShow } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '../../common/event'
import { mapGetters } from 'vuex'
import { myCache } from '@/utils/storage'

export default {
  name: 'CopywritingDetail',
  data() {
    return {
      loading: false,
      aweme_id: '',
      aweme_type: '',
      copywriting: '',
      textInfo: {},
      isAllScreen: false
    }
  },
  onLoad(options) {
    this.aweme_id = options?.aweme_id || ''
    this.aweme_type = options?.aweme_type || ''
    this.getTextDetail()
  },
  onUnload() {
    this.updataText(true)
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    async getTextDetail() {
      try {
        this.loading = true
        const {
          data: { data, errCode, errMsg }
        } = await toolVideoTextDetail({
          aweme_id: this.aweme_id,
          aweme_type: this.aweme_type
        })
        if (errCode != 0) {
          uni.showToast({ title: errMsg, icon: 'error' })
          return
        }
        this.copywriting = data?.content || ''
        this.textInfo = data || {}
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    turnTextarea() {
      this.isAllScreen = !this.isAllScreen
      if (this.isAllScreen) {
        trackEvent('CopyDetails', 'Click', 'FullScreenEditing')
        reportWxEvent('copydetails_click_fullscreenediting')
      }
    },
    async onCopy() {
      trackEvent('CopyDetails', 'Click', 'CopyCopy')
      reportWxEvent('copydetails_click_copycopy')
      copyToClipboard(this.copywriting, '文案复制成功')
      this.updataText()
    },
    goWater() {
      uni.navigateToMiniProgram({
        appId: 'wx356ebceeaabf57ec',
        path: `package-tools/watermark/index?word=${encodeURIComponent(JSON.stringify(this.textInfo?.input))}`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: this.token ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    goExamine() {
      uni.navigateBack()
      const eventChannel = this.getOpenerEventChannel()
      eventChannel.on('promiseText', (msg) => {
        msg({ status: 'jump', content: this.copywriting })
      })
    },
    async updataText(isBack = false) {
      const {
        data: { errCode, errMsg }
      } = await toolEditVideoText({
        aweme_id: this.aweme_id,
        aweme_type: this.aweme_type,
        content: this.copywriting
      })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      if (isBack) {
        const eventChannel = this.getOpenerEventChannel()
        eventChannel.on('promiseText', (msg) => {
          msg({ status: 'done' })
        })
      }
    },
    getNumberShow,
    formatUnixTime
  }
}
</script>

<style lang="scss" scoped>
.allScreen {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
}

.pages-foot {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  padding-top: 18rpx;
  background-color: #fff;

  .add-btn {
    width: 340rpx;
    height: 80rpx;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 80rpx;
    text-align: center;
    border-radius: 40rpx;
  }

  .bg-btn {
    color: #fff;
    background: #ff5628;
  }

  .plain-btn {
    color: #ff5628;
    background: #fff;
    border: 2rpx solid #ff5628;
  }
}

.icon-box {
  width: 30rpx;
  height: 30rpx;
}
</style>
