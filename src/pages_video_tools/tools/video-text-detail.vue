<template>
  <div class="min-h-100vh bg-#fff">
    <u-navbar
      :is-back="true"
      :border-bottom="false"
      :background="{ backgroundColor: '#FFF' }"
      :title="isGenerating ? '文案生成中' : '文案详情'"
      title-color="#333333"
      title-size="34"
      title-bold
      z-index="9999"
      placeholder
      auto-back
    >
    </u-navbar>
    <div v-if="isGenerating" class="h-full">
      <div
        class="w-full h-full pt-200 flex items-center flex-col border-t-1 border-t-solid border-t-#f2f2f2 box-border"
      >
        <div class="spinner"></div>
        <div class="mt-24 fs24 c999">{{ stage === 1 ? '商品信息整理中...' : '文案生成中...' }}</div>
        <div v-if="count > 0" class="fs36 c333 mt-24">{{ count }}s</div>
        <div
          class="w-340 h-80 mt-64 rounded-80 flex-center border-2 border-solid border-#ccc font-600 c333 fs28"
          @click="cancelPopup = true"
        >
          取消生成
        </div>
      </div>
    </div>
    <div v-else>
      <text-expandsion :text="titleText" :is-generating="isGenerating"></text-expandsion>
      <div class="w-full h-40 bg-#f4f4f4 -mb-16"></div>
      <div class="w-full box-border pt-32 px-24 pb-24 rounded-t-16 bg-#fff">
        <div class="c999 fs24">点击下方文本直接编辑</div>
      </div>
      <div class="video-text-detail-box w-full px-24 box-border" :class="isFocus ? 'video-text-detail-color' : ''">
        <u--textarea
          v-model="copywriting"
          height="255"
          border="none"
          maxlength="-1"
          disable-default-padding
          :disabled="isRendering"
          :show-confirm-bar="false"
          :confirm-type="null"
          @focus="isFocus = true"
          @blur="isFocus = false"
        ></u--textarea>
      </div>
      <div class="flex pt-32 pl-24">
        <div
          class="w-200 h-60 flex-center rounded-16"
          :class="[evaluateStatus == 1 ? 'text-[#FF5110] bg-[#FFF1EC]' : 'c333 bg-#f8f8f8']"
          @click="changeEvaluate(1)"
        >
          <img v-if="evaluateStatus == 1" src="@cdn?7d6e7ab219e7" class="w-36 h-36" />
          <img v-if="evaluateStatus != 1" src="@cdn?065a538de26b" class="w-36 h-36" />
          <div class="fs24 ml-8">哇，很不错!</div>
        </div>
        <div class="w-220 h-60 flex-center bg-#f8f8f8 rounded-16 ml-24" @click="changeEvaluate(2)">
          <img v-if="evaluateStatus == 2" src="@cdn?368e07be87cb" class="w-36 h-36" />
          <img v-if="evaluateStatus != 2" src="@cdn?6edad7086cf6" class="w-36 h-36" />
          <div class="fs24 c333 ml-8">不好，没啥用!</div>
        </div>
      </div>
      <view class="pages-foot safe-area-padding flex-center bg-f z3 pl24 pr24">
        <!--        <view class="add-btn plain-btn mb18 mr18" @click="goScriptDetail">-->
        <!--          {{ next_id == 0 ? '转化成脚本' : '查看脚本' }}-->
        <!--        </view>-->
        <view class="add-btn plain-btn mb18 mr18" @click="reGenerate"> 重新生成 </view>
        <view class="add-btn bg-btn mb18" @click="onCopy"> 复制文案 </view>
      </view>
    </div>
    <u-modal
      :show="cancelPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="onCancelGenerate"
      @cancel="cancelPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">确认要取消文案生成吗?</div>
    </u-modal>
  </div>
</template>

<script>
import {
  chatForGenerate,
  getGenerate,
  stopGenerate,
  votesByGenerate,
  updateGenerateText
} from '@/services/module/video'
import { copyToClipboard, debounce } from '@/utils/tools'
import timeout from '@/utils/timeout'
import { reportWxEvent, trackEvent } from '../../common/event'
import TextExpandsion from './components/text-expandsion'
import { gls } from '@/utils/storage'

export default {
  name: 'VideoTextDetail',
  components: { TextExpandsion },
  data() {
    return {
      titleText: '',
      isOpenTitle: false,
      evaluateStatus: 0, // 评价状态 0未评价 1好评 2差评
      copywriting: '',
      isGenerating: false,
      stage: 1,
      count: 5,
      timer: null,
      txtTimer: null,
      isRendering: false,
      cancelPopup: false,
      session_id: '',
      next_id: '',
      todayUsage: 0,
      isFirstUpdata: true,
      isCanceling: false,
      isFocus: false
    }
  },
  onShareAppMessage(res) {
    const result = {
      title: '带货文案不会写？一键生成',
      imageUrl: require('@cdn?65407a9e7558'),
      path: 'pages_video_tools/tools/text-generate'
    }
    let { path } = result
    path = `${path}?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    return { ...result, path }
  },
  onLoad(options) {
    this.todayUsage = options?.todayUsage || 0
    if (options.titleText) {
      this.titleText = options?.titleText || ''
      this.chatForGenerate()
    } else {
      const info = JSON.parse(decodeURIComponent(options.item))
      this.titleText = info.input || ''
      this.copywriting = info.output || ''
      this.session_id = info.session_id || ''
      this.next_id = info.next_id || ''
      this.evaluateStatus = info.evaluate || 0
    }
  },
  onUnload() {
    if (this.timer) {
      clearTimeout(this.timer)
    }
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('promiseTextGenerate', (msg) => {
      msg({ status: 'done' })
    })
  },
  watch: {
    isGenerating: {
      handler(val) {
        if (!val) {
          setTimeout(() => {
            this.getRectDom('.title-text-box').then((res) => {
              this.isShowTitleBtn = res.height >= 45
            })
          }, 0)
        }
      },
      immediate: true
    },
    copywriting(val) {
      if (this.isFirstUpdata) {
        this.isFirstUpdata = false
        return
      }
      this.updataText()
    }
  },
  methods: {
    // 请求文本接口
    async chatForGenerate() {
      if (this.todayUsage >= 10) {
        uni.showToast({ title: '今天可使用次数已用完', icon: 'none' })
        return
      }
      this.isGenerating = true
      this.stage = 1
      this.count = 5
      this.reduceCount()
      try {
        const {
          data: { data, errCode, errMsg }
        } = await chatForGenerate({
          text: this.titleText
        })
        if (errCode != 0) {
          uni.showToast({ title: errMsg, icon: 'error' })
          return
        }
        this.session_id = data
        this.getGenerate()
      } catch (e) {
        console.log(e)
      }
    },
    // 轮询获取文本
    async getGenerate() {
      if (!this.isGenerating || this.isCanceling || this._isDestroyed) {
        return
      }
      const {
        data: { data, errCode, errMsg }
      } = await getGenerate({
        session_id: this.session_id
      })
      if (errCode === 98776) {
        await timeout(2000)
        this.getGenerate()
      } else if (errCode === 0) {
        trackEvent('ShortbandCopyGeneration', 'Click', 'GenerateCopy', 'Success')
        reportWxEvent('shortbandcopygeneration__generatecopy')
        this.todayUsage++
        this.isGenerating = false
        clearTimeout(this.timer)
        this.copywriting = ''
        this.splitText(data.res)
      } else {
        trackEvent('ShortbandCopyGeneration', 'Click', 'GenerateCopy', 'Failure')
        reportWxEvent('shortbandcopygeneration__generatecopy')
        uni.showToast({ title: errMsg, icon: 'none', duration: 2500 })
        await timeout(2000)
        clearTimeout(this.timer)
        uni.navigateBack()
      }
    },
    // 更新文本
    updataText: debounce(async function () {
      const {
        data: { data, errCode, errMsg }
      } = await updateGenerateText({
        session_id: this.session_id,
        text: this.copywriting
      })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
    }, 1000),
    // 取消生成
    async onCancelGenerate() {
      trackEvent('CopyGeneration', 'Click', 'CancelBuild')
      reportWxEvent('copygeneration__cancelbuild')
      try {
        const {
          data: { data, errCode, errMsg }
        } = await stopGenerate({
          session_id: this.session_id
        })
        if (errCode == 0) {
          this.cancelPopup = false
          this.isCanceling = true
          clearTimeout(this.timer)
          uni.showToast({ title: '取消成功', icon: 'none' })
          await timeout(500)
          this.isGenerating = false
          uni.navigateBack()
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.cancelPopup = false
      }
    },
    // 评价
    async changeEvaluate(i) {
      if (this.evaluateStatus == i) {
        this.evaluateStatus = 0
        trackEvent('MarkCopyDetails', 'Click', 'UserFeedback', 'CancelFeedback')
        reportWxEvent('markcopydetails_click_userfeedback')
      } else {
        this.evaluateStatus = i
        if (i === 1) {
          trackEvent('MarkCopyDetails', 'Click', 'UserFeedback', 'Like')
          reportWxEvent('markcopydetails_click_userfeedback')
        } else if (i === 2) {
          trackEvent('MarkCopyDetails', 'Click', 'UserFeedback', 'Stamp')
          reportWxEvent('markcopydetails_click_userfeedback')
        }
      }

      const {
        data: { data, errCode, errMsg }
      } = await votesByGenerate({
        session_id: this.session_id,
        evaluate: this.evaluateStatus
      })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
    },
    // 倒计时
    reduceCount() {
      if (this.count <= 0) {
        if (this.stage === 1) {
          this.stage = 2
          this.count = 30
          this.reduceCount()
          return
        } else {
          clearTimeout(this.timer)
          return
        }
      }
      this.timer = setTimeout(() => {
        this.count--
        this.reduceCount()
      }, 1000)
    },
    // 模仿gpt打印效果
    splitText(txt) {
      this.txtTimer = setTimeout(() => {
        if (this.copywriting.length >= txt.length) {
          clearTimeout(this.txtTimer)
          this.isRendering = false
          return
        }
        this.isRendering = true
        this.copywriting = this.copywriting + txt[this.copywriting.length]
        this.splitText(txt)
      }, 50)
    },
    goScriptDetail() {
      if (this.next_id != '0') {
        trackEvent('MarkCopyDetails', 'Click', 'ViewScript')
        reportWxEvent('markcopydetails_click_viewscript')
      }
      let p = new Promise((resolve) => {
        uni.navigateTo({
          url: `/pages_video_tools/tools/video-script-detail?session_id=${this.session_id}&next_id=${this.next_id}&text=${this.copywriting}`,
          success: (res) => {
            res.eventChannel.emit('promiseScriptGenerate', resolve)
          }
        })
      })
      p.then((res) => {
        if (res.status === 'done') {
          this.next_id = res?.next_id || '0'
        }
      })
    },
    reGenerate() {
      trackEvent('MarkCopyDetails', 'Click', 'Regenerate')
      reportWxEvent('markcopydetails_click_regenerate')
      this.chatForGenerate()
      this.evaluateStatus = 0
    },
    async onCopy() {
      trackEvent('MarkCopyDetails', 'Click', 'CopyCopy')
      reportWxEvent('markcopydetails_click_copycopy')
      if (!this.copywriting) {
        uni.showToast({ title: '没有内容可复制', icon: 'none' })
        return
      }
      copyToClipboard(this.copywriting, '文案复制成功')
    }
  }
}
</script>

<style lang="scss" scoped>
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

.spinner {
  display: grid;
  width: 56px;
  height: 56px;
  border: 4.5px solid #0000;
  border-color: #ffcabc #0000;
  border-radius: 50%;
  animation: spinner-e04l1k 1s infinite linear;
}

.spinner::before,
.spinner::after {
  margin: 2.2px;
  border: inherit;
  border-radius: 50%;
  content: '';
  grid-area: 1/1;
}

.spinner::before {
  border-color: #ff5110 #ffebe3;
  animation: inherit;
  animation-duration: 0.5s;
  animation-direction: reverse;
}

.spinner::after {
  margin: 8.9px;
}

@keyframes spinner-e04l1k {
  100% {
    transform: rotate(1turn);
  }
}
</style>
