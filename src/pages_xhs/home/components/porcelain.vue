<template>
  <div v-if="activityList.length === 0"></div>
  <div v-else-if="activityList.length < 4" class="mb-25 px-20 flex box-border justify-between w-full gap-18">
    <div
      v-for="(item, index) in activityList"
      :key="index"
      :style="{
        width:
          item.image_type == 1
            ? '100%'
            : item.image_type == 2
            ? `calc(50% - ${((activityList.length - 1) * 18) / activityList.length}rpx)`
            : `calc(25% - ${((activityList.length - 1) * 18) / activityList.length}rpx)`
      }"
      class="h-200 flex-center overflow-hidden rounded-16 box-border flex-shrink-0"
      @click="onClickItem(item)"
    >
      <img :src="item.market_img" class="w-full h-full rounded-16" />
    </div>
  </div>
  <div v-else class="mb-18 px-20 flex box-border w-full gap-16 overflow-x-auto">
    <div
      v-for="(item, index) in activityList"
      :key="index"
      class="h-184 w-160 flex-center overflow-hidden rounded-16 box-border flex-shrink-0"
      @click="onClickItem(item)"
    >
      <img :src="item.market_img" class="w-full h-full rounded-16" />
    </div>
  </div>
</template>

<script>
import { getMainMiniActivity } from '@/services/module/xhs'
import { contains, pluck } from 'ramda'
import { ResourceLocationAction } from '@/utils/source-point/action'
import { SOURCE_POINT_HOME_SOURCE_BANNER } from '@/utils/source-point/const'
import { currentPageRoute, getQueryVariable, lastPageRoute, setUrlParams } from '@/utils/tools'
import { FROM_INDEX_COLUMN } from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import { cmmRoutes } from '@/routes'

export default {
  name: 'Porcelain',
  data() {
    return {
      activityList: [],
      imageTypeMap: new Map([
        [1, 100],
        [2, 50],
        [3, 25]
      ])
    }
  },
  mounted() {
    this.getActivityApi()
  },
  methods: {
    onClickItem(item) {
      ResourceLocationAction(SOURCE_POINT_HOME_SOURCE_BANNER)
      let { jump_link_mini, name } = item
      jump_link_mini = setUrlParams(jump_link_mini, 'from_index', FROM_INDEX_COLUMN)
      console.log({ jump_link_mini })
      reportWxEvent(`vajradistrictevent_click_${name}`)
      trackEvent(
        'ChipArea',
        'Click',
        '',
        JSON.stringify({
          ResourceId: FROM_INDEX_COLUMN,
          ResourceUrl: currentPageRoute(),
          ResourceReferUrl: lastPageRoute(),
          TextName: name
        })
      )
      if (jump_link_mini.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(jump_link_mini, 'WxappId'),
          path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
          }
        })
      } else if (jump_link_mini.includes('#小程序')) {
        wx.navigateToMiniProgram({
          shortLink: jump_link_mini
        })
      } else if (/^https?.+/.test(jump_link_mini)) {
        cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
      } else if (jump_link_mini.includes('switchTab')) {
        uni.reLaunch({
          url: jump_link_mini
        })
      } else {
        uni.navigateTo({
          url: jump_link_mini
        })
      }
    },
    async getActivityApi() {
      try {
        const {
          data: { data, errCode }
        } = await getMainMiniActivity()
        const list = data?.list.sort((a, b) => {
          return a.image_type - b.image_type
        })
        const j = list |> pluck('image_type') |> contains(1)
        const k = list |> pluck('image_type') |> contains(2)
        if (j || k) {
          let mark = 0
          let subIndex = 0
          for (let i = 0; i < list.length; i++) {
            let item = list[i]
            mark += this.imageTypeMap.get(item.image_type)
            if (mark >= 100) {
              subIndex = i
              break
            }
          }
          this.activityList = list.slice(0, subIndex + 1)
        } else {
          this.activityList = list
        }
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>
