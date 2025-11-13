<template>
  <div :id="'orderDetailItem' + index" class="mb24 bg-f br24 p24">
    <div class="flex justify-content-space-between align-items-center">
      <div class="flex-center">
        <u--image
          :src="item.author_avatar | cdnImgResize(50)"
          width="36rpx"
          height="36rpx"
          radius="50%"
        ></u--image>
        <span class="text-#333 text-24 ml-8">{{ item.author_nickname }}</span>
      </div>
      <div class="text-#F53F3F text-24">{{ flowPoint }}</div>
    </div>
    <div class="flex mt-24">
      <u--image
        :src="item.cover | cdnImgResize(100)"
        width="112rpx"
        height="112rpx"
        class="flex-shrink"
        radius="10rpx"
      ></u--image>
      <div class="flex-1 ml-16 flex-column-between">
        <div class="fs28 flex-shrink">
          <div class="ellipsis-1 font-weight-500 c000">{{ item.product_name }}</div>
        </div>
        <div class="flex justify-content-space-between mt32">
          <div class="min-w-116">
            <div class="c999 fs22">付款金额</div>
            <div class="c333 fs30 num-font-light">
              {{ getNumberShow(Math.floor(item.total_pay_amount) / 100) }}
            </div>
          </div>
          <div class="min-w-116" @click.stop="onClickCommission">
            <div class="c999 fs22">佣金率</div>
            <div class="c333 fs30 num-font-light flex items-center">
              <span>{{ item.commission_rate / 100 }}%</span>
              <div
                v-if="
                  item.cx_activity_url &&
                  (item.msg_type === 1 ||
                    item.msg_type === 3 ||
                    item.msg_type === 4 ||
                    item.msg_type === 5 ||
                    item.msg_type === 6)
                "
                class="w-96 h-36 flex items-center justify-center border-1 border-solid border-#ECA18C rounded-8 ml-4 text-primary text-20 font-500"
                style="background: rgb(255 138 84 / 10%)"
              >
                多条异常
              </div>
              <div
                v-else-if="item.cx_activity_url"
                class="w-80 h-36 flex items-center justify-center rounded-8 text-#FFF bg-gradient-to-r from-[#FF9477] to-[#FF5131] ml-4 relative"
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
                <img src="@cdn?19983d5daf5a" class="w-16 h-16" />
                <span class="text-22 ml-4 font-500">{{ item.activity_cos_ratio }}%</span>
              </div>
              <div
                v-else-if="item.msg_type === 1"
                class="w-84 h-36 flex items-center justify-center border-1 border-solid border-#EC9F8B rounded-8 ml-4 text-primary text-20 font-500"
                style="background: rgb(255 138 84 / 10%)"
              >
                <img src="@cdn?1d0fcea74053" class="w-24 h-24 mr-4" />
                <span>降佣</span>
              </div>
              <div
                v-else-if="
                  item.msg_type === 3 || item.msg_type === 4 || item.msg_type === 5 || item.msg_type === 6
                "
                class="w-84 h-36 flex items-center justify-center border-1 border-solid border-#ECA18C rounded-8 ml-4 text-primary text-20 font-500"
                style="background: rgb(255 138 84 / 10%)"
              >
                <img src="@cdn?276f553e75a4" class="w-24 h-24 mr-4" />
                <span>掉链</span>
              </div>
            </div>
          </div>
          <div class="min-w-116">
            <div class="c999 fs22">佣金</div>
            <div class="c333 fs30 num-font-light">{{ Math.floor(item.cos_fee) / 100 }}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="color-[#BABBBC] fs20 mt24">{{ item.pay_success_time_str }}</div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '@/common/event'
import { addStoreChangeAuthorV3 } from '@/services/module/store'
import { rls, sls, gls } from '@/utils/storage'
import dayjs from 'dayjs'
import { SOURCE_ORDER_COMMISSION_CARD } from '@/utils/const/add-source'
import { debounce } from '@/utils/tools'

export default {
  name: 'OrderDetailItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: () => 0
    }
  },
  data() {
    return {
      showTooltip: false
    }
  },
  computed: {
    flowPoint() {
      const j = {
        PAY_SUCC: '已支付',
        REFUND: '退款/退货',
        SETTLE: '已结算',
        CONFIRM: '确认收货'
      }
      return j[this.item.flow_point]
    }
  },
  mounted() {
    this.$nextTick(() => {
      const date = dayjs().format('YYYY-MM-DD')
      if (gls('isShowOrderCommissionChangePopover') != date) {
        this.showTooltip = true
        sls('isShowOrderCommissionChangePopover', date)
      }
      const observer = uni.createIntersectionObserver(this)
      observer
        .relativeTo('.page-index')
        .relativeToViewport({ bottom: -40 })
        .observe(`#orderDetailItem${this.index}`, (res) => {
          if (res.intersectionRatio > 0) {
            trackEvent('OrderDetails', 'View', 'LookOrderDetails')
            reportWxEvent('orderdetails_view_lookorderdetails')
            observer.disconnect()
          }
        })
    })
  },
  methods: {
    getNumberShow,
    onLongPress() {
      this.showTooltip = true
    },
    onCloseShowTooltip() {
      this.showTooltip = false
    },
    onClickCommission() {
      if (
        this.item.cx_activity_url &&
        (this.item.msg_type === 1 ||
          this.item.msg_type === 3 ||
          this.item.msg_type === 4 ||
          this.item.msg_type === 5 ||
          this.item.msg_type === 6)
      ) {
        this.$emit('onClickCommission', this.item)
      } else if (
        this.item.msg_type === 1 ||
        this.item.msg_type === 3 ||
        this.item.msg_type === 4 ||
        this.item.msg_type === 5 ||
        this.item.msg_type === 6
      ) {
        this.onGoErrorPage()
      } else if (this.item.cx_activity_url) {
        this.onChangeCommission()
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
          add_source: SOURCE_ORDER_COMMISSION_CARD,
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
        uni.showToast({
          title: '换高佣成功，前往橱窗查看',
          icon: 'none'
        })
        console.log(1)
        this.$emit('onResetData')
      } catch (e) {
        console.log('e', e)
      }
    }, 500)
  }
}
</script>

<style scoped></style>
