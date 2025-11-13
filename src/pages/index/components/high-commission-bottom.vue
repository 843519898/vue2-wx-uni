<template>
  <div>
    <div v-if="showNotice" class="fixed left-0 right-0 pl-20 pr-20 z-2000 bottom-20">
      <div
        class="h-96 border-2 border-solid border-#FFD9CC rounded-24 wrapper-bg flex items-center justify-between pl-16 pr-24 relative"
      >
        <div class="flex items-center">
          <!-- <img src="@cdn?944fb334e19a" class="w-64 h-64" alt="" /> -->
          <cmm-image :src="coverUrl" :border-radius="4" width="64rpx" height="64rpx" />
          <div class="text-primary font-600 text-24 ml-12">
            {{ douDetail.can_change_cx_count > 99 ? '99+' : douDetail.can_change_cx_count }}
          </div>
          <div class="font-500 text-24 text-#1D2129 ml-4">橱窗商品可换升级</div>
          <template v-if="douDetail.total_increase_commission">
            <div class="font-500 text-24 text-#1D2129">，预估赚</div>
            <div class="text-primary font-600 text-24 ml-8">
              ¥{{
                douDetail.total_increase_commission > 999
                  ? '999+'
                  : getNumberShow(douDetail.total_increase_commission)
              }}
            </div>
          </template>
          <template v-else>
            <div class="font-500 text-24 text-#1D2129">享蝉选高佣保障</div>
          </template>
        </div>
        <div
          class="w-144 h-48 bg-primary rounded-96 flex items-center justify-center text-#FFF text-24"
          @click="onJump"
        >
          一键升级
        </div>
        <img src="@cdn?0c9793712aed" class="absolute w-32 h-32 -top-10 -right-10" @click="onCloseHigh" />
      </div>
    </div>
    <auto-upgrade-commission-popup ref="autoUpgradeCommissionPopupRef" />
  </div>
</template>

<script>
import dayjs from 'dayjs'
import { mapGetters } from 'vuex'
import { isRelease } from '@/utils/env'
import { gls, sls } from '@/utils/storage'
import { trackEvent } from '@/common/event'
import { getNumberShow, rpx2px } from '@/utils/tools'
import { SOURCE_ORDER_HIGH_COMMISSION_GOODS } from '../../../utils/const/add-source'
import { addStoreChangeAuthorV3, getStoreMergeList } from '../../../services/module/store'

import AutoUpgradeCommissionPopup from './auto-upgrade-commission-popup.vue'
export default {
  name: 'HighCommissionBottom',
  components: {
    AutoUpgradeCommissionPopup
  },
  data() {
    return {
      douDetail: {},
      showNotice: false,
      isRelease,
      coverUrl: '',
      accessIdList: []
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    getNumberShow,
    onShowPage(access_id = []) {
      if (this.token) {
        this.accessIdList = access_id
        this.getDouList(access_id)
      }
    },
    // 根据是否传入accessId来区分是全部达人还是特定达人
    isShowNotice(canChangeCxCount, accessId) {
      const date = dayjs().format('YYYY-MM-DD')
      if (
        gls(accessId ? `isShowHomeBottomHighCommission_${accessId}` : 'isShowHomeBottomHighCommission') !== date &&
        this.info?.sys_config?.auto_change_cosratio?.status !== 2 &&
        canChangeCxCount > 0
      ) {
        return true
      }
      return false
    },
    async getDouList(access_id = []) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id,
          search_str: '',
          from_source: 1,
          need_updated_data: false,
          is_replaceable: 2,
          sort_column: 'day30_volume',
          is_need_access_id_info: 1,
          order_by: 'desc',
          order_status: 0,
          msg_types: [],
          page: 1,
          size: 10
        })
        this.douDetail = data?.extend
        this.coverUrl = data?.list?.[0]?.cover
        if (this.isShowNotice(data?.extend?.can_change_cx_count)) {
          this.showNotice = true
          trackEvent(
            'BottomChangeHighGuide',
            'View',
            '',
            JSON.stringify({
              popup_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
              from_index: 0
            })
          )
        } else {
          this.showNotice = false
        }
      } catch (e) {
        console.log(e)
      }
    },
    async onChangeCommissionApi() {
      try {
        uni.showLoading()
        const {
          data: { data, errCode, errMsg }
        } = await addStoreChangeAuthorV3({
          access_ids: this.accessIdList,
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
        this.$nextTick(() => {
          this.$refs?.autoUpgradeCommissionPopupRef.open()
        })
        this.showNotice = false
      } catch (e) {
        console.log('e', e)
      }
    },
    onCloseHigh() {
      const date = dayjs().format('YYYY-MM-DD')
      sls('isShowHomeBottomHighCommission', date)
      this.showNotice = false
    },
    onJump() {
      this.onChangeCommissionApi()
      trackEvent(
        'BottomChangeHighGuide',
        'Click',
        'Verify',
        JSON.stringify({
          popup_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
          from_index: 0
        })
      )
    },
    onResetData() {
      this.getDouList()
    }
  }
}
</script>

<style scoped lang="scss">
.wrapper-bg {
  background: linear-gradient(
    265deg,
    rgb(255 247 241 / 50%) -14.93%,
    rgb(255 224 213 / 50%) 89.95%,
    rgb(255 237 227 / 50%) 89.95%
  );
  backdrop-filter: blur(30rpx);
}
</style>
