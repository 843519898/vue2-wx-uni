<template>
  <div class="rounded-24 bg-f mb-32 relative" @click="$emit('click', item)">
    <div class="px-24">
      <div>
        <div class="flex">
          <cmm-image
            class="shrink-0"
            :src="avatarReplace(item.productView, item.product_img)"
            width="152rpx"
            height="152rpx"
            border-radius="10"
          />
          <div class="ml-22 flex-1 relative">
            <div class="flex align-items-center">
              <div class="text-28 font-500 leading-44 line-clamp-1 flex-1" style="display: -webkit-box">
                {{ nicknameReplace(item.productView, item.product_name) }}
              </div>

              <div
                class="ml-36 shrink-0 flex align-items-center justify-center h-36 w-36"
                @click.stop="$emit('setViewBoolemWidthField', 'productView', !item.productView)"
              >
                <img v-show="item.productView" src="@cdn?4c7eea51b0b0" class="w-36 h-36" alt="" />
                <img v-show="!item.productView" src="@cdn?ac3c4f9196cd" class="w-24 h-24" alt="" />
              </div>
            </div>
            <div class="flex items-center mt-8">
              <div class="text-20 leading-24 text-#ff5628 mr-8">
                {{ orderStatusMap(item.flow_point) }}
              </div>
              <div class="w-1 h-16 bg-#E5E6EB mr-8"></div>
              <div class="text-20 leading-24 text-#4E5969 mr-8">
                {{ formatUnixTime(item.pay_success_time) }}
              </div>
              <div class="w-1 h-16 bg-#E5E6EB mr-8"></div>
              <div v-if="item.media_type" class="text-20 leading-24 text-#4E5969 mr-8">
                {{ item.media_type }}出单
              </div>
            </div>
            <div
              class="mt-12 flex items-center px-8 py-8 rounded-40 bg-gradient-to-r from-[#F7F8FA] from-14.58% to-[rgba(247,248,250,0.4)] to-100%"
              @click.stop="$emit('setViewBoolemWidthField', 'authorView', !item.authorView)"
            >
              <div
                class="flex align-items-center"
                :class="[item.author_delete_type === 1 ? 'pointer-events-none' : '']"
                @click.stop="toAuthorDetail(item)"
              >
                <cmm-image
                  :src="avatarReplace(item.authorView, item.author_avatar)"
                  class="rounded-full"
                  width="36rpx"
                  height="36rpx"
                  border-radius="50%"
                ></cmm-image>
                <div class="flex align-items-center ml-8 text-#4E5969 text-20 leading-28">
                  {{ nicknameReplace(item.authorView, item.dy_remark, true) }}
                  <span
                    v-if="item.member_delete_type === 1"
                    class="ml-8 inline-block w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center"
                    >已离组</span
                  >
                  <span class="mx-8"> - </span>
                  {{ nicknameReplace(item.authorView, item.author_account, true, '蝉选') }}
                  <span
                    v-if="item.author_delete_type === 1"
                    class="ml-8 inline-block w-76 h-36 bg-#F7F8FA rounded-4 text-20 text-#86909C leading-36 text-center"
                    >已删除</span
                  >
                </div>
              </div>
              <div
                v-if="isTeam"
                class="flex align-items-center ml16"
                :class="[item.member_delete_type === 1 ? 'pointer-events-none' : '']"
              >
                <div class="ml-8 shrink-0 flex align-items-center justify-center h-24 w-24">
                  <img v-show="item.authorView" src="@cdn?4c7eea51b0b0" class="w-24 h-24" alt="" />
                  <img v-show="!item.authorView" src="@cdn?ac3c4f9196cd" class="w-24 h-24" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex my-24">
          <div class="flex-1">
            <div class="text-#86909C text-20 leading-24">付款金额</div>
            <div class="num-font text-28 text-#111 leading-50">
              {{ amountNumSplit(item.total_pay_amount) }}
            </div>
          </div>
          <div class="flex-1 pl-16" @click.stop="onClickCommission">
            <div class="text-#86909C text-20 leading-24">佣金率</div>
            <div class="flex flex flex-col">
              <div class="flex items-center">
                <div class="num-font text-28 text-#111 leading-50 mr-6">
                  {{ ratioFormat(item.commission_rate) }}
                </div>
                <div v-if="item.msg_type === 1" class="flex items-center justify-center text-primary text-20">
                  <img src="@cdn?1d0fcea74053" class="w-24 h-24 mr-4" />
                </div>
                <div
                  v-else-if="
                    item.msg_type === 3 || item.msg_type === 4 || item.msg_type === 5 || item.msg_type === 6
                  "
                  class="flex items-center justify-center"
                >
                  <img src="@cdn?276f553e75a4" class="w-24 h-24 mr-4" />
                </div>
              </div>
              <div>
                <div
                  v-if="item.cx_activity_url"
                  class="w-80 h-36 flex items-center justify-center rounded-20 text-#FFF bg-#FF5628 ml-4 relative"
                  @longpress="onLongPress"
                >
                  <div
                    v-if="showTooltip"
                    class="w-436 h-120 absolute bottom-60 -left-180 flex items-center justify-center text-#FFF text-28 rounded-24 pr-32 pl-32 box-border"
                    style="background: rgb(0 0 0 / 60%)"
                    @click.stop="() => {}"
                  >
                    此商品可提佣，点击为商品换高佣
                    <img src="@cdn?5b223078f36b" class="w-28 h-14 absolute -bottom-14 left-204" />
                  </div>
                  <img src="@cdn?402bdc3fdc73" class="w-24 h-24" />
                  <span class="text-20 ml-4">{{ item.activity_cos_ratio }}%</span>
                </div>
                <div v-else class="mt-4 text-#999 text-18 leading-20 flex align-items-center">
                  <div class="text-#999">公开</div>
                  <div class="text-#666 num-font ml-8 text-18 leading-20">{{ ratioFormat(item.cos_ratio) }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="flex-1 pl-16">
            <div class="text-#86909C text-20 leading-24 whitespace-nowrap">佣金收入</div>
            <div class="num-font text-28 text-#111 leading-50">
              {{ amountNumSplit(item.commission) }}
            </div>
          </div>
          <div class="flex-1 pl-16">
            <div class="text-#86909C text-20 leading-24 whitespace-nowrap">净佣金</div>
            <div class="num-font text-28 text-#111 leading-50">
              {{ amountNumSplit(item.efc_estimated_commission) }}
            </div>
          </div>
        </div>
        <div class="w-full h-1 bg-#E5E6EB"></div>
      </div>
    </div>
    <ConfirmPopup ref="confirmPopupRef" @confirm="onChangeCommission" />
    <AutoUpgradeCommissionPopup ref="autoUpgradeCommissionPopupRef" />
  </div>
</template>

<script>
import dayjs from 'dayjs'
import { rls, sls, gls } from '@/utils/storage'
import { formatUnixTime } from '@/utils/tools.js'
import { debounce } from '@/utils/tools'
import { ADD_SOURCE_139 } from '@/utils/const/add-source'
import { addStoreChangeAuthorV3 } from '../../../services/module/store'
import { amountNumSplit, ratioFormat, orderStatusMap, avatarReplace, nicknameReplace } from '../enum'

import ConfirmPopup from '../../components/common/confirm-popup'
import PersonalMenuPermissions from '../personal-menu-permissions.js'
import AutoUpgradeCommissionPopup from '@/pages/index/components/auto-upgrade-commission-popup.vue'

const VALID_MSG_TYPES = [1, 3, 4, 5, 6]

export default {
  components: {
    ConfirmPopup,
    AutoUpgradeCommissionPopup
  },
  mixins: [PersonalMenuPermissions],
  props: {
    item: {
      default: () => {
        return {}
      },
      type: Object
    },
    formData: {
      default: () => {
        return {}
      },
      type: Object
    }
  },
  data() {
    return {
      isView: true,
      showTooltip: false
    }
  },
  mounted() {
    this.$nextTick(() => {
      const date = dayjs().format('YYYY-MM-DD')
      if (gls('isShowOrderChangePopover') != date) {
        this.showTooltip = true
        sls('isShowOrderChangePopover', date)
      }
    })
  },
  methods: {
    amountNumSplit,
    formatUnixTime,
    ratioFormat,
    orderStatusMap,
    avatarReplace,
    nicknameReplace,
    toAuthorDetail(item) {
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=account&id=${item.author_id}&start_date=${this.formData.start_date}&end_date=${this.formData.end_date}`
      })
    },
    onLongPress() {
      this.showTooltip = true
    },
    onCloseShowTooltip() {
      this.showTooltip = false
    },
    onClickCommission() {
      if (this.item.cx_activity_url && VALID_MSG_TYPES.includes(this.item.msg_type)) {
        this.$emit('onClickCommission', this.item)
      } else if (VALID_MSG_TYPES.includes(this.item.msg_type)) {
        this.onGoErrorPage()
      } else if (this.item.cx_activity_url) {
        this.$refs.confirmPopupRef.open()
      }
    },
    onGoErrorPage() {
      uni.navigateTo({
        url: `/pagesB/notice/index?id=${this.item?.snapshot_id}&title_type=1`
      })
    },
    onChangeCommission: debounce(async function () {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await addStoreChangeAuthorV3({
          add_source: ADD_SOURCE_139,
          from_index: 1108,
          products: [
            {
              access_ids: [this.item.access_id],
              cx_activity_url: this.item.cx_activity_url,
              product_id: this.item.product_id
            }
          ]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.$refs?.autoUpgradeCommissionPopupRef.open()
        this.$emit('onResetData')
      } catch (e) {
        console.log('e', e)
      }
    }, 500)
  }
}
</script>

<style lang="scss" scoped></style>
