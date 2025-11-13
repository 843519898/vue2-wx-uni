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
            <span class="ml-8 text-24 text-#999 leading-44">(粉丝数：{{ getNumberShow(item.fans_cnt) }})</span>
          </div>
          <div
            class="text-24 leading-36 mt-4"
            :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#666'"
          >
            <!-- <span v-if="!isTeamPersonal">粉丝数：{{ getNumberShow(item.fans_cnt) }}</span> -->
            <span v-if="isTeam">运营人：{{ item.dy_remark }}</span>
            <span v-if="item.account_bind_time" :class="[isTeam ? 'ml-48' : '']"
              >加入时间：{{ removeChinese(item.account_bind_time) }}</span
            >
          </div>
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
          净佣金
        </div>
        <div
          class="num-font font-500 mt-2 text-30"
          :class="item.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#202629'"
        >
          {{ getNumberShow(formatPenny(item.efc_estimated_commission, false)) }}
        </div>
      </div>
    </div>
    <div v-if="showStoreTip" class="store-tip px-16 pt-24 pb-12 mt-2">
      <div class="flex justify-between items-center">
        <div class="flex items-center text-24 text-#4E5969">
          <img src="@cdn?944fb334e19a" class="w-48 h-48" alt="" />
          <span class="font-500 text-28 text-#FF5628 ml-8 mr-4">{{ storeInfo.can_change_cx_count }}</span>
          <span class="leading-40">个商品可升级，预计赚</span>
          <span class="font-500 text-28 text-#FF5628 ml-4">
            ¥{{
              storeInfo.total_increase_commission > 999
                ? '999+'
                : getNumberShow(storeInfo.total_increase_commission)
            }}</span
          >
        </div>
        <div
          class="px-20 py-4 rounded-80 text-24 font-500 text-white bg-#FF5628"
          @click.stop="handleUpgradeCommision"
        >
          <div class="leading-40">一键升级</div>
        </div>
      </div>
    </div>
    <AutoUpgradeCommissionPopup ref="autoUpgradeCommissionPopupRef" />
  </div>
</template>

<script>
import { amountNumSplit, saleChainRatio, nicknameReplace, avatarReplace } from '../enum'
import { getNumberShow, formatPenny, removeChinese } from '@/utils/tools.js'
import CmmAvatar from '@/pagesB/components/common/cmm-avatar.vue'
import PersonalMenuPermissions from '../personal-menu-permissions.js'
import { addStoreChangeAuthorV3 } from '@/services/module/store'
import { SOURCE_ORDER_HIGH_COMMISSION_GOODS } from '@/utils/const/add-source'
import AutoUpgradeCommissionPopup from '@/pages/index/components/auto-upgrade-commission-popup.vue'

export default {
  components: {
    AutoUpgradeCommissionPopup
  },
  mixins: [PersonalMenuPermissions],
  props: {
    item: {
      CmmAvatardefault: () => {},
      type: Object
    },
    storeInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isSee: true
    }
  },
  computed: {
    showStoreTip() {
      return this.storeInfo?.can_change_cx_count > 0
    }
  },
  methods: {
    amountNumSplit,
    getNumberShow,
    formatPenny,
    saleChainRatio,
    nicknameReplace,
    avatarReplace,
    removeChinese,
    async handleUpgradeCommision() {
      try {
        uni.showLoading()
        const {
          data: { data, errCode, errMsg }
        } = await addStoreChangeAuthorV3({
          add_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
          from_index: 0,
          all: true,
          access_ids: [this.item.access_id]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.hideLoading()
        this.$nextTick(() => {
          this.$refs?.autoUpgradeCommissionPopupRef.open()
        })
        this.showNotice = false
        this.$emit('onResetData')
      } catch (e) {
        console.log('e', e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.store-tip {
  background: url('~@cdn?8a843d952fb4') no-repeat;
  background-size: 100% 100%;
}
</style>
