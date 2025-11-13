<template>
  <div class="h-100vh overflow-y-hidden w-750 box-border">
    <div class="flex w-full h-full flex-direction-column">
      <scroll-view scroll-y class="flex-1 h-0 bg-#ff5e5e">
        <div class="top flex w-full flex-direction-column items-center">
          <img class="absolute z-0 w-full h-500" src="@cdn?db82a029fa0a" alt="" />
          <img class="z-1 w-600 h-114 mt-84" src="@cdn?001374beded1" />
          <img class="w-360 h-50 mt-20 z-1" src="@cdn?7d50085a3ae1" />
          <div class="flex-center mt-60">
            <img class="absolute w-460 h-60" src="@cdn?31be2b86b3ef" />
            <div class="z-1 flex text-24 font-700 text-#f0222a items-center">
              <div>分享红包</div>
              <img class="w-6 h-12 mx-12" src="@cdn?2692e880e065" />
              <div>好友下单</div>
              <img class="w-6 h-12 mx-12" src="@cdn?2692e880e065" />
              <div>你赚佣金</div>
            </div>
          </div>
        </div>
        <div class="w-full h-222 px-24 mt-70 box-border">
          <div
            class="flex w-full h-full overflow-hidden rounded-32 align-items-center flex-direction-column"
            style="background: linear-gradient(180deg, #fefcf2 0%, #f9ebcd 100%); border: 2rpx solid #ffbb59"
          >
            <img class="w-286 h-64" src="@cdn?05fd62844639" alt="" />
            <div
              style="
                display: grid;
                margin-top: 28rpx;
                grid-template-columns: repeat(3, 1fr);
                grid-column-gap: 60rpx;
              "
            >
              <div
                v-for="(item, index) in keyList"
                :key="index"
                class="flex items-center flex-direction-column w-160"
              >
                <div class="num-font" style="font-size: 34rpx; color: #df3900">{{ userData[item.key] || 0 }}</div>
                <div style="font-size: 24rpx; color: #df3900">{{ item.name }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="w-full px-24 mt-40 box-border pb-24">
          <div
            class="flex px-32 text-26 text-white rounded-32 items-center flex-direction-column"
            style="background: rgb(255 136 85 / 28%); border: 1px solid #fff"
          >
            <img style="width: 286rpx; height: 64rpx" src="@cdn?6b475a2d0747" alt="" />
            <div class="mt-24 pb-24">
              1、活动期间内用户首次通过红包口令进入红包会场时可获得1个购物红包分享活动规则<br />
              2、活动期间内每位用户可参与发起一次分享活动，通过分享活动链接或图片邀请好友浏览页面有机会获得额外红包奖励。活动期间内分享者和分享者互相助力仅限1次。如A给B助力过则B无法给A进行力，活动期间最多只能给5个分享者助力,分享者不能给自己助力。邀请助力成功，分享者可额外获得随机红包奖励，最多可以通过分享获得5个红包奖励。<br />
              红包支持无限裂变透传<br />
              举例:抖客A推广了超级红包，群里面粉丝小星领取了你的红包。小在音商城下单或者在其他抖客分享的链接中下单,并使用了红包那么佣金都归属于抖客A。<br />
              3、红包使用规则<br />
              可抵扣费用:购物红包仅能抵扣商品货款金额，不能抵扣邮费、税费、保险费等费用。不论购物红包和商品金额是多少，用户最少需要支付的金额为0.01元。<br />
              4、使用期限:购物红包存在使用有效期(以红包显示为准),用户须在有效期内使用购物红包，否则购物红包将失效。<br />
              可使用商品范围:购物红包仅支持用户通过抖音APP在小店平台、全球购平台购买特定商品时使用。特殊虚拟商品、拍卖商品、保险商品、定金预售的定金订单、广告投放商品以及《平台优惠券/购物红包禁用类目》中约定的类目商品等不可使用购物红包。<br />
              5、优惠同享:由于各类优惠活动规则不同，购物红包可同享的优惠以提交订单页面展示的信息为准。<br />
              6、订单退款:只有当一次性下单购买的货物全部成功退款时，该次下单使用的购物红包才可退还(退款时已使用红包有效期满的,购物红包不予退还)。例如:用户三个订单一并下单并使用了购物红包。只有前述3个订单全部成功退款，且您此前使用的红包尚在有效期内，平台将会在您成功退款时将红包予以退还。届时购物红包支持退还的情况下，退还红包的使用条件(如有效期等)均不变。如三个订单您只退款其中一个或两个订单，购物红包不会予以退还。<br />
              7、购物红包不可提现，不可转让，不可为他人付款。<br />
              8、一个订单中最多可叠加使用十个购物红包(平台可能因为服务器等原因临时调整购物红包可使用数量，具体以提交订单时可使用的红包数量为准)，平台将根据购物红包类型、购物红包到期时间及面额等综合为用广选取可使用购物红包。<br />
              9、红包部分商家不支持给用户开票。购物红包可能根据不同活动及不同APP而设有不同的使用规则,届时须关注相应的活动规则，与本规则不同的部分以具体活动规则为准。<br />
              10、平台购物红包是指电商平台(小店平台或全球购平台)向用户发放的购物红包。该类购物红包使用范围:可使用于电商平台指定商品。<br />
            </div>
          </div>
        </div>
      </scroll-view>
      <div
        class="flex pt-18 px-24 justify-content-space-between safe-area-padding"
        style="background: linear-gradient(180deg, #fefcf2 0%, #f9ebcd 100%); border-top: 1px solid #ffbb59"
      >
        <div
          class="w-282 h-84 text-32 font-700 text-#5a4809 flex-center rounded-10 mb-18"
          style="border: 1px solid #c8b982"
          @click="openRedPacket"
        >
          生成抖音会场码
        </div>
        <div
          class="w-400 h-84 text-32 font-700 text-white flex-center rounded-10 mb-18"
          style="background: linear-gradient(180deg, #fc5b54 0%, #f82d2a 100%)"
          @click="openPassword"
        >
          复制红包会场口令
        </div>
      </div>
    </div>
    <red-packet-popup ref="redPacketPopupRef" :code-data="codeData" />
    <password-popup ref="passwordPopupRef" :code-data="codeData" />
  </div>
</template>
<script>
import RedPacketPopup from '@/pages_activity/double-eleven/components/red-packet-popup.vue'
import { doubleEleven_code, doubleEleven_statistics } from '@/services/module/activity'
import { showToast } from '@/utils/tools'
import PasswordPopup from '@/pages_activity/double-eleven/components/password-popup.vue'

export default {
  components: {
    PasswordPopup,
    RedPacketPopup
  },
  data() {
    return {
      userData: {},
      codeData: {},
      keyList: [
        {
          key: 'gmv',
          name: '销售额'
        },
        {
          key: 'commission',
          name: '预估佣金'
        },
        {
          key: 'count',
          name: '订单数'
        }
      ]
    }
  },
  mounted() {
    this.getData()
    this.getCode()
  },
  onShareAppMessage() {
    return {
      title: '抖音超级双十一活动',
      path: `/pages_activity/double-eleven/index`
    }
  },
  methods: {
    async getData() {
      const {
        data: { data, errCode }
      } = await doubleEleven_statistics()
      console.log('getData', data, errCode)
      if (errCode === 0) {
        this.userData = data
      } else {
        showToast('网络错误')
      }
    },
    async getCode() {
      const {
        data: { data, errCode }
      } = await doubleEleven_code({ code: true })
      console.log('getCode', data, errCode)
      if (errCode === 0) {
        this.codeData = data
      } else {
        showToast('网络错误')
      }
    },
    openRedPacket() {
      this.$refs.redPacketPopupRef.onOpen()
    },
    openPassword() {
      this.$refs.passwordPopupRef.onOpen()
    }
  }
}
</script>

<style scoped></style>
