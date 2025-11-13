<template>
  <div v-if="isShowBox" class="details-card">
    <div
      v-if="hasPath(['service_items'], introInfo) ? introInfo.service_items.length !== 0 : true"
      class="mt4 flex align-items-center justify-content-space-between"
      @click="onPlatform"
    >
      <div class="flex align-items-center fs24 c333 overflow-hidden" style="white-space: nowrap">
        <div class="fs28 c999 mr34">保障</div>
        <!-- eslint-disable vue/no-use-v-if-with-v-for -->
        <div
          v-for="(item, index) in introInfo.service_items"
          v-if="item.title && index < 4"
          :key="index"
          class="fs28 lh100p flex-1"
        >
          <u--image
            v-if="index === 0"
            mode="heightFix"
            :src="item.icon"
            height="32rpx"
            width="32rpx"
            class="relative"
          ></u--image>
          <div v-else class="flex align-items-center ml12">
            <div
              v-if="index !== 1"
              class="bg-EB ml12 mr12"
              style="width: 4rpx; height: 4rpx; background: #d8d8d8; border-radius: 50%"
            ></div>
            {{ item.title }}
          </div>
        </div>
        <!-- eslint-enable -->
      </div>
      <u-icon name="arrow-right" color="#EBEBEB" size="28rpx"></u-icon>
    </div>
    <div v-if="dataInfo.free_sample_status === 2" class="flex align-items-center mt36">
      <div class="fs28 c999 mr34">领样</div>
      <div class="fs28 c333">
        近30天橱窗销量≥{{ hasPath(['free_sample_kol_sale'], dataInfo) ? dataInfo.free_sample_kol_sale : '--' }}
      </div>
    </div>
    <div v-if="introInfo.send_text" class="mt36 mb8 flex">
      <span class="fs28 c999 mr34">物流</span>
      <span class="ellipsis-2 fs28 c333 flex-1">{{ introInfo.send_text || '--' }}</span>
    </div>
    <div v-if="dataInfo.has_sxt" class="mt36 mb8 flex">
      <span class="fs28 c999 mr34">资质</span>
      <span class="ellipsis-2 fs28 c333 flex-1">具有短视频随心推资质</span>
    </div>
    <div v-if="dataInfo.promotion_end_time" class="mt36 mb8 flex">
      <span class="fs28 c999 mr34">活动</span>
      <span class="ellipsis-2 fs28 c333 flex-1">{{ activityInfoText }}</span>
    </div>
    <platform-support-popup
      ref="platformSupportPopup"
      title="平台保障"
      :service_items="introInfo.service_items"
    ></platform-support-popup>
    <activityTimeEndingPopup />
  </div>
</template>

<script>
import { hasPath } from 'ramda'
import PlatformSupportPopup from './platform-support-popup.vue'
import dayjs from 'dayjs'
import activityTimeEndingPopup from './popup/activity-time-ending-popup.vue'
export default {
  name: 'DetailSafe',
  components: { PlatformSupportPopup, activityTimeEndingPopup },
  props: {
    introInfo: {
      type: Object,
      default: () => {}
    },
    dataInfo: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    isShowBox() {
      const { introInfo, dataInfo } = this
      if (!introInfo?.service_items) {
        return false
      }
      return !(
        introInfo?.service_items.length === 0 &&
        !introInfo?.send_text &&
        dataInfo?.free_sample_status !== 2 &&
        !dataInfo?.has_sxt
      )
    },
    activityInfoText() {
      if (this.dataInfo.promotion_end_time) {
        const endTime = dayjs(this.dataInfo.promotion_end_time * 1000).format('YYYY-MM-DD')
        const howDayGo = dayjs(endTime).diff(dayjs(), 'day')
        console.log({ howDayGo })
        return `到期时间${endTime}，剩余${howDayGo + 1}天`
      }
      return ''
    }
  },
  methods: {
    onPlatform() {
      this.$refs.platformSupportPopup?.onOpen()
    },
    hasPath
  }
}
</script>

<style scoped></style>
