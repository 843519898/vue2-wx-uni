<template>
  <view>
    <u-popup
      :show="show"
      mode="bottom"
      safe-area-inset-bottom
      :close-on-click-overlay="true"
      round="16rpx"
      @close="onClose"
    >
      <div class="relative pl-30 pr-30">
        <img src="@cdn?0eaa8b9b5a8e" class="w-24 h-24 absolute top-36 right-24" @click="onClose" />
        <div class="text-align-center pt-26 pb-26 text-[#323233] font-weight-500 fs-32">筛选条件保存为“货盘”</div>
        <div class="text-align-center c666 fs-24">添加货盘，自定义专属选品策略，快速选品</div>
        <div
          class="mt-30 rounded-22 bg-[#F5F5F5] h-354 pl-2 pt-2 pb-2 pr-2 box-sizing-border-box flex-center"
          style="border: 2rpx solid #f5f5f5"
        >
          <img src="@cdn?9d7e7c47ecda" class="w-686 h-350 rounded-22" />
        </div>
        <div class="flex-center mt-50">
          <div>
            <u-button
              type="primary"
              color="#ffffff"
              shape="circle"
              :throttle-time="500"
              :custom-style="{
                width: '340rpx',
                height: '80rpx',
                color: '#333333',
                fontSize: '28rpx',
                border: '2rpx solid #E3E4E5'
              }"
              @click="nextSay"
              >下次再说
            </u-button>
          </div>
          <div class="ml-22">
            <u-button
              type="primary"
              color="#FF5628"
              shape="circle"
              :throttle-time="500"
              :custom-style="{
                width: '340rpx',
                height: '80rpx',
                fontSize: '28rpx'
              }"
              @click="onSave"
              >立即保存
            </u-button>
          </div>
        </div>
        <div class="mt-40 flex-center pb-20">
          <u-checkbox-group v-model="isNeverTip" @change="changeCheck">
            <u-checkbox
              shape="circle"
              active-color="#FF7344"
              label-size="24rpx"
              class="c333"
              label="今日不再提醒"
              name="date"
            ></u-checkbox>
          </u-checkbox-group>
        </div>
      </div>
    </u-popup>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { gls, rls, sls } from '@/utils/storage'

export default {
  name: 'SavePalletPopup',
  data() {
    return {
      show: false,
      isNeverTip: []
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    changeCheck(v) {
      const date = dayjs().format('YYYY-MM-DD')
      if (v.length > 0) {
        sls('isSelectGoodsPalletSearchDate', date)
      } else {
        rls('isSelectGoodsPalletSearchDate')
      }
    },
    nextSay() {
      uni.showToast({
        title: '您可以在【选品】首页“+”再次保存货盘',
        icon: 'none'
      })
      this.onClose()
    },
    onSave() {
      this.$emit('onSavePallet')
      this.onClose()
    }
  }
}
</script>

<style lang="scss" scoped></style>
