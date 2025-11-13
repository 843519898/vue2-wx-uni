<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="477"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="lottery-popup">
      <img :src="imgSrc" @click.stop="onClick" />
    </div>
    <div class="flex justify-center pt-20">
      <img src="@cdn?89f0b63fee77" class="w-60 h-60" @click.stop="onClose" />
    </div>
  </u-popup>
</template>

<script>
import { queueManagement } from '@/utils/queue-management'
import { gls, sls } from '@/utils/storage'
import dayjs from 'dayjs'
import { preLoadImage, getQueryVariable, currentPageRoute, lastPageRoute } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { clone } from 'ramda'
import { trackEvent } from '@/common/event'
import { SOURCE_POINT_HOME_POPUP } from '@/utils/source-point/const'
import { ResourceLocationAction } from '@/utils/source-point/action'

export default {
  name: 'IndexRegularPopup',
  data() {
    return {
      show: false,
      imgSrc: '',
      indexInfo: {}
    }
  },
  methods: {
    onOpen(obj) {
      this.indexInfo = clone(obj[0])
      trackEvent(
        'Pop-upWindow',
        'View',
        '',
        JSON.stringify({
          ResourceId: SOURCE_POINT_HOME_POPUP,
          refer_url: currentPageRoute(),
          TextName: this.indexInfo?.name
        })
      )
      this.imgSrc = this.indexInfo.martet_img
      // this.realOpen()
      queueManagement.pushQueue([`IndexRegularPopupKEY${this.indexInfo?.id}`, this.realOpen, true])
    },
    onClick() {
      uni.showTabBar()
      ResourceLocationAction(SOURCE_POINT_HOME_POPUP)
      trackEvent(
        'Pop-upWindow',
        'Click',
        '',
        JSON.stringify({
          ResourceId: SOURCE_POINT_HOME_POPUP,
          ResourceUrl: currentPageRoute(),
          ResourceReferUrl: lastPageRoute()
        })
      )
      if (this.indexInfo?.product_id) {
        cmmRoutes.nav2_goods_detail(
          {
            product_id: this.indexInfo?.product_id,
            from_index: SOURCE_POINT_HOME_POPUP
          },
          {
            cover: ''
          }
        )
        this.onClose()
        return
      }
      const { jump_link_mini } = this.indexInfo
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
      this.onClose()
    },
    realOpen() {
      const { assert_begin_time, assert_end_time } = this.indexInfo
      const nowTime = Math.floor(dayjs().valueOf() / 1000)
      if (nowTime < assert_begin_time || nowTime > assert_end_time) {
        return
      }
      const nowDay = dayjs(`${new Date()}`).format('YYYY-MM-DD')
      if (gls(`PopupKEY${this.indexInfo?.id}`) && this.indexInfo.frequency === 2) {
        return
      }
      if (gls(`PopupKEY${this.indexInfo?.id}`) === nowDay && this.indexInfo.frequency === 1) {
        return
      }
      preLoadImage(this.imgSrc).then(() => {
        this.show = true
        sls(`PopupKEY${this.indexInfo?.id}`, this.indexInfo.frequency === 1 ? nowDay : true)
      })
    },
    onClose() {
      this.show = false
      queueManagement.shiftQueue(`IndexRegularPopupKEY${this.indexInfo?.id}`)
    }
  }
}
</script>

<style scoped lang="scss">
.lottery-popup {
  width: 636rpx;
  height: 800rpx;
  border-radius: 16px;

  & > img {
    width: 100%;
    height: 100%;
    border-radius: 16px;
  }
}
</style>
