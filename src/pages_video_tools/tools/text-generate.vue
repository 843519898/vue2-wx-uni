<template>
  <div class="min-h-100vh bg-#f5f5f5 safe-area-inset-bottom">
    <div>
      <div class="pt-24 px-24 bg-#fff relative box-border text-generate-box">
        <div
          class="rounded-16 box-border w-full relative"
          :class="copywriting.length > 0 ? 'bg-#fff border-2 border-solid border-#e3e4e5' : 'bg-#f8f8f8'"
        >
          <u--textarea
            ref="uTextAreaRef"
            v-model="copywriting"
            height="200"
            border="none"
            maxlength="500"
            count
            disable-default-padding
            :show-confirm-bar="false"
            :confirm-type="null"
            :focus="!showText"
            @blur="onTextBlur"
          ></u--textarea>
          <div
            v-if="showText && !copywriting"
            class="absolute left-0 top-0 right-0 bottom-0 fs-26 c999 p-24"
            @click.stop="onClickHover"
          >
            请输入商品名称和卖点，或直接输入商品标题 如<span class="text-[#FF5628]" @click.stop="onClickText"
              >"妙脆虾片，吃起来脆酥爽口，虾味浓郁，20包只要9块9"</span
            >
          </div>
        </div>
        <!-- <div v-if="copywriting.length == 0" class="w-654 c999 font-400 fs24 absolute top-48 left-48">
          <div>请输入商品名称和卖点，或直接输入商品标题</div>
          <div>如“妙脆虾片，吃起来脆酥爽口，虾味浓郁，20包只要9块9”</div>
        </div> -->
      </div>
      <div class="py-40 flex-center flex-col bg-#fff">
        <div
          class="w-340 h-80 flex-center bg-#ff5628 text-#fff rounded-80 fs28 font-600"
          :class="{ 'opacity-50': copywriting.length === 0 || todayUsage >= 10 }"
          @click="generateText"
        >
          生成文案
        </div>
        <div class="mt-24 fs24 font-400 c999">
          每天免费生成10次/已使用
          <span class="text-#ff5628">{{ todayUsage }}</span>
          次
        </div>
      </div>
      <div class="w-full h-90 bg-#fff p-24 flex items-center box-border">
        <span class="font-600 fs30 c333">我生成的文案</span>
        <span class="ml-8 fs24 c999">({{ copywritingList.length }}/30)</span>
        <img src="@cdn?7e19cc927b74" class="w-30 h-30 ml-8" @click="onOpenResidue" />
      </div>
      <div class="w-full h-62 bg-gradient-to-b from-[#fff] to-[#f5f5f5] -mb-62"></div>
      <div v-if="copywritingList.length === 0" class="text-center w-full px-24 pt-80">
        <img src="@cdn?63a39d83980e" style="width: 198rpx; height: 198rpx" />
        <div class="mt32 c999 fs28">暂无文案数据</div>
      </div>
      <div v-else>
        <div
          v-for="item in copywritingList"
          :key="item.id"
          class="w-full px-24 box-border z-3 mb-24"
          @click="goTextDetail(item)"
        >
          <div class="bg-#fff w-full px-24 py-30 box-border rounded-16">
            <div class="c333 font-500 fs28 line-clamp-1">
              {{ item.input }}
            </div>
            <div class="mt-16 fs24 c999 line-clamp-2">
              {{ item.output }}
            </div>
            <div class="w-full h-2 bg-#f1f1f1 my-24"></div>
            <div class="fs20 text-#babbbc">生成时间 {{ formatTime(item.created_at) }}</div>
          </div>
        </div>
      </div>
      <div class="w-full h-50"></div>
    </div>
    <illustrate-popup ref="illustratePopupRef" />
  </div>
</template>

<script>
import IllustratePopup from './components/illustrate-popup'
import { checkGenerateUsage, findAllGenerate } from '@/services/module/video'
import { formatTime } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '../../common/event'
import { gls } from '@/utils/storage'
import { mapGetters } from 'vuex'

export default {
  name: 'TextGenerate',
  components: { IllustratePopup },
  data() {
    return {
      copywriting: '',
      copywritingList: [],
      todayUsage: 0, //  今日已使用次数
      showText: true
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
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
    trackEvent('ShortbandCopyGeneration', 'View')
    reportWxEvent('shortbandcopygeneration')
    if (options.text) {
      const info = JSON.parse(decodeURIComponent(options.text))
      this.copywriting = info || ''
    }
    this.$nextTick(() => {
      this.getTodayUsage()
      this.findAllGenerate()
    })
  },
  onUnload() {},
  methods: {
    onTextBlur() {
      this.showText = true
    },
    onClickText() {
      this.showText = false
      this.copywriting = '妙脆虾片，吃起来脆酥爽口，虾味浓郁，20包只要9块9'
    },
    onClickHover() {
      this.showText = false
      console.log(this.$refs.uTextAreaRef)
    },
    // 获取今日使用次数
    async getTodayUsage() {
      const {
        data: { errCode, data, errMsg }
      } = await checkGenerateUsage(undefined, false)
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      this.todayUsage = data ?? 0
    },
    // 获取全部的列表
    async findAllGenerate() {
      const {
        data: { errCode, data, errMsg }
      } = await findAllGenerate(undefined, false)
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      this.copywritingList = data?.list ?? []
    },
    // 点击生成文案按钮
    generateText() {
      if (this.todayUsage >= 10) {
        uni.showToast({ title: '今天可使用次数已用完', icon: 'none' })
        return
      }
      if (!this.copywriting) {
        uni.showToast({ title: '请输入文案', icon: 'none' })
        return
      }
      let p = new Promise((resolve) => {
        uni.navigateTo({
          url: `/pages_video_tools/tools/video-text-detail?todayUsage=${this.todayUsage}&titleText=${this.copywriting}`,
          success: (res) => {
            res.eventChannel.emit('promiseTextGenerate', resolve)
          }
        })
      })
      p.then((res) => {
        if (res.status === 'done') {
          this.copywritingList = []
          this.findAllGenerate()
          this.getTodayUsage()
        }
      })
    },
    // 跳转文案详情页
    goTextDetail(item) {
      trackEvent('ShortbandCopyGeneration', 'Click', 'HistoricalCopyRecord')
      reportWxEvent('shortbandcopygeneration__historicalcopyrecord')
      let p = new Promise((resolve) => {
        uni.navigateTo({
          url: `/pages_video_tools/tools/video-text-detail?todayUsage=${this.todayUsage}&item=${encodeURIComponent(
            JSON.stringify(item)
          )}`,
          success: (res) => {
            res.eventChannel.emit('promiseTextGenerate', resolve)
          }
        })
      })
      p.then((res) => {
        if (res.status === 'done') {
          this.copywritingList = []
          this.findAllGenerate()
          this.getTodayUsage()
        }
      })
    },
    onOpenResidue() {
      this.$refs.illustratePopupRef.onOpen()
    },
    formatTime
  }
}
</script>

<style lang="scss" scoped></style>
