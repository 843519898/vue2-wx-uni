<template>
  <div class="p-24 rounded-24 bg-f group mb-24" :class="{ 'is-see': isSee }" @click="$emit('click')">
    <div class="flex justify-content-space-between align-items-center">
      <div class="flex align-items-center flex-1 mr-40">
        <cmm-avatar
          :src="avatarReplace(item.productView, item.author_avatar)"
          class="w-84 h-84 rounded-full"
          width="84rpx"
          height="84rpx"
          alt=""
        />
        <div class="ml-16">
          <div class="flex align-items-center">
            <div
              class="text-28 leading-44 font-500 ellipsis-1"
              :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#333'"
            >
              {{ nicknameReplace(item.productView, item.author_account) }}
            </div>
            <span
              v-if="item.author_delete_type === 1"
              class="ml-8 inline-block w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center"
              >已删除</span
            >
          </div>
          <!--          <div-->
          <!--            class="text-24 leading-36 mt-4"-->
          <!--            :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#666'"-->
          <!--          >-->
          <!--            <span>粉丝数：{{ getNumberShow(item.fans_cnt) }}</span>-->
          <!--            <span v-if="isTeam" class="ml-48">运营人： {{ item.dy_remark }}</span>-->
          <!--          </div>-->
        </div>
      </div>
      <img
        v-show="!item.productView"
        src="@cdn?75bfef889458"
        class="w-36 h-36"
        @click.stop="$emit('setViewBoolemWidthField', 'productView', !item.productView)"
      />
      <img
        v-show="item.productView"
        src="@cdn?4c7eea51b0b0"
        class="w-36 h-36"
        @click.stop="$emit('setViewBoolemWidthField', 'productView', !item.productView)"
      />
    </div>
    <div class="py-20">
      <u-line color="#EBEDF0" />
    </div>
    <div class="grid grid-cols-4 gap-20">
      <div>
        <div :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#999'" class="text-22">总销售额</div>
        <div
          class="num-font text-30 font-500 mt-2 text-30"
          :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#202629'"
        >
          {{ getNumberShow(formatPenny(item.total_pay_amount, false)) }}
        </div>
        <div class="flex align-items-center ml-4">
          <div :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#999'" class="text-20 leading-20">
            环比
          </div>
          <div
            class="text-18 leading-18"
            :style="{
              color: item.author_delete_type === 1 ? '#C9CDD4' : saleChainRatio(item.total_pay_amount_ratio).color
            }"
          >
            {{ saleChainRatio(item.total_pay_amount_ratio).text }}
          </div>
        </div>
      </div>
      <div>
        <div :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#999'" class="text-22">总订单数</div>
        <div
          class="num-font font-500 mt-2 text-30"
          :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#202629'"
        >
          {{ getNumberShow(item.order_cnt) }}
        </div>
      </div>
      <div>
        <div :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#999'" class="text-22">预估佣金</div>
        <div
          class="num-font font-500 mt-2 text-30"
          :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#202629'"
        >
          {{ getNumberShow(formatPenny(item.estimated_total_commission, false)) }}
        </div>
      </div>
      <div>
        <div
          :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#999'"
          class="text-22 whitespace-nowrap"
        >
          有效佣金（扣）
        </div>
        <div
          class="num-font font-500 mt-2 text-30"
          :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#202629'"
        >
          {{ getNumberShow(formatPenny(item.efc_estimated_commission, false)) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, saleChainRatio, nicknameReplace, avatarReplace } from '../enum'
import { getNumberShow, formatPenny } from '@/utils/tools.js'
import CmmAvatar from '@/pages_earnings/components/common/cmm-avatar.vue'
import PersonalMenuPermissions from '../personal-menu-permissions.js'

export default {
  mixins: [PersonalMenuPermissions],
  props: {
    item: {
      CmmAvatardefault: () => {},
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
    saleChainRatio,
    nicknameReplace,
    avatarReplace
  }
}
</script>

<style lang="scss" scoped></style>
