<!-- 带货能力分析 -->
<template>
  <div
    class="mt-28 box-border bg-gradient-to-b from-[#FF3A3B] to-[#FF6D54] rounded-t-32 rounded-b-24 cfff overflow-hidden"
  >
    <div class="flex-between h-80">
      <div class="flex-1 flex-center h-full" :class="{ 'bg-[#80a2f8]': !isShowVideo }" @click="changeType(true)">
        <img src="@cdn?8adcb4802b77" class="w-36 h-36" />
        <div class="ml-16 font-600 fs28">视频</div>
      </div>
      <div class="flex-1 flex-center h-full" :class="{ 'bg-[#80a2f8]': isShowVideo }" @click="changeType(false)">
        <img src="@cdn?9fec041df423" class="w-36 h-36" />
        <div class="ml-16 font-600 fs28">直播</div>
      </div>
    </div>
    <div :class="{ gaussian: !isShared }">
      <div class="flex-between px-24 pt-32 pb-26 box-border">
        <div v-for="(item, index) in isShowVideo ? videoList : liveList" :key="index">
          <div class="fs22 opacity-70">{{ item.title }}</div>
          <div class="fs28 font-500 mt-6">{{ item.value || 0 }}</div>
        </div>
      </div>
      <div v-if="isHaveData" class="px-24 box-border pb-24 c666">
        <div class="w-full rounded-16 pb-40 px-24 box-border bg-gradient-to-br from-[#FFF1ED] to-[#FFFBF9]">
          <div class="box-border w-606 h-300 px-24 border-b-2 border-b-solid border-b-[#ebedf0] flex-between">
            <div class="pt-120">
              <cx-progress-circle
                :position="Number(useInfo.bringScore) / 10"
                direction="cw"
                :texture="[gredient, '#fff']"
                :range="[170, 10]"
                :size="170"
                :ring-width="14"
              >
                <div class="w-full h-full flex items-center flex-direction-column">
                  <div class="text-#666 text-28 font-500 mt-40">{{ useInfo.mainText }}</div>
                  <div class="flex items-baseline">
                    <div class="text-#333 text-60 num-font font-600">
                      {{ round(useInfo.bringScore, 1) }}
                    </div>
                    <div class="text-#333 font-400 text-24">/10</div>
                  </div>
                </div>
              </cx-progress-circle>
            </div>
            <div class="flex-1 flex-column-between items-center ml-24">
              <div class="flex-center">
                <div class="c666 fs24">人气指数</div>
                <div class="fs28 c333 font-500 num-font ml-16">
                  {{ round(useInfo.popularityScore, 1) }}
                </div>
              </div>
              <div class="flex-center mt-24">
                <div class="c666 fs24">营销指数</div>
                <div class="fs28 c333 font-500 num-font ml-16">
                  {{ round(useInfo.marketingScore, 1) }}
                </div>
              </div>
              <div class="flex-center mt-24">
                <div class="c666 fs24">转化指数</div>
                <div class="fs28 c333 font-500 num-font ml-16">
                  {{ round(useInfo.conversionScore, 1) }}
                </div>
              </div>
            </div>
          </div>
          <div class="fs24 mt-40">
            在<span class="font-500 cff5628">{{ useInfo.categoryName }}</span> 行业，该达人的
            <span class="font-500 cff5628">{{ useInfo.mainText }}为{{ round(useInfo.bringScore, 1) }}</span>
            ，超过同行业 <span class="font-500 cff5628">{{ useInfo.percent }}%</span>达人
          </div>
          <div class="fs24 mt-24">
            在影响{{ isShowVideo ? '视频' : '直播' }}带货力的因素中，该达人{{
              isShowVideo ? '视频' : '直播间'
            }}的{{ getText.name }}较高，{{ getText.text }}
          </div>
        </div>
      </div>
      <div v-else class="flex-col flex-center fs28 cfff pt-20 pb-100">
        <img src="@cdn?a33c99bceee9" class="w-258 h-258" />
        <div>
          {{ isShowVideo ? '暂无数据，免费领取高清原创素材创作吧~' : '暂无数据，盯对标账号第一时间发现爆品动态' }}
        </div>
        <div class="mt-18">
          <u-button
            v-if="isShowVideo"
            type="primary"
            shape="circle"
            color="#FFFFFF"
            :custom-style="{
              width: '192rpx',
              height: '64rpx',
              fontWeight: 500,
              color: '#FF634F',
              fontSize: '24rpx'
            }"
            @click="onClickOne"
          >
            立即领取
          </u-button>
          <u-button
            v-else
            type="primary"
            shape="circle"
            color="#FFFFFF"
            :custom-style="{
              width: '192rpx',
              height: '64rpx',
              fontWeight: 500,
              color: '#FF634F',
              fontSize: '24rpx'
            }"
            @click="onClickTwo"
          >
            立即盯对标
          </u-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow, round } from '@/utils/tools'
import CxProgressCircle from '@/pagesB/valuation/components/cx-progress-circle.vue'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'AbilityAnalysis',
  components: { CxProgressCircle },
  props: {
    isShared: {
      type: Boolean,
      default: false
    },
    ability: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isShowVideo: true,
      gredient: `
      <linearGradient id="paint0_linear_795_24456" x1="96.5" y1="25.5" x2="4.5" y2="120.5" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FF4643"/>
        <stop offset="1" stop-color="#FF8F54"/>
      </linearGradient>
     `
    }
  },
  computed: {
    getText() {
      const popularityNum = this.isShowVideo
        ? this.ability.aweme?.aweme_popularity_index.score
        : this.ability.live?.live_popularity_index.score
      const marketingNum = this.isShowVideo
        ? this.ability.aweme?.aweme_marketing_index.score
        : this.ability.live?.live_marketing_index.score
      const conversionNum = this.isShowVideo
        ? this.ability.aweme?.aweme_conversion_index.score
        : this.ability.live?.live_conversion_index.score
      const list = [
        { name: '人气指数', text: '基础获客能力较为突出', num: this.round(popularityNum, 1) },
        { name: '营销指数', text: '吸引用户观看和参与互动的能力较为突出', num: this.round(marketingNum, 1) },
        { name: '转化指数', text: '带货逼单能力较为突出', num: this.round(conversionNum, 1) }
      ]
      const max = list.reduce((prev, current) => {
        return prev.num > current.num ? prev : current
      })
      return max
    },
    isHaveData() {
      if (this.isShowVideo) {
        return this.ability.aweme?.aweme_bring_index.score > 0
      } else {
        return this.ability.live?.live_bring_index.score > 0
      }
    },
    useInfo() {
      if (this.isShowVideo) {
        const video = this.ability.aweme
        return {
          mainText: '视频带货力',
          bringScore: video?.aweme_bring_index.score || 0,
          popularityScore: video?.aweme_popularity_index.score || 0,
          marketingScore: video?.aweme_marketing_index.score || 0,
          conversionScore: video?.aweme_conversion_index.score || 0,
          categoryName: video?.aweme_bring_index.category_name,
          percent: video?.exceed_percent
        }
      } else {
        const live = this.ability.live
        return {
          mainText: '直播带货力',
          bringScore: live.live_bring_index.score || 0,
          popularityScore: live.live_popularity_index.score || 0,
          marketingScore: live.live_marketing_index.score || 0,
          conversionScore: live.live_conversion_index.score || 0,
          categoryName: live.live_bring_index.category_name,
          percent: live.exceed_percent
        }
      }
    },
    videoList() {
      const newVal = this.ability
      return [
        { title: '近30天视频数', value: this.getNumberShow(newVal.aweme?.product_aweme_count_30) },
        { title: '平均点赞数', value: newVal.aweme?.aweme_avg_digg_count_30 },
        { title: '平均销量', value: newVal.aweme?.aweme_avg_volume_30 },
        { title: '平均销售额', value: newVal.aweme?.aweme_avg_amount_30 }
      ]
    },
    liveList() {
      const newVal = this.ability
      return [
        { title: '近30天直播场次', value: this.getNumberShow(newVal.live?.live_count_30) },
        { title: '带货转化率', value: newVal.live?.live_bring_trans_ratio },
        { title: '场均销量', value: newVal.live?.live_avg_volume_30 },
        { title: '场均销售额', value: newVal.live?.live_avg_amount_30 }
      ]
    }
  },
  watch: {
    ability(newVal) {
      const videoNum = newVal.aweme.product_aweme_count_30
      const liveNum = newVal.live.live_count_30
      if (videoNum === 0 && liveNum !== 0) {
        this.changeType(false)
      }
    }
  },
  methods: {
    getNumberShow,
    round,
    changeType(isVideo = false) {
      this.isShowVideo = isVideo
    },
    onClickOne() {
      reportWxEvent('valuationresultpage_click_immediateclaim')
      trackEvent('Valuationresultpage', 'Click', 'Immediateclaim')
      uni.reLaunch({
        url: '/pages/materialLibrary/index'
      })
    },
    onClickTwo() {
      reportWxEvent('valuationresultpage_click_stareatthetargetimmediately')
      trackEvent('Valuationresultpage', 'Click', 'Stareatthetargetimmediately')
      uni.navigateTo({
        url: '/pagesB/ding/index'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.gaussian {
  pointer-events: none;
  filter: blur(8px);
}
</style>
