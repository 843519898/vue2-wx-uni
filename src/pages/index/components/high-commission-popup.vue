<template>
  <div class="high-commission-popup-container">
    <u-popup
      :show="show"
      mode="center"
      :round="16"
      :width="602"
      :safe-area-inset-bottom="false"
      :close-on-click-overlay="false"
      bg-color="transparent"
      @close="onClose"
    >
      <div class="commission-popup">
        <div class="absolute top-376 left-68 flex">
          <cmm-image
            v-for="(url, index) in productImageList"
            :key="index"
            :src="url"
            :border-radius="4"
            width="80rpx"
            height="80rpx"
            class="shrink-0 mr-8"
          />
          <div class="flex flex-col justify-between ml-8">
            <div class="text-24 font-500 text-#4E5969">
              <span class="text-#FF5628 font-600 mr-8">
                {{ douDetail.can_change_cx_count > 99 ? '99+' : douDetail.can_change_cx_count }}</span
              >个橱窗商品可升级；
            </div>
            <div class="text-24 font-500 text-#4E5969">
              预计赚<span class="text-#FF5628 text-32 font-600 ml-8"
                >¥{{
                  douDetail.total_increase_commission > 999
                    ? '999+'
                    : getNumberShow(douDetail.total_increase_commission)
                }}</span
              >
            </div>
          </div>
        </div>
        <img src="@cdn?22b5943b49f3" class="w-532 h-131 absolute left-20 bottom-24" alt="" @click="onClick" />
      </div>
      <div class="flex justify-center pt-48">
        <img src="@cdn?469f8cd2fab4" class="w-48 h-48" @click.stop="onClose" />
      </div>
    </u-popup>
    <auto-upgrade-commission-popup ref="autoUpgradeCommissionPopupRef" />
  </div>
</template>

<script>
import dayjs from 'dayjs'
import { mapGetters } from 'vuex'
import { gls, sls } from '@/utils/storage'
import { trackEvent } from '@/common/event'
import { queueManagement } from '@/utils/queue-management'
import { SOURCE_ORDER_HIGH_COMMISSION_GOODS } from '@/utils/const/add-source.js'
import { getStoreMergeList, addStoreChangeAuthorV3 } from '@/services/module/store'
import { getNumberShow } from '@/utils/tools'

import AutoUpgradeCommissionPopup from './auto-upgrade-commission-popup.vue'

const KEY = 'show-high-commission-popup'
export default {
  name: 'HighCommissionPopup',
  components: {
    AutoUpgradeCommissionPopup
  },
  data() {
    return {
      show: false,
      douDetail: {},
      productImageList: []
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  mounted() {
    if (!this.token || gls(KEY) == dayjs().format('YYYY-MM-DD')) {
      return
    }
    // 请求高佣接口
    this.getDouList()
  },
  methods: {
    getNumberShow,
    async getDouList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id: [],
          search_str: '',
          from_source: 1,
          need_updated_data: false,
          is_replaceable: 2,
          sort_column: 'day30_volume',
          order_by: 'desc',
          order_status: 0,
          msg_types: [],
          page: 1,
          size: 10
        })
        if (data?.extend.can_change_cx_count != 0) {
          this.douDetail = data?.extend
          this.productImageList = data?.list?.slice(0, 2).map((item) => item.cover)
          queueManagement.pushQueue([`show-high-commission-popup`, this.onOpen, true, 1])
        }
      } catch (e) {
        console.log(e)
      }
    },

    async handleUpgradeCommission() {
      try {
        uni.showLoading()
        const {
          data: { data, errCode, errMsg }
        } = await addStoreChangeAuthorV3({
          add_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
          from_index: 0,
          all: true
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.hideLoading()
        this.show = false
        this.$nextTick(() => {
          this.$refs?.autoUpgradeCommissionPopupRef.open(this.onClose)
        })
      } catch (e) {
        console.log('e', e)
      }
    },
    onOpen() {
      this.show = true
      trackEvent(
        'ManualChangeHighPopup',
        'View',
        '',
        JSON.stringify({
          popup_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
          from_index: 0
        })
      )
    },
    onClick() {
      this.handleUpgradeCommission()
      trackEvent(
        'ManualChangeHighPopup',
        'Click',
        'Verify',
        JSON.stringify({
          popup_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
          from_index: 0
        })
      )
    },
    onClose() {
      this.show = false
      sls(KEY, dayjs().format('YYYY-MM-DD'))
      queueManagement.shiftQueue('show-high-commission-popup')
    }
  }
}
</script>

<style scoped>
.commission-popup {
  position: relative;
  width: 602rpx;
  height: 696rpx;
  background: url('~@cdn?32fc582701cb') no-repeat center center;
  background-size: cover;
}
</style>
