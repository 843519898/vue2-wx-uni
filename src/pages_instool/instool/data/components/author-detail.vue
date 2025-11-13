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
      <view class="ellipsis" style="width: 30%">{{ item.nickname }}</view>
      <view style="width: 40%">{{ formatTime(item.created_at) }}</view>
      <view style="width: 15%; color: #ff5110; text-align: center" @click="onClickGoodsNum(item)">{{
        item.product_cnt
      }}</view>
      <view style="width: 15%; color: #ff5110; text-align: right" @click="onClickCheck(item.nickname)">查看</view>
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
        { name: '达人昵称', width: '30%', align: 'left' },
        { name: '最早查看时间', width: '35%', align: 'left' },
        { name: '推品数', width: '20%', align: 'right' },
        { name: '操作', width: '15%', align: 'right' }
      ]
    }
  },
  created() {
    console.log(this.tableBodyList)
  },
  methods: {
    onClickGoodsNum(item) {
      if (item.product_cnt == 0) {
        uni.showToast({ title: '用户未授权或没有找到合适商品推荐', icon: 'none' })
        return
      }
      this.$emit('onClickGoodsNum', item)
    },
    onClickCheck(nickname) {
      this.$emit('onClickCheck', nickname)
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
