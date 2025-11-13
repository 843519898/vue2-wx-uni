<template>
  <div class="min-h-100vh bg-#fff">
    <u-navbar
      :is-back="true"
      :border-bottom="false"
      :background="{ backgroundColor: '#FFF' }"
      :title="isGenerating ? '脚本转化中' : '视频脚本详情'"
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
        <div class="mt-24 fs24 c999">脚本转化中...</div>
        <div v-if="count > 0" class="fs36 c333 mt-24">{{ count }}s</div>
        <div
          class="w-340 h-80 mt-64 rounded-80 flex-center border-2 border-solid border-#ccc font-600 c333 fs28"
          @click="cancelPopup = true"
        >
          取消转化
        </div>
      </div>
    </div>
    <div v-else>
      <div class="w-full box-border pt-32 px-24 pb-24 bg-#fff">
        <div class="c999 fs24">点击下方文本直接编辑</div>
      </div>
      <!-- <div v-if="isRendering" class="w-full px-24 box-border bg-#fff">
        <scroll-view
          scroll-y
          scroll-with-animation
          :scroll-top="scrollTop"
          class="w-full p-24 bg-#f8f8f8 rounded-16 h-510 box-border"
        >
          <div class="text-box">
            <u--text :text="copywriting" size="24rpx" color="#666"></u--text>
          </div>
        </scroll-view>
      </div> -->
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
        <div class="w-200 h-60 flex-center bg-#fdefea rounded-16" @click="changeEvaluate(1)">
          <img v-if="evaluateStatus == 1" src="@cdn?d3e23d4fc9da" class="w-36 h-36" />
          <img v-if="evaluateStatus != 1" src="@cdn?b3e9e03360fa" class="w-36 h-36" />
          <div class="fs24 text-#ff5110 ml-8">哇，很不错!</div>
        </div>
        <div class="w-220 h-60 flex-center bg-#f8f8f8 rounded-16 ml-24" @click="changeEvaluate(2)">
          <img v-if="evaluateStatus == 2" src="@cdn?368e07be87cb" class="w-36 h-36" />
          <img v-if="evaluateStatus != 2" src="@cdn?6edad7086cf6" class="w-36 h-36" />
          <div class="fs24 c333 ml-8">不好，没啥用!</div>
        </div>
      </div>
      <div class="w-full h-200"></div>
      <view class="pages-foot safe-area-padding flex-center bg-f z3 pl24 pr24">
        <view class="add-btn plain-btn mb18 mr18" @click="reGenerate"> 重新生成 </view>
        <view class="add-btn bg-btn mb18" @click="onCopy"> 复制脚本 </view>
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
      <div slot="default" class="text-align-center fs30 c666">确认要取消脚本转化吗?</div>
    </u-modal>
  </div>
</template>

<script>
import {
  chatForVideoScript,
  getVideoScript,
  votesByGenerate,
  updateGenerateText,
  generateDetail,
  stopVideoScript
} from '@/services/module/video'
import timeout from '@/utils/timeout'
import { copyToClipboard, debounce } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '../../common/event'
import { gls } from '@/utils/storage'

export default {
  name: 'VideoScriptDetail',
  data() {
    return {
      evaluateStatus: 0, // 评价状态 0未评价 1好评 2差评
      copywriting: '',
      isGenerating: false,
      count: 30,
      timer: null,
      txtTimer: null,
      isRendering: false,
      cancelPopup: false,
      session_id: '',
      text_session_id: '',
      next_id: '',
      titleText: '',
      isFirstUpdata: true,
      isCanceling: false,
      isFocus: false,
      scrollTop: 0
    }
  },
  watch: {
    copywriting(val) {
      if (this.isFirstUpdata) {
        this.isFirstUpdata = false
        return
      }
      this.updataText()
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
    this.titleText = options?.text || ''
    this.text_session_id = options?.session_id || ''
    this.next_id = options?.next_id || '0'
    if (this.next_id == 0) {
      this.chatForVideoScript()
    } else {
      this.generateDetail()
    }
    // const info =
    //   '场景：厨房\n\n 主人公：一位年轻的女性，手里拿着备得福的雪菜王\n\n 音乐：欢快的背景音乐\n\n 画面：女性微笑着向观众打招呼\n\n 女性：大家好，我今天要给大家介绍备得福的雪菜王。\n\n 画面：女性展示一下雪菜王的包装盒\n\n 女性：听说这个雪菜王可以同时做多种菜式呢！真的很实用啊！\n\n 画面：女性展示一下雪菜王的内部内容\n\n 女性：不仅可以作为下饭菜，还能提供美味的味道和口感。\n\n 画面：女性开始烹饪，展示炒毛豆、炒冬笋肉丝等菜式\n\n 女性：这个季节，如果你还不知道该如何烹制新鲜蔬菜，可以试试用雪菜王，非常适合炒毛豆、炒冬笋肉丝等菜式。\n\n 画面：女性展示一下雪菜黄鱼汤的制作过程\n\n 女性：也可以试下特别好喝的雪菜黄鱼汤，绝对令你大开味蕾。\n\n 画面：女性展示一下制作完成的雪菜黄鱼汤，端给家人和朋友尝一尝\n\n 女性：赶快把备得福的雪菜王囤起来吧，让你的家人和朋友都尝一尝这道清爽美味的雪菜佳肴！\n\n 画面：女性微笑着向观众道别\n\n 女性：谢谢大家的观看，我们下期再见！\n\n '
    // this.splitText(info)
  },
  onUnload() {
    if (this.timer) {
      clearTimeout(this.timer)
    }
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('promiseScriptGenerate', (msg) => {
      msg({ status: 'done', next_id: this.next_id })
    })
  },
  methods: {
    // 获取脚本详情
    async generateDetail() {
      const {
        data: { data, errCode, errMsg }
      } = await generateDetail({
        id: this.next_id
      })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      this.copywriting = data?.output || ''
      this.session_id = data?.session_id || ''
    },
    // 请求脚本接口
    async chatForVideoScript() {
      this.isGenerating = true
      this.count = 30
      this.reduceCount()
      try {
        const {
          data: { data, errCode, errMsg }
        } = await chatForVideoScript({
          text: this.titleText,
          session_id: this.text_session_id
        })
        if (errCode != 0) {
          uni.showToast({ title: errMsg, icon: 'error' })
          return
        }
        this.session_id = data
        this.getVideoScript()
      } catch (e) {
        console.log(e)
      }
    },
    // 轮询获取脚本
    async getVideoScript() {
      if (!this.isGenerating || this.isCanceling || this._isDestroyed) {
        return
      }
      const {
        data: { data, errCode, errMsg }
      } = await getVideoScript({
        session_id: this.session_id
      })
      if (errCode === 98776) {
        await timeout(2000)
        this.getVideoScript()
      } else if (errCode === 0) {
        trackEvent('MarkCopyDetails', 'Click', 'ConversionScript', 'Success')
        reportWxEvent('markcopydetails_click_conversionscript')
        this.next_id = data.next_id
        this.isGenerating = false
        clearTimeout(this.timer)
        this.copywriting = ''
        this.splitText(data.res)
      } else {
        trackEvent('MarkCopyDetails', 'Click', 'ConversionScript', 'Failure')
        reportWxEvent('markcopydetails_click_conversionscript')
        uni.showToast({ title: errMsg, icon: 'none', duration: 2500 })
        await timeout(2000)
        clearTimeout(this.timer)
        uni.navigateBack()
      }
    },
    // 评价
    async changeEvaluate(i) {
      if (this.evaluateStatus == i) {
        this.evaluateStatus = 0
        trackEvent('ScriptDetails', 'Click', 'UserFeedback', 'CancelFeedback')
        reportWxEvent('scriptdetails__userfeedback')
      } else {
        this.evaluateStatus = i
        if (i === 1) {
          trackEvent('ScriptDetails', 'Click', 'UserFeedback', 'Like')
          reportWxEvent('scriptdetails__userfeedback')
        } else if (i === 2) {
          trackEvent('ScriptDetails', 'Click', 'UserFeedback', 'Stamp')
          reportWxEvent('scriptdetails__userfeedback')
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
        clearTimeout(this.timer)
        return
      }
      this.timer = setTimeout(() => {
        this.count--
        this.reduceCount()
      }, 1000)
    },
    // 模范gpt打印效果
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
        // this.getRectDom('.text-box').then((res) => {
        //   this.scrollTop = res.height
        // })
      }, 50)
    },
    // 更新文本
    updataText: debounce(async function () {
      const {
        data: { data, errCode, errMsg }
      } = await updateGenerateText(
        {
          session_id: this.session_id,
          text: this.copywriting
        },
        false
      )
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
    }, 1000),
    // 取消生成
    async onCancelGenerate() {
      trackEvent('scriptconversion__unconversion', 'Click', 'Unconversion')
      reportWxEvent('scriptconversion__unconversion')
      const {
        data: { data, errCode, errMsg }
      } = await stopVideoScript({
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
    },
    // 重新生成
    reGenerate() {
      trackEvent('ScriptDetails', 'Click', 'Regenerate')
      reportWxEvent('scriptdetails__regenerate')
      this.chatForVideoScript()
    },
    // 复制
    async onCopy() {
      if (!this.copywriting) {
        uni.showToast({ title: '没有内容可复制', icon: 'none' })
        return
      }
      trackEvent('ScriptDetails', 'Click', 'CopyCopy')
      reportWxEvent('scriptdetails__copycopy')
      copyToClipboard(this.copywriting, '脚本复制成功')
    },
    getRectDom(selector) {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(selector)
          .boundingClientRect((res) => {
            resolve(res)
          })
          .exec()
      })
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
