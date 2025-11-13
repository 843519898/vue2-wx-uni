<template>
  <div class="relative flex align-items-center">
    <cx-tabs
      :list="list"
      :current="current"
      :active-style="{ fontSize: '44rpx', color: '#fff', fontWeight: 600 }"
      :inactive-style="{ fontSize: '32rpx', color: 'rgba(255, 255, 255, 0.60)', fontWeight: 400 }"
      @change="change"
    ></cx-tabs>
    <div v-if="current === 1">
      <u-icon v-if="walletPopupFlag" name="arrow-up" color="#fff" size="16" @click="closeWalletPopup"></u-icon>
      <u-icon v-else name="arrow-down" color="#fff" size="16" @click="openWalletPopup"></u-icon>
    </div>
    <order-down-select
      ref="walletPopup"
      :is-fixed="true"
      :top="tabbarHeight + statusHeight - 4 + 'px'"
      :select-list="walletList"
      class="fixed top-0 left-0 w-100vw"
      @onSelect="confirmChangeWallet"
      @change="walletRefChange"
    />
  </div>
</template>

<script>
import Vue from 'vue'
import CxTabs from '../../components/common/cx-tabs'
import OrderDownSelect from '@/pagesB/components/order/order-down-select.vue'
import { trackEvent } from '@/common/event'
import { sls } from '@/utils/storage.js'
import { clone } from 'ramda'
export default {
  components: {
    CxTabs,
    OrderDownSelect
  },
  data() {
    return {
      tabbarHeight: Vue.prototype.customBar,
      statusHeight: Vue.prototype.statusBar,
      // 分享赚使用参数
      list: [
        {
          name: '收益'
        },
        {
          name: '抖客'
        }
      ],
      current: 0,
      walletPopupFlag: false,
      walletPopup: false,
      walletType: '',
      walletList: [
        { name: '蝉选钱包', id: '' },
        { name: '抖客钱包', id: 'pangolin_wallet' }
      ]
    }
  },
  methods: {
    walletRefChange(v) {
      this.walletPopupFlag = v
    },
    closeWalletPopup() {
      this.$refs.walletPopup.close()
    },
    openWalletPopup() {
      this.$refs.walletPopup.open()
    },
    confirmChangeWallet(item) {
      const id = item.id
      this.walletType = id
      sls('currentWalletType', id)
      this.$refs.walletPopup.close()
      this.$emit('changeWallet', id)
      // this.$nextTick(() => {
      //   this.$refs.orderShareMakeRef.changeWalletType()
      // })
    },
    change({ index }) {
      const tempIndex = clone(this.current)

      this.current = index
      this.$refs.walletPopup.close()
      this.$emit('changeTab', index)
      if (this.current === 0) {
        trackEvent('IncomeShopWindow', 'Click', 'LookShopWindowData')
        // this.$nextTick(() => {
        //   this.$refs.orderQueryRef.initPopupId()
        // })
      }
      if (this.current === 1) {
        trackEvent('IncomeShareEarning', 'Click', 'LookShareEarningData')
        if (this.current === tempIndex) {
          this.walletPopupFlag ? this.closeWalletPopup() : this.openWalletPopup()
        }
        this.$nextTick(() => {
          this.$refs.walletPopup.selectOneByValue(this.walletType)
        })
      }
    }
  }
}
</script>

<style></style>
