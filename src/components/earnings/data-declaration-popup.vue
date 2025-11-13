<template>
  <u-popup :show="show" mode="center" round="28rpx" :safe-area-inset-bottom="false" @close="onClose">
    <img src="@cdn?0eaa8b9b5a8e" class="w-32 h-32 top-32 right-32 absolute" alt="" @click="onClose" />
    <div class="px-32 pt-48 pb-24">
      <div class="text-#333 text-40 font-600 text-center">数据说明</div>
      <scroll-view style="max-height: 50vh" class="w-586 mt-36" scroll-y="true" @tap.stop="() => {}">
        <div class="p-16 bg-#F7F8FA rounded-16 text-24">
          <div class="text-24 font-500 leading-40">数据来源：</div>
          <div class="text-#4E5969">授权蝉选之前近90天和授权之后的新增订单</div>
          <div class="text-24 font-500 leading-40 mt-16">数据说明：</div>
          <div class="text-#4E5969">
            昨天/本月/上月/全部/近7/30/60/90天的订单来源于定期数据统计，可能存在时间差导致数据不一致问题
          </div>
          <div class="text-24 font-500 leading-40 mt-16">时间说明：</div>
          <div class="text-#4E5969">本月/全部/近7/30/60/90天：均含今天</div>
        </div>
        <div class="mx-16">
          <div class="mt-36 text-28 leading-44">
            <div class="text-#333 font-500">总销售额：</div>
            <div class="text-#666">所有订单付款金额的和（含主播券、平台券等优惠券</div>
          </div>
          <div class="flex mt-16">
            <div class="flex items-center cursor-pointer" @click.stop="onShowExample">
              <div class="text-#FF5628 font-400 leading-44 text-24">详情查看</div>
              <img src="@cdn?6e730b1811c3" class="w-24 h-24 ml-4" alt="" />
            </div>
          </div>

          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">总订单数：</div>
            <div class="text-#666">所有状态的订单总数</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">预估佣金：</div>
            <div class="text-#666">所有订单的预估佣金收入</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">实付金额：</div>
            <div class="text-#666">
              所有订单付款金额的和（不包含主播券、平台券等优惠券），即优惠券后用户实付金额合计
            </div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">有效销售额：</div>
            <div class="text-#666">除退款订单外，所有订单付款金额的和</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">有效订单：</div>
            <div class="text-#666">除退款订单外，所有状态的订单总数</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">净佣金：</div>
            <div class="text-#666">除退款订单外，所有订单的预估佣金收入，已扣除抖音技术服务费</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">有效佣金：</div>
            <div class="text-#666">除退款订单外，所有订单的预估佣金收入</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">结算佣金：</div>
            <div class="text-#666">已结算的订单净佣金之和</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">退款销售额：</div>
            <div class="text-#666">退款订单的付款金额的和</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">退款订单：</div>
            <div class="text-#666">退款订单总数</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">退款佣金：</div>
            <div class="text-#666">退款订单的佣金之和</div>
          </div>
          <div class="mt-16 text-28 leading-44">
            <div class="text-#333 font-500">退款率：</div>
            <div class="text-#666">退款订单数/总订单数</div>
          </div>
        </div>
      </scroll-view>
    </div>
    <div>
      <div class="h-2 w-full bg-#EBEDF0"></div>
      <div class="mx-60 py-28 relative">
        <div
          class="w-full h-90 rounded-16 bg-#ff5628 text-28 text-#fff font-600 text-center leading-90 active:opacity-80"
          @click="onClose"
        >
          我知道了
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onShowExample() {
      uni.navigateTo({
        url: '/pagesB/earnings/data-declaration-example'
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
