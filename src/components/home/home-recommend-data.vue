<template>
  <div class="px-24 pt4 pb-4 flex-between">
    <div class="flex align-items-center">
      <div class="c333 font-weight-600 fs30">蝉选推荐</div>
    </div>
    <div v-if="recentDataList.length > 0" class="flex-1">
      <swiper vertical autoplay circular :interval="3000" style="height: 42rpx">
        <swiper-item v-for="(item, index) in recentDataList" :key="index">
          <div class="flex align-items-center justify-content-end fs20" style="height: 42rpx">
            <span class="font-weight-400 c666 fs20">近1小时{{ item.text }}</span>
            <span class="font-weight-500 c333 ml8 fs26 num-font">{{ getNumberShow(item.data) }}</span>
          </div>
        </swiper-item>
      </swiper>
    </div>
  </div>
</template>

<script>
import { getRecentStats } from '@/services/module/column'
import { getNumberShow } from '@/utils/tools'
import { isRelease } from '@/utils/env'

export default {
  name: 'HomeRecommendData',
  data() {
    return {
      isRelease,
      recentDataList: [],
      topStyleBg: 'linear-gradient(to bottom, #fbfbfb, #f9f9f9)'
    }
  },
  mounted() {
    this.getRecentData()
  },
  methods: {
    // 获取近1小时的数据
    async getRecentData() {
      try {
        const {
          data: { data, errMsg, errCode }
        } = await getRecentStats()
        if (errCode != 0) {
          return
        }
        this.recentDataList = [
          { text: '出单达人', data: data?.author_count || 0 },
          { text: '出单数', data: data?.order_count || 0 }
        ]
      } catch (e) {
        console.log(e)
      }
    },
    onScroll(top) {
      let colorNum = Math.floor(top.scrollTop / 56)
      let color = (colorNum >= 6 ? 6 : colorNum) + 249
      this.topStyleBg = `rgb(${color}, ${color}, ${color})`
    },
    getNumberShow
  }
}
</script>

<style lang="scss" scoped></style>
