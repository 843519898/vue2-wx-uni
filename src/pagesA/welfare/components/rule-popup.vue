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
    <div class="bg-f w-600 pt-30 pb-30 rounded-[24px] pl-30 pr-30">
      <div class="text-align-center fs40 c333 font-weight-500">活动规则</div>
      <div class="c666 fs24 mt-30">
        1.【高佣团】专区汇集全网高佣金商品，无需辛苦比佣，来蝉选即可享受高佣。<br />
        2.每天都有开团，点击【参团加橱窗】，选好抖音号即可参团。拼团结果将以公众号通知您，24小时内告知。<br />
        3.拼团成功后，系统自动给您的橱窗添加高佣。邀请好友一起拼团，更快解锁高佣金。<br />
        4.佣金结算方式与精选联盟一致，通过抖音后台结算。 <br />
        5.想要浏览更多高佣商品，只需点击【高佣团历史商品】即可。<br />
        6.若未能在规定时间内拼成团，商品将显示拼团失败。<br />
        7.【高佣团】最终解释权归蝉选所有，平台保留对规则的修改和公布权，您的参与即表示接受全部规则内容。
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'RulePopup',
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

<style scoped lang="scss">
.lottery-popup {
  width: 636rpx;
  height: 800rpx;
  border-radius: 16px;

  & > img {
    width: 100%;
    height: 100%;
    border-radius: 16px;
  }
}
</style>
