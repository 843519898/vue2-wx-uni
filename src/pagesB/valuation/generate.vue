<template>
  <div class="page-generate box-sizing-border-box">
    <mini-generate v-if="clientHeight < 700" :dou-current="douCurrent"></mini-generate>
    <template v-else>
      <div class="flex-center flex-direction-column pt74">
        <div class="w-192 h-192 bg-f rounded-full flex-center">
          <img :src="douCurrent.avatar_medium" class="w-184 h-184 rounded-full" />
        </div>
        <div class="fs40 font-weight-700 cfff mt28">{{ douCurrent.nickname }}</div>
      </div>
      <div class="mt60">
        <div class="slider">
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <histogram-bar></histogram-bar>
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <img src="@cdn?c8be218f4f1e" class="w-330 h-386 br40" />
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <histogram-bar></histogram-bar>
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml46">
            <img src="@cdn?c8be218f4f1e" class="w-330 h-386 br40" />
          </div>
        </div>
        <div class="slider-left mt-50">
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <img src="@cdn?70caae67034c" class="w-330 h-386 br40" />
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <circular-progress-bar></circular-progress-bar>
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <img src="@cdn?ff334fb8f0e0" class="w-330 h-386 br40" />
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <img src="@cdn?70caae67034c" class="w-330 h-386 br40" />
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <circular-progress-bar></circular-progress-bar>
          </div>
          <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
            <img src="@cdn?ff334fb8f0e0" class="w-330 h-386 br40" />
          </div>
        </div>
      </div>
    </template>
    <div class="flex-center" :class="[clientHeight < 700 ? 'mt-34' : 'mt-60']">
      <div class="w-360" style="transform: translateX(25rpx)">
        <u-line-progress
          :percentage="time"
          active-color="#fff"
          inactive-color="rgba(255, 255, 255, 0.5)"
          class="w-360"
          :height="10"
        ></u-line-progress>
      </div>
      <div class="ml18 cfff fs20 w-40" style="transform: translateX(25rpx)">{{ time }}%</div>
    </div>
    <div class="cfff fs20 mt16 text-align-center pb24">正在全力为您评估中...</div>
  </div>
</template>

<script>
import CircularProgressBar from './components/circular-progress-bar.vue'
import HistogramBar from './components/histogram-bar.vue'
import { getEvaluation } from '../../services/module/evaluation'
import MiniGenerate from './components/mini-generate.vue'
import { gls, sls } from '@/utils/storage'

const judgeEnv = require('../../../get-version-env')
export default {
  components: { MiniGenerate, HistogramBar, CircularProgressBar },
  data() {
    return {
      douCurrent: {
        avatar_medium: '',
        nickname: '',
        author_id: ''
      },
      time: 0,
      timeInterval: '',
      timeOut: '',
      isReady: false,
      report_id: '',
      clientHeight: '',
      evalutionInfo: {}
    }
  },
  onLoad(options) {
    this.getClineHeight()
    for (let key in this.douCurrent) {
      if (key === 'avatar_medium') {
        this.douCurrent[key] = decodeURIComponent(options[key]) ?? ''
      } else {
        this.douCurrent[key] = options[key] ?? ''
      }
    }
    this.getGenerateList()
    this.timeInterval = setInterval(() => {
      if (this.time >= 100) {
        clearInterval(this.timeInterval)
        if (this.isReady) {
          this.timeOut = setTimeout(() => {
            sls('valuationGenerateResultData', JSON.stringify({ ...this.evalutionInfo }))
            uni.redirectTo({
              url: `/pagesB/valuation/result?author_id=${this.douCurrent.author_id}`
            })
          }, 500)
        }
      } else {
        this.time += 1
      }
    }, 30)
    const pages = getCurrentPages()
    // #ifdef MP-WEIXIN
    const prevPage = pages[pages.length - 2]
    prevPage.setData({
      backSuccessInfo: true
    })
    // #endif
  },
  onUnload() {
    this.time = 0
    this.isReady = false
    clearInterval(this.timeInterval)
    clearTimeout(this.timeOut)
  },
  methods: {
    getClineHeight() {
      const res = uni.getSystemInfo({
        success: (res) => {
          this.clientHeight = res.windowHeight
        }
      })
    },
    async getGenerateList() {
      try {
        let tempObj = {}
        if (judgeEnv() === 'release') {
          tempObj = { author_id: this.douCurrent?.author_id }
        } else {
          tempObj = { author_id: this.douCurrent?.author_id, valid: 1 }
        }
        const {
          data: { data, errCode, errMsg }
        } = await getEvaluation(tempObj)
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.evalutionInfo = data
        this.isReady = true
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>
<style scoped lang="scss">
.page-generate {
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(180deg, #f33 14.62%, #ff6f55 100%);
}

.slider {
  display: flex;
  animation: scroll 15s linear infinite;
}

.slider-left {
  display: flex;
  animation: scrollLeft 24s linear infinite;
}
@keyframes scroll {
  0% {
    transform: translateX(-752rpx);
  }

  100% {
    transform: translateX(0);
  }
}
@keyframes scrollLeft {
  0% {
    transform: translateX(-211rpx);
  }

  100% {
    transform: translateX(-1337rpx);
  }
}
</style>
