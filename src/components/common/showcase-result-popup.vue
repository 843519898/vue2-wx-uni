<template>
  <u-popup
    :show="show"
    round="24rpx"
    mode="center"
    :close-on-click-overlay="true"
    bg-color="transparent"
    @close="close"
  >
    <div class="w-682 bg-f br24 relative">
      <div class="flex-center">
        <img src="@cdn?b1acd2f33a24" class="w-200 h-200" style="margin-top: -80rpx" />
      </div>
      <div class="flex justify-content-center c333 fs44 font-weight-600">加橱窗成功！</div>
      <div class="c333 fs32 mt-8 flex-center">已为您检测橱窗可替换高佣</div>
      <div v-if="isRelease" class="flex-center">
        <div class="fs32 flex-center fs28 c333 mt-20 bg-[#FFF7F5] w-578 h-180 br12 pl26 pr26">
          <span class="text-align-center">
            您橱窗中<span class="text-[#FF5628] font-weight-600 fs36 ml10 mr10">{{
              douDetailInfo.can_improve_product_count
            }}</span
            >款商品可换更高佣金， 预估多赚佣金
            <span class="text-[#FF5628] font-weight-600 fs36 ml10 mr10"
              >¥{{ douDetailInfo.total_increase_commission }}</span
            >
          </span>
        </div>
      </div>
      <div class="flex justify-content-space-between mt-60 pl30 pr30">
        <u-button
          type="primary"
          color="#ffffff"
          :custom-style="{
            width: '276rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            fontWeight: '600',
            color: '#FF5628',
            border: '2rpx solid #FF5628'
          }"
          @click="show = false"
          >我知道了</u-button
        >
        <u-button
          type="primary"
          color="#FF5628"
          :custom-style="{
            width: '276rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            fontWeight: '600'
          }"
          @click="onAddLink"
          >立即换高佣</u-button
        >
      </div>
      <div class="flex justify-content-center mt40 mb32">
        <u-checkbox-group v-model="checked" @change="checkChange">
          <u-checkbox
            shape="circle"
            active-color="#FF7344"
            label-size="24rpx"
            class="c333"
            label="今日不再提醒"
            name="date"
          ></u-checkbox>
        </u-checkbox-group>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { rls, sls } from '@/utils/storage'
import dayjs from 'dayjs'
import { map, reduce } from 'ramda'
import { it } from 'partial-application.macro'
import { cmmRoutes } from '../../routes'
import { reportWxEvent, trackEvent } from '../../common/event'
import { isRelease } from '@/utils/env'

export default {
  data() {
    return {
      isRelease,
      show: false,
      checked: [],
      length: 0,
      access_id: '',
      douDetailInfo: {}
    }
  },
  methods: {
    onOpen(l = {}, access_id) {
      this.douDetailInfo = l
      this.access_id = access_id
      this.show = true
      uni.hideTabBar()
      // if (l) {
      //   this.length =
      //     l
      //     |> map(it.total)
      //     |> reduce(function (a, b) {
      //       return a + b
      //     }, 0)
      // }
    },
    close() {
      this.show = false
      uni.showTabBar()
    },
    onAddLink() {
      reportWxEvent('addshowcasesuccessfullypop_click_immediatelyswitchtocommission')
      trackEvent('Addshowcasesuccessfullypop', 'Click', 'Immediatelyswitchtocommission')
      uni.navigateTo({
        url: `/pagesA/displayWindow/newIndex?isAllSelectGoods=true`
      })
      this.close()
    },
    checkChange(v) {
      const date = dayjs().format('YYYY-MM-DD')
      if (v.length > 0) {
        sls('smartShowcase', date)
      } else {
        rls('smartShowcase')
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
