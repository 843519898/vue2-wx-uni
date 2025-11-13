<template>
  <div>
    <u-popup :show="show" :round="16" mode="bottom" :safe-area-inset-bottom="true" @close="onClose">
      <div class="relative">
        <div class="flex items-center justify-center text-32 font-500 pt-26 pb-26">投流奖励</div>
        <img src="@cdn?416994924c01" class="h-24 w-24 absolute top-36 right-24" @click="onClose" />
        <scroll-view scroll-y class="w100p h-800">
          <div class="bg-#F6F6F6 rounded-16 p-20 flex justify-between ml-20 mr-20">
            <div class="flex">
              <img :src="dataInfo.cover" class="w-84 h-84 rounded-8 flex-shrink-0" />
              <div class="flex flex-direction-column justify-between ml-20">
                <div class="text-24 text-#111111 ellipsis-1">
                  {{ dataInfo.title }}
                </div>
                <div class="flex items-center">
                  <span class="text-#111111 text-22 mr-4">¥</span>
                  <span class="num-font text-24 text-#111111">
                    <template v-if="isJxGoods">
                      {{ hasPath(['activity_price'], dataInfo) ? formatPenny(dataInfo.activity_price) : '--' }}
                    </template>
                    <template v-else>
                      {{ hasPath(['price'], dataInfo) ? formatPenny(dataInfo.price) : '--' }}
                    </template>
                  </span>
                  <span class="text-#AAAABA text-20 mr-8 ml-20">7日售</span>
                  <span class="text-#AAAABA text-20">{{ getNumberShow(dataInfo.day7_volume) }}</span>
                </div>
              </div>
            </div>
            <div class="nowrap ml-24 flex flex-direction-column items-center">
              <div class="text-#111 text-24">{{ isJxGoods ? '蝉选高佣' : '公开佣金' }}</div>
              <div class="text-#FF5628 font-600 num-font text-36 mt-4">
                <template v-if="isJxGoods">
                  {{
                    hasPath(['activity_cos_ratio'], dataInfo)
                      ? getNumberFloorShow(dataInfo.activity_cos_ratio)
                      : '--'
                  }}%
                </template>
                <template v-else>
                  {{ hasPath(['cos_ratio'], dataInfo) ? getNumberFloorShow(dataInfo.cos_ratio) : '--' }}%
                </template>
              </div>
            </div>
          </div>
          <div class="pt-16 pl-20 pr-20 whitespace-pre">
            <div class="text-#333 font-500 text-28 mt-24">最低投流金额：{{ flowRewardInfo.min_amount }}元</div>
            <div v-if="flowRewardInfo.remark" class="text-#333 font-500 text-28 mt-24">投流说明</div>
            <div class="mt-8 text-24 leading-40 text-#666">{{ flowRewardInfo.remark }}</div>
            <div
              v-if="flowRewardInfo.condition_arr && flowRewardInfo.condition_arr.length > 0"
              class="text-#333 font-500 text-28 mt-24"
            >
              最低投流条件
            </div>
            <div class="mt-8">
              <div
                v-for="(item, index) in flowRewardInfo.condition_arr"
                :key="index"
                class="flex items-center text-#666 text-24 leading-40"
              >
                <div class="w-8 h-8 rounded-full bg-#666 mr-12"></div>
                {{ item }}
              </div>
            </div>
            <div class="text-#333 font-500 text-28 mt-24">作品载体</div>
            <div class="mt-8 text-24 leading-40 text-#666">{{ flowRewardInfo.medium_str }}</div>
            <div class="text-#333 font-500 text-28 mt-24">投流方式</div>
            <div class="mt-8 text-24 leading-40 text-#666">{{ flowRewardInfo.way_str }}</div>
            <div class="text-#333 font-500 text-28 mt-24">活动到期时间</div>
            <div class="mt-8 text-24 leading-40 text-#666">{{ flowRewardInfo.time_str }}</div>
          </div>
        </scroll-view>
        <div class="safe-area-padding">
          <div class="h-100"></div>
        </div>
        <div class="absolute bottom-0 left-0 right-0 pt-18 pl-50 pr-24 nowrap safe-area-padding">
          <div class="flex items-center pb-18">
            <div class="flex flex-direction-column items-center" @click="onOpenCode">
              <img src="@cdn?823bef110904" class="w-40 h-40" />
              <span class="text-#333 text-20">联系客服</span>
            </div>
            <u-button
              :loading="loadingButton"
              shape="circle"
              :custom-style="{
                width: '260rpx',
                height: '84rpx',
                color: '#FF5628',
                border: '2rpx solid #FF5628',
                fontSize: '30rpx',
                fontWeight: 500,
                padding: 0,
                margin: 0,
                marginLeft: '48rpx'
              }"
              @click="onCopyLink"
            >
              复制链接
            </u-button>
            <u-button
              :loading="loadingButton"
              shape="circle"
              color="#FF5628"
              :custom-style="{
                width: '260rpx',
                height: '84rpx',
                fontSize: '30rpx',
                fontWeight: 500,
                padding: 0,
                margin: 0,
                marginLeft: '20rpx'
              }"
              @click="onAddShowcase"
            >
              添加橱窗
            </u-button>
          </div>
        </div>
      </div>
      <customer-service-popup ref="customerServicePopupRef"></customer-service-popup>
    </u-popup>
  </div>
</template>

<script>
import { copyToClipboard, formatPenny, getNumberShow, formatTime, getNumberFloorShow } from '@/utils/tools'
import { hasPath } from 'ramda'
import CustomerServicePopup from '../../../../components/common/customer-service-popup.vue'
import { SOURCE_INVESTMENT_CARD, SOURCE_INVESTMENT_COPY } from '../../../../utils/const/add-source'
import { reportWxEvent, trackEvent } from '../../../../common/event'
export default {
  name: 'InvestmentRewardPopup',
  components: { CustomerServicePopup },
  data() {
    return {
      show: false,
      loadingButton: false,
      dataInfo: {},
      flowRewardInfo: {}
    }
  },
  computed: {
    isJxGoods() {
      return (this?.dataInfo?.jx_status ?? 2) === 2
    }
  },
  methods: {
    hasPath,
    formatPenny,
    getNumberFloorShow,
    getNumberShow,
    copyToClipboard,
    onOpen(dataInfo, flowRewardInfo) {
      this.dataInfo = dataInfo
      this.flowRewardInfo = flowRewardInfo
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onSave() {},
    onAddShowcase() {
      this.onClose()
      this.$emit('onAddShowcase', SOURCE_INVESTMENT_CARD)
    },
    onOpenCode() {
      reportWxEvent('flowreward_click_contactservice')
      trackEvent('FlowReward', 'Click', 'ContactService')
      this.$refs.customerServicePopupRef.onOpen({
        title: '',
        img: this.flowRewardInfo?.wechat_img,
        desc: '长按二维码联系专属微信客服'
      })
    },
    onCopyLink() {
      this.$emit('onCopyLink', SOURCE_INVESTMENT_COPY)
    }
  }
}
</script>

<style lang="scss" scoped></style>
