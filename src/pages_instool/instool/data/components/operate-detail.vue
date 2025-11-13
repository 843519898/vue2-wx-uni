<template>
  <view>
    <view class="flex align-items-center c666 fs24 bgf9 pl16 pr16" style="height: 80rpx">
      <span
        v-for="(item, index) in tableHeader"
        :key="index"
        :style="'width: ' + item.width + ';text-align: ' + item.align"
        >{{ item.name }}</span
      >
    </view>
    <view
      v-for="(item, index) in tableBodyList"
      :key="index"
      class="flex align-items-center c666 fs24 pl16 pr16"
      style="height: 80rpx"
      :class="{ bgf9: index % 2 == 1 }"
    >
      <view class="ellipsis" style="width: 25%">{{ item.nickname }}</view>
      <view style="width: 35%">{{ formatTime(item.created_at) }}</view>
      <view style="width: 30%; text-align: center">{{ actionName(item) }}</view>
      <view style="width: 10%; color: #ff5110; text-align: center" @click="onClickDetail(item)">详情</view>
    </view>
  </view>
</template>

<script>
import { formatTime } from '@/utils/tools'

export default {
  props: {
    tableBodyList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      tableHeader: [
        { name: '达人昵称', width: '25%', align: 'left' },
        { name: '最早查看时间', width: '35%', align: 'left' },
        { name: '互动动作', width: '30%', align: 'center' },
        { name: '操作', width: '10%', align: 'center' }
      ]
    }
  },
  methods: {
    onClickDetail(item) {
      this.$emit('onClickDetail', item)
    },
    actionName({ action, related_type }) {
      let str = '查看商品详情'
      if (action == 1) {
        str = related_type === 1 ? '查看商品详情' : '查看货盘'
      } else if (action == 2) {
        str = '添加橱窗'
      } else if (action == 3) {
        str = '复制链接'
      } else if (action == 4) {
        str = '免费领样'
      } else if (action == 5) {
        str = '收藏'
      } else if (action == 6) {
        str = '分享赚'
      } else if (action == 7) {
        str = '成本购样'
      }
      return str
    },
    formatTime
  }
}
</script>

<style scoped lang="scss">
.bgf9 {
  background: #f9f9f9;
}
</style>
