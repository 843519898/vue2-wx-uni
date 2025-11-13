<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="477"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="bg-f w-680 pt-30 pb-60 rounded-[24px] pl-30 pr-30 flex flex-direction-column align-items-center">
      <div class="flex-center -mt-120">
        <img src="@cdn?61bb5af6569f" class="w-200 h-200" />
      </div>
      <div class="text-align-center fs40 c333 font-weight-500">参团加橱窗成功！</div>
      <div class="text-align-center c333 fs-32 mt-20 mb-48">
        <div class="font-weight-500">开团后将通知您，</div>
        <div v-if="focus_step === 2">公众号实时推送开团结果</div>
        <div v-else>关注公众号获取开团结果</div>
      </div>
      <div v-if="focus_step !== 2" class="mb-22">
        <u-button
          type="primary"
          color="#FFFFFF"
          :custom-style="{
            width: '584rpx',
            height: '90rpx',
            fontSize: '28rpx',
            fontWeight: 600,
            color: '#FF5628',
            border: '2rpx solid #FF5628',
            borderRadius: '14rpx'
          }"
          @click="goAdd"
          >关注公众号
        </u-button>
      </div>
      <div>
        <u-button
          id="shareBtn"
          open-type="share"
          type="primary"
          color="#FF5628"
          :custom-style="{
            width: '584rpx',
            height: '90rpx',
            fontSize: '28rpx',
            fontWeight: 600,
            borderRadius: '14rpx'
          }"
          >分享好友，更快开团
        </u-button>
      </div>
      <div
        v-if="commissionInfo.can_improve_product_count"
        class="w-578 rounded-12 bg-[#FFF7F5] pt-32 pl-32 pb-32 pr-20 flex align-items-center mt-48"
      >
        <div class="fs-24 c333 nowrap">
          您橱窗中<span class="font-weight-600 num-font text-[#FF5628] fs-28 ml-6 mr-6">{{
            commissionInfo.can_improve_product_count
          }}</span
          >款商品可换更高佣金，<br />
          预估多赚佣金
          <span class="font-weight-600 num-font text-[#FF5628] fs-28 ml-6"
            >¥{{ commissionInfo.total_increase_commission }}</span
          >
        </div>
        <div>
          <u-button
            type="primary"
            shape="circle"
            color="#FFFFFF"
            :custom-style="{
              width: '148rpx',
              height: '64rpx',
              fontSize: '24rpx',
              fontWeight: 500,
              background: 'linear-gradient(263.69deg, #FF4744 4.02%, #FF8A54 54.98%)'
            }"
            @click="onClickHigh"
            >立即更换
          </u-button>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'JoinGroupPopup',
  data() {
    return {
      show: false,
      commissionInfo: {},
      focus_step: 0
    }
  },
  methods: {
    onOpen(l = {}, focus_step = 0) {
      this.commissionInfo = l
      this.focus_step = focus_step
      this.show = true
    },
    onClose() {
      this.show = false
    },
    goAdd() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
    },
    onClickHigh() {
      uni.navigateTo({
        url: `/pagesA/displayWindow/newIndex?isAllSelectGoods=true`
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
