<template>
  <view class="w100p flex bg-f pt20 pb20 pl20 pr20 br24 mb24">
    <img class="imageBox br50p" :src="item.avatar" />
    <view class="flex-1 ml20">
      <view class="fs28 c333 ellipsis-1 font-weight-600 flex justify-content-space-between">
        <span>{{ item.nickname }}</span>
        <span v-if="author_id !== check_author_id" class="c999">{{ item.check_nickname }}</span>
      </view>
      <view class="fs24 c999 mt16">邀请时间：{{ formatTime(item.created_at, 'YYYY-MM-DD HH:mm:ss') }}</view>
      <view v-if="invitedType === 1" class="fs24 c999 mt8"
        >查看时间：{{ formatTime(item.look_time, 'YYYY-MM-DD HH:mm:ss') }}</view
      >
      <view v-if="invitedType === 1" class="fs24 c999 mt8"
        >确认时间：{{ formatTime(item.check_time, 'YYYY-MM-DD HH:mm:ss') }}</view
      >
    </view>
  </view>
</template>

<script>
import { formatTime } from '@/utils/tools'

export default {
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    invitedType: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {}
  },
  methods: {
    formatTime
  }
}
</script>

<style scoped lang="scss">
.imageBox {
  width: 100rpx;
  height: 100rpx;
}
</style>
