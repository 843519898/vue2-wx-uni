<template>
  <div class="bg-[#F8F9FA] safe-area-padding" style="min-height: 100vh">
    <div :style="{ height: statusBar }" class="bg-f"></div>
    <div :style="{ height: customBar }" class="flex align-items-center pl40 bg-f">
      <img src="@cdn?4e97513c0530" class="w-15 h-28 mr110" @click="onGoBack" />
      <div
        v-for="(item, index) in tabs"
        :key="index"
        :class="['fs32 mr32', type === index ? 'c333 font-weight-500' : 'c999']"
        @click="onClickTabs(index)"
      >
        {{ item }}
      </div>
    </div>
    <div>
      <div
        v-for="(item, index) in activityList"
        :key="index"
        class="flex-center mt24"
        @click="onClickActivity(item)"
      >
        <img :src="solveCdnImgUrlResize(710, item.img)" class="w-710 h-290 br12" />
      </div>
      <no-data-com v-if="activityList.length === 0 && loadStatus === 'nomore'"></no-data-com>
      <u-loadmore
        v-else
        :margin-top="24"
        :status="loadStatus"
        icon-color="#FF7752"
        @loadmore="addRandomData"
      ></u-loadmore>
    </div>
  </div>
</template>
<script>
import Vue from 'vue'
import { getActivityCenter } from '../../services/module/advertisement'
import { concat } from 'ramda'
import { getQueryVariable } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { reportWxEvent, trackEvent } from '../../common/event'
import { convertCdnImageUrl, solveCdnImgUrlResize } from '../../utils/tools'

export default {
  data() {
    return {
      statusBar: Vue.prototype.statusBar + 'px',
      customBar: Vue.prototype.customBar + 'px',
      tabs: ['即将开始', '进行中', '已结束'],
      type: 1,
      page_info: {
        page: 1,
        size: 10,
        total_page: 0
      },
      loadStatus: 'loadmore',
      activityList: []
    }
  },
  onLoad() {
    this.getActivityList()
    reportWxEvent('activitycenter_view')
    trackEvent('ActivityCenter', 'View')
  },
  onReachBottom() {
    if (this.page_info.page > this.page_info.total_page) {
      return
    }
    this.getActivityList()
  },
  methods: {
    solveCdnImgUrlResize,
    convertCdnImageUrl,
    async getActivityList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode }
        } = await getActivityCenter({
          type: this.type + 1,
          ...this.page_info
        })
        this.page_info = data?.page_info
        this.activityList = data?.list |> concat(this.activityList)
      } catch (e) {
        console.log(e)
      } finally {
        if (this.page_info.page >= this.page_info.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.page_info.page++
      }
    },
    onClickTabs(index) {
      if (this.type === index) return
      this.type = index
      this.onResetList()
      reportWxEvent('activitycenter_click_activitybanner')
      trackEvent('ActivityCenter', 'Click', 'Activitybanner', this.tabs[index])
    },
    addRandomData() {
      this.getActivityList()
    },
    onResetList() {
      this.page_info = {
        page: 1,
        size: 10,
        total_page: 0
      }
      this.activityList = []
      this.getActivityList()
    },
    onClickActivity({ link }) {
      if (link.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(link, 'WxappId'),
          path: link.split('&WxappId')[0] ?? link,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
          }
        })
      } else if (link.includes('#小程序')) {
        wx.navigateToMiniProgram({
          shortLink: link
        })
      } else if (/^https?.+/.test(link)) {
        cmmRoutes.nav2_goods_commontMore({ url: link })
      } else if (link.includes('switchTab')) {
        uni.reLaunch({
          url: link
        })
      } else {
        uni.navigateTo({
          url: link
        })
      }
    },
    onGoBack() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    }
  }
}
</script>
<style scoped lang="scss"></style>
