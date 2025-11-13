<template>
  <div>
    <div class="pt32 pb48 pl24 pr24 bg-f top-link-box">
      <div class="fs28 font-weight-600 c333">请输入视频链接</div>
      <div
        class="relative mt20 br16 overflow-hidden copy-extraction"
        :class="{ opacity5: isRunning }"
        style="background: #f9f9f9"
      >
        <u--textarea
          v-model="word"
          placeholder="支持提取抖音、西瓜视频文案"
          height="70"
          border="none"
          maxlength="-1"
          :disabled="isRunning"
        ></u--textarea>
        <div v-if="word" class="fs24 cff5628 pb24 pr24 text-align-right" @click="cleanWord">清空</div>
        <div v-else class="fs24 cff5628 pb24 pr24 text-align-right" @click="onPaste">一键粘贴</div>
      </div>
      <div class="extract-btn flex-center" :class="{ opacity5: !word || isRunning }" @click="startExtract">
        {{ isRunning ? '正在提取...' : '开始提取' }}
      </div>
      <div class="fs24 c999 mt24 text-align-center">
        蝉选用户专享<span class="cff5628 font-weight-600">限时免费</span>
      </div>
    </div>
    <div class="pb50" style="background: #f5f5f5">
      <div class="flex-between pl24 pr24 bg-f">
        <div class="flex align-items-center">
          <span class="fs30 font-weight-600 c333">我提取的文案</span>
          <span class="ml8 mr8 fs24 c999">({{ totalLen }}/30)</span>
          <img src="@cdn?7e19cc927b74" style="width: 30rpx; height: 30rpx" @click="onOpenResidue" />
        </div>
        <div class="search-box" :class="{ isOpen: isFocus }">
          <u-search
            v-model="keyword"
            bg-color="#f9f9f9"
            :show-action="false"
            :height="36"
            placeholder="搜索标题"
            search-icon-color="#666"
            maxlength="200"
            @clear="onClear"
            @change="onSearch"
            @focus="isFocus = true"
            @blur="isFocus = false"
          />
        </div>
      </div>
      <div class="gradient-bg"></div>
      <div class="writing-box pl24 pr24" style="margin-top: -38rpx">
        <div v-if="isRunning" class="take-box mb24 flex-center">
          <img src="@cdn?d4fd17f38179" style="width: 144rpx; height: 144rpx" />
          <div>
            <div class="c333 fs28 mb4">
              正在提取文案...<span v-if="false">预计{{ seconds }}s</span>
            </div>
            <div class="cff5628 fs24" @click="stopExtract">
              取消提取<img src="@cdn?7e473821580c" class="ml12" style="width: 8rpx; height: 16rpx" />
            </div>
          </div>
        </div>
        <u-swipe-action>
          <u-swipe-action-item
            v-for="(item, index) of copywritingList"
            :key="index"
            :options="options"
            :index="index"
            :show="item.show"
            @click="onClickActionItem(index)"
          >
            <copy-extraction-item
              :item="item"
              @getData="onSetData"
              @onJumpExamine="onJumpExamine"
            ></copy-extraction-item>
          </u-swipe-action-item>
        </u-swipe-action>
        <div v-if="loadingAnimation" class="flex-center">
          <img src="@cdn?d4fd17f38179" style="width: 300rpx; height: 300rpx" />
        </div>
        <div v-if="loadingDone" class="c999 fs24 flex-center pt24 pb24">已加载全部</div>
        <div v-if="noData" class="text-align-center pl24 pr24 pt40">
          <img src="@cdn?63a39d83980e" style="width: 198rpx; height: 198rpx" />
          <div class="mt32 c999 fs28">请在上方输入链接后提取文案</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CopyExtractionItem from '@/pages_video_tools/tools/components/copy-extraction-item'
import {
  getToolHistoryList,
  toolUnlockVideoText,
  toolVideoText,
  toolHistoryDelete,
  toolStopVideoText
} from '@/services/module/video'
import { getClipboardData, debounce } from '@/utils/tools'
import { map } from 'ramda'
import timeout from '@/utils/timeout'
import { reportWxEvent, trackEvent } from '../../../common/event'

export default {
  name: 'CopyExtraction',
  components: { CopyExtractionItem },
  data() {
    return {
      word: '',
      keyword: '',
      loading: false,
      isFocus: false,
      copywritingList: [],
      totalLen: 0,
      selectIndex: 0,
      isRunning: false,
      seconds: 20,
      extractInfo: {},
      pageInfo: {
        page: 1,
        size: 10
      },
      options: [
        {
          text: '删除',
          style: {
            backgroundColor: '#F03924',
            color: '#ffffff',
            'font-size': '28rpx',
            'border-radius': '0 20rpx 20rpx 0'
          }
        }
      ]
    }
  },
  computed: {
    loadingAnimation() {
      return this.loading && !this.isRunning
    },
    loadingDone() {
      return (
        this.pageInfo.page * this.pageInfo.size >= this.totalLen &&
        this.copywritingList.length !== 0 &&
        !this.loading &&
        !this.isRunning
      )
    },
    noData() {
      return this.copywritingList.length === 0 && !this.isRunning && !this.loading
    }
  },
  mounted() {
    this.getData()
  },
  methods: {
    onClickActionItem(index) {
      this.selectIndex = index
      this.$emit('openDelModal')
    },
    onSearch: debounce(async function () {
      this.copywritingList = []
      this.pageInfo.page = 1
      this.getData()
    }, 1000),
    onClear() {
      this.copywritingList = []
      this.pageInfo.page = 1
    },
    loadNextPage() {
      const tempNum = this.pageInfo.page * this.pageInfo.size
      if (tempNum >= 30 || tempNum >= this.totalLen) {
        return
      }
      this.pageInfo.page++
      this.getData()
    },
    async getData() {
      try {
        this.loading = true
        const {
          data: { data, errCode, errMsg }
        } = await getToolHistoryList({ search: this.keyword, ...this.pageInfo }, false)
        if (errCode != 0) {
          return
        }
        this.totalLen = data?.total || 0
        const tempList =
          data?.list
          |> map((item) => {
            item.show = false
            return item
          })
        this.copywritingList = [...this.copywritingList, ...tempList]
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async startExtract() {
      if (!this.word || this.isRunning) return
      trackEvent('AuthoringTool', 'Click', 'StartExtraction')
      reportWxEvent('authoringtool_click_startextraction')
      this.isRunning = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await toolUnlockVideoText({ url: this.word.trim() })
        if (errCode != 0) {
          this.isRunning = false
          uni.showToast({ title: errMsg, icon: 'none' })
          return
        }
        this.extractInfo = data || {}
        this.gatherText(data?.aweme_id)
        this.seconds = 20
        this.countdown()
        this.pageScroll()
      } catch (e) {
        console.log(e)
        this.isRunning = false
      }
    },
    async gatherText(aweme_id = '') {
      if (!aweme_id || !this.isRunning || this._isDestroyed) return
      const {
        data: { data, errCode, errMsg }
      } = await toolVideoText({
        aweme_id,
        aweme_type: this.extractInfo?.aweme_type
      })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      if (data?.status === 'done') {
        this.getData()
        this.goDetail()
        this.isRunning = false
      } else {
        await timeout(2000)
        this.gatherText(aweme_id)
      }
    },
    async delWriting() {
      const { aweme_id } = this.copywritingList[this.selectIndex]
      const {
        data: { errCode, errMsg }
      } = await toolHistoryDelete({ aweme_id })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      this.$emit('closeDelModal')
      uni.showToast({ title: '已删除文案', icon: 'success' })
      this.getData()
    },
    async stopExtract() {
      const {
        data: { data, errCode, errMsg }
      } = await toolStopVideoText({
        aweme_id: this.extractInfo?.aweme_id,
        aweme_type: this.extractInfo?.aweme_type
      })
      if (errCode != 0) {
        uni.showToast({ title: errMsg, icon: 'error' })
        return
      }
      this.isRunning = false
    },
    goDetail() {
      let p = new Promise((resolve) => {
        uni.navigateTo({
          url: `/pages_video_tools/tools/copywriting-detail?aweme_id=${this.extractInfo.aweme_id}&aweme_type=${this.extractInfo.aweme_type}`,
          success: (res) => {
            res.eventChannel.emit('promiseText', resolve)
          }
        })
      })
      p.then((res) => {
        if (res.status === 'done') {
          this.pageInfo.page = 1
          this.copywritingList = []
          this.getData()
        } else if (res.status === 'jump') {
          this.onJumpExamine(res.content)
        }
      })
    },
    onSetData() {
      this.pageInfo.page = 1
      this.copywritingList = []
      this.getData()
    },
    cleanWord() {
      if (this.isRunning) return
      this.word = ''
    },
    async onPaste() {
      trackEvent('AuthoringTool', 'Click', 'OneClickPaste')
      reportWxEvent('authoringtool_click_oneclickpaste')
      const { data } = await getClipboardData()
      this.word = data
    },
    setWord(data) {
      this.word = data
    },
    onJumpExamine(content) {
      this.$emit('onJumpExamine', content)
    },
    onOpenResidue() {
      this.$emit('onOpenResidue', this.totalLen)
    },
    async countdown() {
      if (this.isRunning) {
        await timeout(1000)
        this.seconds--
        if (this.seconds > 0) {
          this.countdown()
        }
      }
    },
    pageScroll() {
      uni
        .createSelectorQuery()
        .in(this)
        .select('.top-link-box')
        .boundingClientRect((data) => {
          uni.pageScrollTo({
            scrollTop: data.height,
            duration: 200
          })
        })
        .exec()
    }
  }
}
</script>

<style scoped lang="scss">
.extract-btn {
  width: 340rpx;
  height: 80rpx;
  margin: 32rpx auto 0;
  font-size: 28rpx;
  font-weight: 600;
  color: #fff;
  background: #ff5628;
  border-radius: 50rpx;
}

.opacity5 {
  opacity: 0.5;
}

.search-box {
  width: 220rpx;
  transition: width 0.3s;
}

.isOpen {
  width: 350rpx;
}

.gradient-bg {
  width: 100%;
  height: 62rpx;
  background: linear-gradient(180deg, #fff 0%, #f5f5f5 100%);
}

.take-box {
  width: 702rpx;
  height: 200rpx;
  background: url('~@cdn?b54ecc9bc83e') no-repeat;
  background-size: cover;
}
</style>
