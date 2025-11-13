<template>
  <div v-if="introInfo.send_text" class="details-card">
    <div class="flex items-center">
      <div class="fs28 c999 mr34 w-112 text-right">物流信息</div>
      <span class="ellipsis-2 fs28 c333 flex-1">{{ introInfo.send_text || '--' }}</span>
    </div>
    <div v-if="dataInfo.promotion_end_time" class="mt32 flex items-center">
      <div class="fs28 c999 mr34 w-112 text-right">活动时间</div>
      <span class="ellipsis-2 fs28 c333 flex-1">{{ activityInfoText }}</span>
    </div>
  </div>
</template>

<script>
import dayjs from 'dayjs'
export default {
  name: 'DetailSafe',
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
    activityInfoText() {
      const endTime = this.dataInfo.promotion_end_time
      if (endTime) {
        const howDayGo = dayjs(endTime).diff(dayjs(), 'day')
        return `${endTime}，剩余${howDayGo + 1}天`
      }
      return ''
    }
  },
  methods: {}
}
</script>

<style scoped></style>
