<template>
  <div class="p-24 rounded-24 bg-f group mb-24" :class="{ 'is-see': isSee }" @click="$emit('click')">
    <!-- 顶部 -->
    <div class="">
      <div class="flex items-stretch">
        <cmm-avatar
          :src="item.cover"
          width="84rpx"
          height="84rpx"
          class="w-84 h-84 rounded-full"
          :class="{ 'opacity-50': item.member_delete_type === 1 }"
          alt=""
        />
        <div class="ml-32 flex flex-direction-column justify-content-space-between flex-1">
          <div class="flex align-items-center">
            <div
              class="text-#333 text-28 font-500 ellipsis-1"
              :class="{ 'text-#999': item.member_delete_type === 1 }"
            >
              {{ item.name }}
            </div>
            <span
              v-if="item.member_delete_type === 1"
              class="ml-8 inline-block w-76 h-36 bg-#F7F8FA rounded-4 flex-shrink-0 text-20 text-#86909C leading-36 text-center"
              >已离组</span
            >
            <span
              class="ml-8 text-24 text-#999 leading-44 flex-shrink-0"
              :class="{ 'text-#C9CDD4': item.member_delete_type === 1 }"
              >(账号绑定数：{{ getNumberShow(item.dy_bind_count) }})</span
            >
          </div>
          <div class="text-22 font-500 flex leading-40" :class="{ 'text-#C9CDD4': item.member_delete_type === 1 }">
            <!-- <div class="w-220">账号绑定数：{{ item.dy_bind_count }}</div> -->
            <div class="w-220">归属小组：{{ item.belong_group }}</div>
            <div v-if="item.member_bind_time" class="ml-48 font-400">
              加入时间：{{ removeChinese(item.member_bind_time) }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 底部 -->
    <div class="py-20">
      <u-line color="#EBEDF0" />
    </div>
    <div class="grid grid-cols-4 gap-20">
      <div>
        <div
          class="text-22"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#999': !item.member_delete_type }"
        >
          总销售额
        </div>
        <div
          class="num-font text-30 font-500 mt-2"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#202629': !item.member_delete_type }"
        >
          {{ getNumberShow(formatPenny(item.total_pay_amount, false)) }}
        </div>
      </div>
      <div>
        <div
          class="text-22"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#999': !item.member_delete_type }"
        >
          总订单数
        </div>
        <div
          class="num-font text-30 font-500 mt-2"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#202629': !item.member_delete_type }"
        >
          {{ getNumberShow(item.order_cnt) }}
        </div>
      </div>
      <div>
        <div
          class="text-22"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#999': !item.member_delete_type }"
        >
          预估佣金
        </div>
        <div
          class="num-font text-30 font-500 mt-2"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#202629': !item.member_delete_type }"
        >
          {{ getNumberShow(formatPenny(item.estimated_total_commission, false)) }}
        </div>
      </div>
      <div>
        <div
          class="text-22 text-nowrap"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#999': !item.member_delete_type }"
        >
          净佣金
        </div>
        <div
          class="num-font text-30 font-500 mt-2"
          :class="{ 'text-#C9CDD4': item.member_delete_type === 1, 'text-#202629': !item.member_delete_type }"
        >
          {{ getNumberShow(formatPenny(item.efc_estimated_commission, false)) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit } from '../enum'
import { getNumberShow, formatPenny, removeChinese } from '@/utils/tools.js'
import CmmAvatar from '@/pagesB/components/common/cmm-avatar.vue'
export default {
  components: {
    CmmAvatar
  },
  props: {
    item: {
      default: () => {},
      type: Object
    }
  },
  data() {
    return {
      isSee: true
    }
  },
  methods: {
    amountNumSplit,
    getNumberShow,
    formatPenny,
    removeChinese
  }
}
</script>

<style lang="scss" scoped></style>
