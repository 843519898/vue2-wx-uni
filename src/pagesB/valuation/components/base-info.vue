<!-- 账号基础信息 -->
<template>
  <div
    class="w-full rounded-20 px-24 pt-60 pb-44 box-border bg-gradient-to-b from-[#FF3A3B] to-[#FF6D54] relative"
  >
    <img src="@cdn?82ebe33508d3" class="w-164 h-164 absolute right-6" style="top: -44rpx" />
    <div class="w-full flex items-center px-24 pb-24 box-border pt-30">
      <div class="min-w-260 h-200 flex-center pt-60">
        <!--        <cx-progress-circle-->
        <!--          :position="reportInfo.value.weight / 10"-->
        <!--          direction="cw"-->
        <!--          :texture="['#fff', '#F5F5F560']"-->
        <!--          :range="[0, 360]"-->
        <!--          :size="94"-->
        <!--          :ring-width="16"-->
        <!--          custom-img-class="rotate-270"-->
        <!--        >-->
        <!--          <div class="w-full h-full flex-center text-48 text-#fff num-font font-700 relative top-4 -left-4">-->
        <!--            {{ reportInfo.value.weight }}-->
        <!--          </div>-->
        <!--        </cx-progress-circle>-->
        <cx-progress-circle
          :position="reportInfo.value.weight / 10"
          direction="cw"
          :texture="['#fff', '#FB8181']"
          :range="[170, 10]"
          :size="170"
          :ring-width="14"
        >
          <div class="w-full h-full flex align-items-center flex-direction-column">
            <div class="text-[#E6E6E6] text-28 font-500 mt-40">账号权重</div>
            <div class="cfff fs-86 font-weight-700">{{ reportInfo.value.weight }}</div>
          </div>
        </cx-progress-circle>
      </div>
      <div class="cfff ml-60">
        <div class="flex items-center" @click="openIllustrate">
          <div class="fs-28">账号权重得分</div>
          <img src="@cdn?2f430764fe64" class="w-28 h-28" />
        </div>
        <div class="font-600 fs52 pt-6 pb-12">{{ evaluateText.evaluate }}</div>
        <!--        <div-->
        <!--          class="flex-1 h-42 flex-center leading-42 px-14 box-border rounded-8 fs20 ellipsis-1 bg-[rgba(255,255,255,0.27)]"-->
        <!--        >-->
        <!--          {{ evaluateText.text }}-->
        <!--        </div>-->
      </div>
    </div>
    <div class="pt-26 pl-24 pr-24 pb-24 bg-[#FFF1ED] rounded-16">
      <rich-text :nodes="userText" class="fs-26 c333"></rich-text>
      <div class="flex justify-content-center mt-24">
        <u-button
          type="primary"
          shape="circle"
          color="#FFFFFF"
          :custom-style="{
            width: '272rpx',
            height: '56rpx',
            fontWeight: 500,
            background: 'linear-gradient(263.69deg, #FF4744 4.02%, #FF8A54 54.98%)'
          }"
          @click="onOpenCode"
        >
          <img src="@cdn?0fc273bb57a4" class="w-16 h-16" />
          <span class="cfff fs20 ml-6">添加导师 1v1深度诊断</span>
        </u-button>
      </div>
    </div>
    <div class="w-full h-1 bg-[rgba(255,255,255,0.5)] my-36"></div>
    <div class="cfff flex-between">
      <div>
        <div class="fs22 opacity-70">粉丝总数</div>
        <div class="mt-4 font-500 fs28">{{ getNumberShow(reportInfo.base.follower_count) }}</div>
      </div>
      <div>
        <div class="fs22 opacity-70">作品总数</div>
        <div class="mt-4 font-500 fs28">{{ getNumberShow(reportInfo.base.aweme_count) }}</div>
      </div>
      <div>
        <div class="fs22 opacity-70">点赞总数</div>
        <div class="mt-4 font-500 fs28">{{ getNumberShow(reportInfo.base.favorite_count) }}</div>
      </div>
      <div>
        <div class="fs22 opacity-70">账号状态</div>
        <div class="mt-4 font-500 fs28">{{ reportInfo.base.status === 1 ? '健康' : '异常' }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow, round } from '@/utils/tools'
import CxProgressCircle from '@/pagesB/valuation/components/cx-progress-circle.vue'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'BaseInfo',
  components: { CxProgressCircle },
  props: {
    reportInfo: {
      type: Object,
      default: () => {
        return {
          value: {},
          base: {},
          product: {},
          ability: {},
          portrait: {},
          stats: {}
        }
      }
    }
  },
  data() {
    return {
      weightInfo: [
        { min: 0, max: 2.9, evaluate: '偏低', text: '可适当蹭热点话题哦~' },
        { min: 3, max: 4.9, evaluate: '中', text: '加油，继续保持~' },
        { min: 5, max: 6.9, evaluate: '高', text: '太棒了，账号潜力无限' },
        { min: 7, max: 10, evaluate: '优秀', text: '太棒了，账号流量非常好' }
      ]
    }
  },
  computed: {
    evaluateText() {
      const score = this.reportInfo.value.weight
      for (let i = 0; i < this.weightInfo.length; i++) {
        if (score >= this.weightInfo[i].min && score <= this.weightInfo[i].max) {
          return { evaluate: this.weightInfo[i].evaluate, text: this.weightInfo[i].text }
        }
      }
      return { evaluate: '', text: '' }
    },
    userText() {
      const n = this.reportInfo.value.weight
      if (n >= 1 && n < 2) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“＜200左右播放量”</span>，建议优化账号首页、统一视频风格来提升你的账号质量，为账号打上标签才有机会推给精准用户哦~`
      } else if (n >= 2 && n < 4) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“500-5000左右播放量”</span>，现阶段你的账号最重要是坚持日更，断更会给账号带来很大伤害，尽量发布原创高质量视频哦~`
      } else if (n >= 4 && n < 5) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“5000-1w左右播放量”</span>，可以参与最新话题活动、挑战、音乐，提高点赞、评论数，作品上热门的几率更大哦~`
      } else if (n >= 5 && n < 6) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“5w-10w左右播放量”</span>，下一个热门就是你！可以使用一些账号运营技巧和工具，帮助你更上一层楼。`
      } else if (n >= 6 && n < 7) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“20w-50w左右播放量”</span>，你的作品流量已经非常优秀，建议你在内容升级和流量投放上多参考一些专业的建议。`
      } else if (n >= 7 && n < 8) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“50w-100w左右播放量”</span>，你的作品流量已经非常优秀，建议你在内容升级和流量投放上多参考一些专业的建议。`
      } else if (n >= 8 && n < 9) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“100w-300w左右播放量”</span>，你就是热门！对于现在的你，账号矩阵能够帮助你快速提升收入，增加变现渠道。`
      } else if (n >= 9 && n <= 10) {
        return `<span class="font-weight-600">导师建议：</span>您的作品基础流量池在<span class="font-weight-600 text-[#FF5628]">“700w+左右播放量”</span>，你就是热门！对于现在的你，账号矩阵能够帮助你快速提升收入，增加变现渠道。`
      }
      return ''
    }
  },
  methods: {
    getNumberShow,
    round,
    openIllustrate() {
      this.$emit('openIllustrate', false)
    },
    onOpenCode() {
      reportWxEvent('valuationresultpage_click_deepdiagnosis')
      trackEvent('Valuationresultpage', 'Click', 'Deepdiagnosis')
      this.$emit('onOpenCode')
    }
  }
}
</script>
