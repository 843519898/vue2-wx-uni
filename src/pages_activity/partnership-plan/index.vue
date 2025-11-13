<template>
  <div class="page-bg h-auto relative w-screen overflow-x-hidden bg-#F9F9F9">
    <!--    <div class="fixed z-1000">-->
    <!--      <button @click="change(0)">没级</button>-->
    <!--      <button @click="change(1)">初级</button>-->
    <!--      <button @click="change(2)">高级</button>-->
    <!--    </div>-->
    <!--    <img class="w-full h-1220 absolute top-0" src="@cdn?78439f555303" alt="" />-->
    <img class="w-112 h-176 right-0 absolute top-500" src="@cdn?a65b8fbbf94b" alt="" />
    <img class="w-240 h-420 left-0 absolute top-340" src="@cdn?8f038a428e16" alt="" />
    <img class="w-652 h-406 absolute -right-100 top-0" src="@cdn?fd450fd1ba3b" alt="" />
    <div
      class="fixed right-0 top-400 w-72 h-48 c-#666 text-24 flex-center z-3"
      style="
        background: rgb(255 255 255 / 50%);
        border-radius: 20px 0 0 20px;
        box-shadow: 0 4px 20px 0 rgb(0 0 0 / 10%);
      "
      @click="openCustom"
    >
      客服
    </div>
    <div>
      <u-navbar :auto-back="true" placeholder :bg-color="bgColor" @leftClick="leftClick">
        <div slot="left" class="u-nav-slot">
          <img src="@cdn?bd0ddda052b4" class="w-18 h-34" />
        </div>
        <div slot="center" class="u-nav-slot">
          <div v-if="bgChangeFlag" class="c-#333 text-34 font-500">蝉选·合伙人计划</div>
        </div>
      </u-navbar>
    </div>
    <div class="flex items-center flex-col mt-20">
      <img class="w-688 h-210" src="@cdn?a09579c03d33" alt="" />
      <template v-if="!whetherApply">
        <img class="w-448 h-92 mt-48" src="@cdn?edb2d0d0da24" alt="" @click="apply" />
        <carousel-box ref="carouselBoxRef" />
      </template>
      <template v-else>
        <div class="w-full px-30 box-border z-1">
          <div
            class="z-1 mt-64 box-border h-84 w-full flex items-center justify-between p-30"
            style="
              background: linear-gradient(75deg, #fff7f4 10.35%, #fffbfa 89.65%);
              border: 1px solid rgb(255 255 255 / 0%);
              border-radius: 12px;
            "
          >
            <div class="flex items-center">
              <div class="text-24 font-600 c-#333">恭喜您！已成为合伙人 🎉</div>
              <div class="ml-30 text-24 c-#333 opacity-85">已解锁{{ equityNumber }}大权益</div>
            </div>
            <div class="flex cursor-pointer items-center">
              <img class="h-24 w-24" src="@cdn?cc6c28546e0e" alt="" />
              <button
                open-type="share"
                class="ml-4 text-24 c-#FF5110 p-0 m-0 border-none bg-transparent rounded-0 shareBtn"
              >
                分享
              </button>
            </div>
          </div>
        </div>
      </template>
    </div>
    <div class="px-30 w-full box-border relative z-2 mt-30">
      <div class="p-32 bg-#fff rounded-20">
        <div class="flex items-end">
          <img class="w-220 h-48" src="@cdn?866d29f61232" alt="" />
          <img v-if="isPrimary" class="ml-6 h-40 w-88" src="@cdn?7b7904b0ea58" alt="" />
          <img v-else class="w-120 h-40 ml-5" src="@cdn?34771c9bba91" alt="" @click="lockTip" />
        </div>
        <div class="mt-32">
          <div class="w-full py-32 pl-20 pr-48 flex justify-between items-center bg-#FFF7F5 box-border rounded-12">
            <div class="flex">
              <img class="w-84 h-84" src="@cdn?e7d178b6e633" alt="" />
              <div class="ml-20">
                <div class="text-32 c-#1D2129">橱窗自动高佣</div>
                <div class="text-20 c-#86909C mt-16">橱窗商品自动检测&换最高佣</div>
              </div>
            </div>
            <div
              :class="[
                isPrimary
                  ? isOpenHighCommission
                    ? 'c-#FF5110 bg-transparent border-2 border-solid border-#FF5110'
                    : 'c-#fff bg-#FF7752'
                  : 'c-#FFDCCC bg-#FFBBA9'
              ]"
              class="w-168 text-22 h-60 font-600 rounded-8 flex-center relative"
              @click="goPage('commission')"
            >
              <div>{{ isOpenHighCommission ? '已开启' : '一键换高佣' }}</div>
              <div
                v-if="!isOpenHighCommission"
                class="absolute -right-32 -top-28 w-168 h-36 text-18 c-#fff font-600 flex-center"
              >
                <div class="z-1 relative">预估多赚 ￥{{ total_increase_commission }}</div>
                <img class="absolute right-0 top-0 w-168 h-36" src="@cdn?b3c6a4c51647" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div class="w-full py-32 pl-20 pr-48 flex justify-between items-center bg-#FFF7F5 box-border rounded-12">
            <div class="flex">
              <div class="flex-center p-14 bg-#fff w-84 h-84 box-border rounded-12">
                <img class="w-56 h-56" src="@cdn?7266262c1071" alt="" />
              </div>
              <div class="ml-20">
                <div class="text-32 c-#1D2129">全量商品监控</div>
                <div class="text-20 c-#86909C mt-16">商品佣金变化实时监控</div>
              </div>
            </div>
            <div
              :class="[isPrimary ? 'c-#fff bg-#FF7752' : 'c-#FFDCCC bg-#FFBBA9']"
              class="w-168 text-22 h-60 font-600 rounded-8 flex-center relative"
              @click="goPage('inform')"
            >
              <div>立即开启</div>
            </div>
          </div>
        </div>
      </div>
      <div class="p-32 bg-#fff rounded-20 mt-32">
        <div class="flex items-center justify-between">
          <div class="flex items-end">
            <img class="w-220 h-48" src="@cdn?48060d99fed7" alt="" />
            <template v-if="beApply">
              <div class="ml-20 flex items-center">
                <img class="icon h-30 w-30" src="@cdn?0059daf4acd1" alt="" />
                <div class="ml-12 text-24 c-#333333">正在为您解锁权益，请稍等...</div>
              </div>
            </template>
            <template v-else>
              <img v-if="isSenior" class="ml-6 h-40 w-88" src="@cdn?7b7904b0ea58" alt="" />
              <img v-else class="w-120 h-40 ml-5" src="@cdn?34771c9bba91" alt="" @click="lockTip" />
            </template>
          </div>
          <div v-if="isSenior && !beApply" class="flex text-20 c-#86909C">
            权益到期时间：{{ equityExpirationTime }}
          </div>
        </div>
        <!--        <div v-if="!isSenior && isPrimary && !beApply" class="mt-34">-->
        <!--          <div-->
        <!--            style="-->
        <!--              background: linear-gradient(180deg, #fff2ee 0%, rgb(255 255 255 / 0%) 100%);-->
        <!--              border: 3rpx solid #fff;-->
        <!--              border-radius: 24rpx;-->
        <!--              box-shadow: 0 60rpx 190rpx 0 rgb(78 89 105 / 8%);-->
        <!--            "-->
        <!--            class="w-full p-30 flex justify-between items-center box-border rounded-12"-->
        <!--          >-->
        <!--            <div class="c-#86909C text-24">GMV提升500即可解锁</div>-->
        <!--            <div class="flex" @click="goSelection">-->
        <!--              <div class="c-#FF734D text-24">去带货</div>-->
        <!--              <img class="w-32 h-32" src="@cdn?e6b752d582bc" alt="" />-->
        <!--            </div>-->
        <!--          </div>-->
        <!--        </div>-->
        <div class="mt-32">
          <div class="w-full py-32 pl-20 pr-48 flex justify-between items-center bg-#F9F9F9 box-border rounded-12">
            <div class="flex">
              <img class="w-84 h-84" src="@cdn?c1157d3a5914" alt="" />
              <div class="ml-20">
                <div class="text-32 c-#1D2129">蝉妈妈会员1个月</div>
                <div class="text-20 c-#86909C mt-16">让赚钱快人一步</div>
              </div>
            </div>
            <div
              :class="[whetherCmmMemberClaim ? 'c-#fff bg-#FF7752' : 'c-#FFDCCC bg-#FFBBA9']"
              class="w-168 text-22 h-60 font-600 rounded-8 flex-center relative"
              @click="claimMember"
            >
              <div>
                {{ isClaimMember ? '已领取' : '立即领取' }}
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16">
          <div
            class="w-full py-32 pl-20 pr-64 flex justify-between items-center bg-#F9F9F9 box-border rounded-12"
            @click="openManager"
          >
            <div class="flex">
              <img class="w-84 h-84" src="@cdn?d29b12db5f36" alt="" />
              <div class="ml-20">
                <div class="text-32 c-#1D2129">专属商务经理</div>
                <div class="text-20 c-#86909C mt-16">咨询快人一步</div>
              </div>
            </div>
            <img class="w-32 h-32" src="@cdn?4dff42c0c60c" alt="" />
          </div>
        </div>
        <div class="mt-16">
          <div
            class="w-full py-32 pl-20 pr-64 flex justify-between items-center bg-#F9F9F9 box-border rounded-12"
            @click="openMaterial"
          >
            <div class="flex">
              <img class="w-84 h-84" src="@cdn?9d06a9bcea37" alt="" />
              <div class="ml-20">
                <div class="text-32 c-#1D2129">全量素材礼包</div>
                <div class="text-20 c-#86909C mt-16">真人实拍全是干货</div>
              </div>
            </div>
            <img class="w-32 h-32" src="@cdn?4dff42c0c60c" alt="" />
          </div>
        </div>
      </div>
      <div
        v-if="isPrimary && !beApply"
        class="p-32 bg-#fff rounded-20 flex flex-col items-center mt-32"
        style="
          background: linear-gradient(180deg, #fff2ee 0%, rgb(255 255 255 / 10000%) 100%);
          filter: drop-shadow(0 30px 95px rgb(78 89 105 / 8%));
        "
      >
        <div class="w-full flex justify-start">
          <img v-if="isSenior" class="w-266 h-48" src="@cdn?c551f36277cd" alt="" />
          <img v-else class="w-305 h-48" src="@cdn?3b449b03d076" alt="" />
        </div>
        <div class="mt-40 w-full">
          <div class="flex justify-between text-32 c-#86909C">
            <div>
              {{ isSenior ? '本月' : '提升' }} GMV {{ nextLevelGmv / 100 }} 自动{{ isSenior ? '续期' : '解锁' }}
            </div>
            <div>
              <span class="c-#333 font-600">{{ thisMonthGmv / 100 }}</span> /{{ nextLevelGmv / 100 }}
            </div>
          </div>
          <div class="relative mt-32 h-32 w-full overflow-hidden rounded-34 bg-#F2F2F2">
            <div class="absolute left-0 top-0 h-full bg-#FF7752" :style="{ width: gmvRatio + '%' }"></div>
          </div>
        </div>
        <div
          class="w-376 h-70 box-border flex-center c-#fff mt-64 text-28 font-500"
          style="background: linear-gradient(180deg, #ff7e62 0%, #ed431e 100%), #ff5628; border-radius: 6px"
          @click="goSelection"
        >
          {{ thisMonthGmv >= nextLevelGmv ? '已续期' : '去提升' }}
        </div>
      </div>
      <div class="p-32 bg-#fff rounded-20 mt-32 c-#666 text-24">
        <img class="w-346 h-54" src="@cdn?970d1675b9e0" alt="" />
        <div class="font-500 c-#333">
          参与本次【合伙人计划】活动前，请用户详细阅读活动规则及相关条款。凡参与此活动，则视为用户已阅读、理解并同意活动规则全部内容。
        </div>
        <div class="mt-40 c-#333">一、活动参与方式</div>
        <div>进入活动页面并且完成账号授权</div>
        <div class="mt-10 c-#333 mt-24">二.活动规则和内容解释</div>
        <div>
          1.“蝉选合伙人权益”
          <br />“初级权益”
          <br />
          (1)橱窗自动升佣，指您可以选择“一键升佣”，将自身橱窗商品替换为蝉选高佣链接，提升收益 <br />
          (2)全量商品监控，指您可以自由选择需要监控的商品，随时可以了解商品高佣、商品爆单提醒，每日战报以及业绩推动等
          <br />“高级合伙人权益” <br />
          (1)蝉妈妈会员，指您可以免费获取蝉妈妈个人版本一个月会员使用时间（如果当前账号会员版本已经超过，您可以使用其他账号参与或者只获取其他权益）
          <br />
          (2)专属商务经理，指您可以获得1v1专业的达人服务 <br />
          (3)全量素材礼包，指您可以获取蝉选专业拍摄的全量商品素材
          <br />2.“初级权益”在完成抖音达人账号授权后自动下发给当前账号，“高级权益”需要首次授权抖音达人账号满足条件橱窗近30日GMV>=1000或者出单数>=100，在完成“账号关联”后，即可获取对应权益。
          <br />a.当账号激活“初级权益”未获得“高级权益”时，要解锁高级权益就需要授权达人账号提升GMV超过上个30天的500，每日会更新数据，当符合条件时就会自动获取“高级权益”
          <br />b.初级权益”授权后获取的有效期为永久，“高级权益”授权后获取的有效期为1个月；当账号激活所有权益时，后续需要维持权益有效期需要保持带货活跃度*（从获取权益日期开始下一个30日周期GMV提升500，如果未满足提升条件，那么则需要等待下一个30日周期GMV提升，符合要求则可以获得权益）
          <br />c.权益有效期在您参与活动期间，如果您未进行权益领取，那么失效后将不会在有权益延期，活动到期和不符合续期要求后，相关权益将会失效
          <br />3.凡参与本次活动，即表示您完全且无条件接受本条款与条件并同意受其约束，您必须遵守活动的相关规则，不得使用任何包括但不限于舞弊、扰乱系统、篡改设备数据、提供虚假信息、侵犯第三方合法权益、违反诚实信用原则等一系列行为、及平台认为的其他不正当手段参加活动，一经证实作弊，活动方有权删除您获得权益的相关记录，并且取消您相关权益。
        </div>
        <div class="mt-24 mb-16 c-#333">三.常见问题解答</div>
        <div class="">
          Q：权益有效期？
          <br />A：“初级权益”授权后获取的有效期为永久，“高级权益”授权后获取的有效期为1个月 <br />Q：权益的续费
          <br />A：当账号激活所有权益时，后续需要维持权益有效期需要保持带货活跃度*（从获取权益日期开始下一个30天周期GMV提升500）
          <br />Q：活动时间 <br />A：目前长期有效
          <div class="mt-20">最终解释以官方为准,其他问题，可以联系客服!</div>
        </div>
      </div>
      <div class="w-full" style="height: calc(50px + env(safe-area-inset-bottom))"></div>
    </div>
    <div v-if="!whetherApply" class="fixed bottom-0 pb-safe w-full z-99 box-border bg-#fff">
      <div
        class="px-40 py-14 flex-center w-full box-border"
        style="background: #fff; box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%)"
      >
        <img class="w-770 h-92" src="@cdn?76c7f63d09c0" alt="" @click="apply" />
      </div>
    </div>
    <div class="h-150 w-full"></div>
    <code-dialog ref="codeDialogRef" />
    <add-dy-dialog ref="addDyDialogRef" :source="source" @refresh="refresh" @applyDone="applyDone" />
  </div>
</template>
<script>
import carouselBox from '@/pages_activity/partnership-plan/components/carousel-box.vue'
import AddDyDialog from '@/pages_activity/partnership-plan/components/add-dy-dialog.vue'
import CodeDialog from '@/pages_activity/components/common/code-dialog.vue'
import { checkFirstDataSync, getMemberClaim, getPartnershipPlanData } from '@/services/module/activity'
import { reportWxEvent, trackEvent } from '@/common/event'
import { showToast } from '@/utils/tools'
import { getTotalIncCommission } from '@/services/module/store'
import { mapGetters } from 'vuex'
import timeout from '@/utils/timeout'

export default {
  components: {
    CodeDialog,
    carouselBox,
    AddDyDialog
  },
  data() {
    return {
      scrollTop: 0,
      infoObj: {},
      beApply: false,
      total_increase_commission: '9999+',
      bgColor: 'rgba(255, 255, 255, 0)',
      bgChangeFlag: false,
      source: 'cx'
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    showTitle() {
      return this.scrollTop > 100
    },
    whetherApply() {
      return this.infoObj?.whether_apply ?? false
    },
    isPrimary() {
      return ['primary', 'senior'].includes(this.infoObj?.equity_level ?? '')
    },
    isSenior() {
      return ['senior'].includes(this.infoObj?.equity_level ?? '')
    },
    equityExpirationTime() {
      const time = this.infoObj?.equity_expiration_time ?? ''
      return time.match(/^.{10}/)
    },
    whetherCmmMemberClaim() {
      return this.infoObj?.whether_cmm_member_claim ?? false
    },
    nextLevelGmv() {
      return this.infoObj?.next_level_gmv ?? 0
    },
    thisMonthGmv() {
      return this.infoObj?.this_month_gmv ?? 0
    },
    gmvRatio() {
      const ratio = (this.infoObj?.this_month_gmv / this.infoObj?.next_level_gmv) * 100
      if (ratio > 100) return 100
      else return ratio
    },
    isClaimMember() {
      return this.isSenior && !this.whetherCmmMemberClaim
    },
    isOpenHighCommission() {
      return this.info?.sys_config?.auto_change_cosratio?.status === 2
    },
    equityNumber() {
      if (['senior'].includes(this.infoObj?.equity_level ?? '')) {
        return 5
      } else if (['primary'].includes(this.infoObj?.equity_level ?? '')) {
        return 2
      } else {
        return 0
      }
    }
  },
  onShareAppMessage() {
    return {
      title: '合伙人计划，蝉妈妈会员免费领',
      imageUrl: require('@cdn?a6747eccde48'),
      path: `pages_activity/partnership-plan/index`
    }
  },
  onHide() {
    this.$refs.carouselBoxRef.stopFlag = true
  },
  onShow() {
    this.$refs.carouselBoxRef.stopFlag = false
  },
  onPageScroll(e) {
    this.scrollTop = e.scrollTop
    const p = 180

    if (this.scrollTop > p) {
      this.bgChangeFlag = true
      this.bgColor = `rgba(255, 255, 255, 100)`
    } else {
      this.bgChangeFlag = false
      this.bgColor = `rgba(255, 255, 255, 0)`
    }
  },
  async onLoad(e) {
    this.source = e?.source ?? 'cx'
    await this.getData()
    if (!this.isPrimary) this.$refs.carouselBoxRef.carouseTimeInterval()
    if (this.isPrimary || this.isSenior) this.getCommission()
  },
  methods: {
    async lockTip() {
      if (this.whetherApply) {
        const result = await uni.showModal({
          title: '权益解锁',
          confirmColor: '#ff7752',
          confirmText: '去提升',
          cancelText: '我知道了',
          content: 'GMV提升>500，即可解锁'
        })
        if (result[0]) {
          // 报错
          return
        } else {
          const { confirm } = result[1]
          if (confirm) {
            this.goSelection()
          }
        }
      } else {
        const result = await uni.showModal({
          title: '权益解锁',
          confirmColor: '#ff7752',
          confirmText: '立即授权',
          cancelText: '我知道了',
          content: '授权抖音号，成为合伙人后即可解锁'
        })
        if (result[0]) {
          // 报错
          return
        } else {
          const { confirm } = result[1]
          if (confirm) {
            this.apply()
          }
        }
      }
    },
    leftClick() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      }
    },
    openCustom() {
      this.$refs.codeDialogRef.open({
        url: require('@cdn?457475e79897'),
        text: '保存二维码联系客服'
      })
    },
    openManager() {
      reportWxEvent('partnershipplan_click_businessmanager')
      trackEvent('PartnershipPlan', 'Click', 'BusinessManager')
      if (!this.isSenior) {
        showToast('请先解锁权益')
        return
      }
      this.$refs.codeDialogRef.open({
        url: 'https://cdn-static.chanmama.com/sub-module/static-file/e/e/33a9943ecf',
        text: '保存二维码微信扫码联系'
      })
    },
    openMaterial() {
      reportWxEvent('partnershipplan_click_fullmaterialgift')
      trackEvent('PartnershipPlan', 'Click', 'FullMaterialGift')
      if (!this.isSenior) {
        showToast('请先解锁权益')
        return
      }
      this.$refs.codeDialogRef.open({
        url: 'https://cdn-static.chanmama.com/sub-module/static-file/3/2/24ffe2d777',
        text: '扫码获取素材内容'
      })
    },
    async claimMember() {
      reportWxEvent('partnershipplan_click_cmmvipmonth')
      trackEvent('PartnershipPlan', 'Click', 'CMMVipMonth')
      if (!this.isSenior && !this.isPrimary) {
        showToast('请先完成绑定进行解锁')
        return
      }
      if (this.isPrimary && !this.isSenior) {
        showToast('GMV提升500即可解锁')
        return
      }
      if (this.isSenior && !this.whetherCmmMemberClaim) {
        showToast('已领取过权益,请勿重复领取')
        return
      }
      const {
        data: { code, msg }
      } = await getMemberClaim()
      if (code === 0) {
        showToast('会员领取成功，去蝉妈妈使用吧!')
      } else {
        showToast(msg)
      }
      await this.refresh()
    },
    async refresh() {
      await this.getData()
    },
    goSelection() {
      uni.navigateTo({
        url: `/pagesC/selectGoods/index`
      })
    },
    async getCommission() {
      const {
        data: { data }
      } = await getTotalIncCommission({ access_id: [] })
      this.total_increase_commission = data?.total_increase_commission ?? 0
    },
    goPage(val) {
      if (val === 'inform') {
        reportWxEvent('partnershipplan_click_fullproductmonitor')
        trackEvent('PartnershipPlan', 'Click', 'FullProductMonitor')
      } else if (val === 'commission') {
        reportWxEvent('partnershipplan_click_windowautohigh')
        trackEvent('PartnershipPlan', 'Click', 'WindowAutoHigh')
      }
      if (!this.isPrimary) {
        showToast('请先完成绑定进行解锁')
        return
      }
      if (val == 'commission') {
        uni.navigateTo({
          url: `/pagesA/displayWindow/newIndex?isAllSelectGoods=true`
        })
      }
      if (val == 'inform') {
        uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
      }
    },
    applyDone() {
      this.beApply = true
      this.refresh()
      this.workTime()
    },
    async workTime() {
      await timeout(1000)
      const {
        data: { data }
      } = await checkFirstDataSync()
      if (data === true) {
        await this.getData(true)
        this.beApply = false
      } else {
        await this.workTime()
      }
    },
    async apply() {
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      this.$refs.addDyDialogRef.onOpen()
      // const res = await partnershipPlanApply({
      //   author_id: '',
      //   source: 'cx'
      // })
    },
    async getData(needToast = false) {
      const {
        data: { data }
      } = await getPartnershipPlanData()
      console.log(data)
      this.infoObj = data
      if (needToast) {
        if (this.infoObj.equity_level === 'senior') {
          showToast('高级权益解锁成功')
        } else {
          showToast('暂未符合解锁条件')
        }
      }
    },
    change(val) {
      if (val == 0) {
        this.infoObj.equity_level = ''
        this.infoObj.whether_apply = false
      } else if (val == 1) {
        this.infoObj.equity_level = 'primary'
        this.infoObj.whether_apply = true
      } else if (val == 2) {
        this.infoObj.equity_level = 'senior'
        this.infoObj.whether_apply = true
        this.infoObj.whether_cmm_member_claim = true
        this.infoObj.this_month_gmv = 588000
        this.infoObj.next_level_gmv = 1000000
        this.infoObj.equity_expiration_time = '2024.08.01'
      }
    }
  }
}
</script>

<style scoped lang="scss">
.page-bg {
  background-image: url('~@cdn?78439f555303');
  background-repeat: no-repeat;
  background-size: 100% auto;
}

button.shareBtn {
  &::after {
    border: none;
  }
}
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.icon {
  animation: spin 2s linear infinite;
}
</style>
