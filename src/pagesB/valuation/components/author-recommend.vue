<!-- 对标达人推荐 -->
<template>
  <div class="w-full mt-28 py-36 rounded-24 bg-gradient-to-b from-[#FF3A3B] to-[#FF6D54]">
    <scroll-view :scroll-x="true">
      <div class="flex">
        <div class="min-w-24 h-2"></div>
        <div v-for="(item, index) in recommendList" :key="index" class="mr-24">
          <div class="w-248 h-266 p-24 text-center rounded-16 bg-[#fff2ee] box-border">
            <img :src="item.avatar | cdnImgResize(80)" class="w-80 h-80 rounded-1/2" />
            <div class="font-500 fs24 c202629 ellipsis-1">{{ item.nickname }}</div>
            <div class="fs22 c999">粉丝量：{{ getNumberShow(item.follower_count) }}</div>
            <div class="w-full flex-center mt-18 fs22">
              <div
                v-if="!item.is_subscribe"
                class="w-116 h-52 flex-center rounded-52 bg-gradient-to-r from-[#FF8A54] to-[#FF4744]"
                @click="followAuthor(item)"
              >
                <span class="cfff fs22 font-500">关注</span>
              </div>
              <div
                v-else
                class="w-116 h-52 flex-center rounded-52 bg-#fff box-border border-2 border-solid border-[#ededed]"
                @click="cancelFollowAuthor(item)"
              >
                <span class="c666 fs22 font-500">已关注</span>
              </div>
            </div>
          </div>
        </div>
        <div class="min-w-2 h-2"></div>
      </div>
    </scroll-view>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { recommendAuthor, subscribeAuthor, deleteAuthor } from '@/services/module/see-hot-goods'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'AuthorRecommend',
  data() {
    return {
      recommendList: []
    }
  },
  mounted() {
    this.getRecommendAuthor()
  },
  methods: {
    // 推荐达人列表
    async getRecommendAuthor() {
      const {
        data: { data, errCode }
      } = await recommendAuthor()
      if (!errCode) {
        this.recommendList = data.slice(0, 5) || []
      }
    },
    // 关注达人
    async followAuthor(item) {
      reportWxEvent('valuationresultpage_click_followthetalent')
      trackEvent('Valuationresultpage', 'Click', 'Followthetalent')
      const {
        data: { data, errCode, errMsg }
      } = await subscribeAuthor({
        author_id: item.author_id
      })
      if (errCode !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      item.is_subscribe = true
      uni.showToast({ title: '关注成功', icon: 'none' })
    },
    // 取消关注达人
    async cancelFollowAuthor(item) {
      const {
        data: { data, errCode, errMsg }
      } = await deleteAuthor({
        author_id: item.author_id
      })
      if (errCode !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      item.is_subscribe = false
      uni.showToast({ title: '取消关注成功', icon: 'none' })
    },
    getNumberShow
  }
}
</script>
