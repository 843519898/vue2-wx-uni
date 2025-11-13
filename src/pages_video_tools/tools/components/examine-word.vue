<template>
  <div class="pt32 pl24 pr24 pb24 examine-word">
    <div class="c333 fs28 font-weight-600">请输入文案（短视频标题/直播提词稿）</div>
    <div style="background: #f9f9f9" class="br16 overflow-hidden mt20 pl32 pt32 pr32 pb80 relative">
      <editor
        placeholder="审查短视频标题或直播提词稿等文案，如有违规词或敏感词将标红提醒"
        class="fs26 c333 wordEditor"
        style="height: 540rpx"
        @ready="onEditorReady"
        @input="onInputChange"
      ></editor>
      <div class="absolute flex-between" style="right: 24rpx; bottom: 0rpx; left: 24rpx; z-index: 10">
        <div class="c999 fs24">{{ textNoHtml.length }}/1000</div>
        <div v-if="!text" class="cff5628 fs24 pb24" @click="onPaste">一键粘贴</div>
        <div v-else class="cff5628 fs24 pb24" @click="onResetText">清空</div>
      </div>
    </div>
    <div>
      <div class="flex-center" style="height: 110rpx">
        <template v-if="step === 1">
          <img src="@cdn?81c2c2512555" style="width: 28rpx; height: 28rpx" />
          <span class="fs28 ml10" style="color: #202629">共检测到{{ errLength }}个违禁词或敏感词</span>
        </template>
        <template v-if="step === 2">
          <img src="@cdn?62d0a229852f" style="width: 28rpx; height: 28rpx" />
          <span class="fs28 ml10" style="color: #202629">文案审核通过，您可以放心使用</span>
        </template>
      </div>
      <u-button
        v-if="step === 0"
        type="primary"
        shape="circle"
        color="#FF5628"
        style="font-weight: 600"
        :disabled="isDisabled"
        :custom-style="{
          width: '340rpx'
        }"
        @click="onFuncButton(1)"
        >提交审查
      </u-button>
      <div v-else class="flex-center">
        <u-button
          plain
          type="primary"
          shape="circle"
          color="#FF5628"
          style="font-weight: 600"
          :disabled="isDisabled"
          :custom-style="{
            width: '340rpx'
          }"
          @click="onFuncButton(2)"
          >再次审查
        </u-button>
        <u-button
          type="primary"
          shape="circle"
          color="#FF5628"
          style="font-weight: 600"
          :disabled="isDisabled"
          :custom-style="{
            width: '340rpx'
          }"
          @click="onCopyText"
          >复制文本
        </u-button>
      </div>
      <div class="flex-center mt24">
        <span class="c999 fs24">蝉选用户专享<span class="cff5628 font-weight-600">限时免费</span></span>
      </div>
    </div>
  </div>
</template>

<script>
import { copyToClipboard, getClipboardData } from '@/utils/tools'
import { getCopywritingInspection } from '../../../services/module/video'
import { clone, groupWith, sort } from 'ramda'
import { reportWxEvent, trackEvent } from '../../../common/event'

export default {
  name: 'ExamineWord',
  data() {
    return {
      editorContext: undefined,
      text: '',
      step: 0,
      errLength: 0,
      textNoHtml: ''
    }
  },
  computed: {
    isDisabled() {
      return !this.text
    }
  },
  methods: {
    onEditorReady() {
      uni
        .createSelectorQuery()
        .in(this)
        .select('.wordEditor')
        .context((res) => {
          this.editorContext = res?.context
          console.log(res, 'onEditorReady')
          // this.editorContext.format('color', '#FF0037')
        })
        .exec()
    },
    async onFuncButton(num = 1) {
      trackEvent('AuthoringTool', 'Click', num === 1 ? 'SubmitReview' : 'Reexamine')
      reportWxEvent(num === 1 ? 'authoringtool_click_submitreview' : 'authoringtool_click_reexamine')
      const {
        data: { errCode, data, errMsg }
      } = await getCopywritingInspection({
        text: this.text
      })
      if (errCode !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      if (data?.data.length === 0) {
        this.step = 2
        return
      }
      this.step = 1
      this.errLength = data?.data.length ?? 0
      // data?.data.forEach((item) => {
      //   const str = this.getSubstringByByteRange(word, item[0], item[1])
      //   console.log(str)
      //   let encode = new RegExp(str, 'g')
      //   this.text = this.text.replace(encode, `<span style="color: #FF4241">${str}</span>`)
      //   this.editorContext.setContents({
      //     html: this.text
      //   })
      // })
      const list = data?.data |> sort((a, b) => b.length - a.length)
      list?.forEach((item) => {
        let encode = new RegExp(item, 'g')
        this.text = this.text.replace(encode, `<span style="color: #FF4241">${item}</span>`)
      })
      this.editorContext.setContents({
        html: this.text
      })
      this.onInputChange()
      // this.editorContext.getContents({
      //   success: (res) => {
      //     console.log(res, 'res')
      //   }
      // })
    },
    onInputChange() {
      const str = clone(this.text)
      this.editorContext.getContents({
        success: (res) => {
          this.text = res?.html.replace(/(^\s*)|(\s*$)/g, '')
          this.textNoHtml = res?.text.replace(/(^\s*)|(\s*$)/g, '')
          if (this.textNoHtml.length > 1000) {
            this.editorContext.setContents({
              html: str,
              fail: (err) => {
                console.log(err, 'err')
              }
            })
            this.onInputChange()
          }
          if (!this.text) {
            this.step = 0
          }
        }
      })
    },
    onCopyText() {
      copyToClipboard(this.textNoHtml)
    },
    async onPaste() {
      trackEvent('AuthoringTool', 'Click', 'OneClickPaste')
      reportWxEvent('authoringtool_click_oneclickpaste')
      const { data } = await getClipboardData()
      this.editorContext.setContents({
        html: data,
        complete: () => {
          this.editorContext.blur()
        }
      })
      this.onInputChange()
    },
    onResetText() {
      this.editorContext.clear()
    },
    onSetContent(word, init = true) {
      this.editorContext.setContents({
        html: word
      })
      this.onInputChange()
    },
    getSubstringByByteRange(str, start, end) {
      let result = ''
      let byteCount = 0

      for (let i = 0; i < str.length; i++) {
        const char = str[i]
        const charByteLength = encodeURI(char).split(/%..|./).length - 1

        if (byteCount >= start && byteCount < end) {
          result += char
        }

        byteCount += charByteLength

        if (byteCount > end) {
          break
        }
      }

      return result
    }
  }
}
</script>

<style lang="scss" scoped></style>
