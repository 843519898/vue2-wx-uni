<template>
  <view class="w100p flex bg-f pt20 pb20 pl20 pr20 br24 mb24 box-sizing-border-box" @click="goCheckMaster(0)">
    <view v-if="type === 2">
      <img v-if="item.pallet_type === 1" class="imageBox br16" src="@cdn?9795f8083494" />
      <img v-else-if="item.pallet_type === 2" class="imageBox br16" src="@cdn?cec946c4577b" />
      <img v-else-if="item.pallet_type === 3" class="imageBox br16" src="@cdn?cc3a61f2fa13" />
    </view>
    <view v-else-if="type === 1">
      <img class="imageBox br16" :src="item.product_pic" />
    </view>
    <view class="flex-1 ml20 flex flex-direction-column justify-content-space-between">
      <view>
        <view v-if="type === 2" class="flex align-items-start justify-content-space-between">
          <view class="fs28 c333 ellipsis-2">
            <span v-if="item.pallet_type === 1">默认方向</span>
            <span v-else-if="item.pallet_type === 2">自定义方向</span>
            <span v-else-if="item.pallet_type === 3">人工组</span>
            <span>货盘ID{{ item.pallet_id }}</span>
            <span v-if="item.pallet_name">_{{ item.pallet_name }}</span>
          </view>
          <view
            v-if="item.pallet_type === 3"
            class="fs20 cff5110 bg-fff6f3 pt2 pb2 pl8 pr8 br4 mt2"
            style="min-width: 120rpx"
          >
            推荐商品{{ item.product_cnt }}
          </view>
        </view>
        <view v-if="type === 1" class="fs28 c333 ellipsis-2">{{ item.product_name }}</view>
        <view class="fs24 c999"
          >{{ type === 1 ? item.created_at : formatTime(item.created_at, 'YYYY-MM-DD HH:mm:ss') }} 推荐</view
        >
      </view>
      <view class="flex">
        <view class="fs24">
          查看达人数<span class="fs28 cff5110 ml8 font-weight-600">{{ item.visited_author_cnt }}</span>
        </view>
        <view class="fs24 ml68" @click.stop="goCheckMaster(1)">
          操作日志数<span class="fs28 cff5110 ml8 font-weight-600">{{ item.rv }}</span>
        </view>
      </view>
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
    type: {
      type: Number,
      default: 2
    }
  },
  data() {
    return {}
  },
  methods: {
    goCheckMaster(currentTabs) {
      let tempObj = {
        currentTabs,
        item: this.item
      }
      this.$emit('goCheckMaster', tempObj)
    },
    formatTime
  }
}
</script>

<style scoped lang="scss">
.imageBox {
  width: 200rpx;
  height: 200rpx;
}

.bg-fff6f3 {
  background: #fff6f3;
}
</style>
