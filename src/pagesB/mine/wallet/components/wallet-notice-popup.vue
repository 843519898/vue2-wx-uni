<template>
  <u-popup
    :show="show"
    round="24rpx"
    mode="center"
    :close-on-click-overlay="false"
    :safe-area-inset-bottom="false"
    @close="onClose"
  >
    <div class="w-686 bg-f rounded-32 relative pb-40">
      <div class="c333 font-500 fs-44 py-32 text-center">抖客接入穿山甲公告</div>
      <div class="c666 fs-24 mb-26 px-48 leading-[44rpx]">
        <div class="c333 font-500">亲爱的蝉选平台用户：</div>
        <div>
          您好！即日起，蝉选平台将携手穿山甲抖客团队，为您提供更优质的产品推广机会。穿山甲抖客属于字节商业化团队，通过穿山甲渠道您可获得抖音商品、直播间分销口令，并通过分销行为产生的订单获得佣金，穿山甲抖客属于全新电商CPS合作模式。请您知悉，因平台合作模式调整，现平台佣金及结算规则将做出如下调整：
        </div>
        <div>
          1.您在蝉选平台通过精选联盟渠道产生的订单，将通过精选联盟钱包进行结算；您通过穿山甲渠道推广产生的订单，将通过穿山甲钱包结算。
        </div>
        <div>
          2.与精选联盟订单结算不同，您通过穿山甲渠道产生的订单，将在每月25日入账
          上个月“已结算”的正常订单佣金到您的对应抖客账户——【穿山甲钱包】，您可通过抖客账户——【穿山甲钱包】进行提现。
        </div>
        <div>
          3.抖音官方、蝉选平台严厉禁止骗佣、搬单等恶意推广行为；如您存在骗佣、搬单的情况，或出现疑似骗佣、搬单等恶意推广行为，或存在其他被认定违反平台规则行为时，所有被平台判断为异常的订单将无法结算，您将无法取得相应佣金，并面临承担无法提现、账户封禁、赔偿损失等处罚或违约责任。
        </div>
        <div>蝉选平台</div>
      </div>
      <u-button
        type="primary"
        color="#FF5628"
        :custom-style="{
          width: '566rpx',
          height: '90rpx',
          borderRadius: '16rpx',
          fontWeight: '600'
        }"
        @click="show = false"
      >
        我知道了
      </u-button>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'WalletNoticePopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style scoped lang="scss"></style>
