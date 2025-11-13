<template>
  <div class="min-h-screen bg-#f5f5f5">
    <div class="w-full p-24 box-border">
      <div v-for="(item, index) in walletList" :key="index" class="rounded-16 bg-#fff p-24 mb-24">
        <div class="flex justify-between items-center">
          <div class="c333 fs32 font-500">{{ matchWalletType(item) }}</div>
          <div class="c666 fs24 flex items-center" @click="onGoReflectDetail(item)">
            <span>数据明细</span>
            <img src="@cdn?d987037a9ffc" class="w-6 h-12 ml-8 mt-2" />
          </div>
        </div>
        <div class="flex justify-between items-end mt-40">
          <div class="flex-1">
            <div class="c333 fs24 opacity-80 flex items-center">
              可提现金额
              <img
                v-if="item.type === 'qp_wallet'"
                src="@cdn?cf80609a29d0"
                class="w-28 h-28 ml-8"
                @click="
                  openTips(
                    `可提现佣金 = 已入账订单的佣金 * 授权抖音号分成比例 当出现结算并退款的订单时，可能会出现负数`
                  )
                "
              />
            </div>
            <div class="mt-8 c333 num-font fs36 font-500">
              <span class="fs24">￥</span>{{ formatNumber(item.balance) }}
            </div>
          </div>
          <div class="flex-1">
            <div class="c333 fs24 opacity-80 flex items-center">
              待入账金额
              <img
                v-if="item.type !== ''"
                src="@cdn?cf80609a29d0"
                class="w-28 h-28 ml-8"
                @click="
                  openTips(
                    item.type === 'qp_wallet'
                      ? '待入账佣金 = 正常且未入账(包含已结算)的预估佣金 * 授权抖音号分成比例'
                      : undefined
                  )
                "
              />
            </div>
            <div class="mt-8 c333 num-font fs36 font-500">
              <span class="fs24">￥</span>{{ formatNumber(item.to_be_recorded) }}
            </div>
          </div>
          <div class="w-130 h-60 flex-center bg-#ff5628 cfff br30 fs24 font-600 mb-16" @click="onGoReflect(item)">
            提现
          </div>
        </div>
        <div v-if="item.isTeamWallet" class="mt-32 bg-#FAFAFA rounded-8 p-16 text-#86909C text-24">
          <span v-if="item.isTeamAdmin"
            >您团队已开启团队钱包结算，所有团队成员的<span class="text-#FF8214">切片佣金</span>将结算到你的<span
              class="text-#FF8214"
              >团队钱包</span
            >，若要关闭请到网站<span class="text-#FF8214">切片钱包设置</span></span
          >
          <span v-else
            >您团队已开启团队钱包结算，你的<span class="text-#FF8214">切片佣金</span>将结算到<span
              class="text-#FF8214"
              >团队钱包</span
            >，有疑问请联系团队管理员</span
          >
        </div>
      </div>
    </div>
    <!-- <wallet-notice-popup ref="walletNoticePopupRef" /> -->
  </div>
</template>

<script>
// import walletNoticePopup from '@/pagesB/mine/wallet/components/wallet-notice-popup'
import { cmmRoutes } from '@/routes'
import { gls, sls } from '@/utils/storage'
import { formatNumber } from '@/utils/tools'
import dayjs from 'dayjs'
import { teamInfo } from '@/services/module/team-view'
import { getWalletList, getWalletInfo } from '@/services/module/douke'

export default {
  name: 'Wallet',
  // components: { walletNoticePopup },
  data() {
    return {
      walletList: []
    }
  },
  onLoad() {
    // 2024.12.30 产品需求修改钱包文案 下掉该弹窗 先注释
    // this.handleWalletNoticePopup()
    this.getWalletList()
  },
  methods: {
    handleWalletNoticePopup() {
      // 每日只弹窗一次
      let today = dayjs().startOf('day').format('YYYY-MM-DD')
      let lastShownNotice = gls('lastShownNotice')
      if (lastShownNotice !== today) {
        sls('lastShownNotice', today)
        this.$nextTick(() => {
          this.$refs.walletNoticePopupRef.onOpen()
        })
      }
    },
    async getWalletList() {
      try {
        const [
          {
            data: { data: list }
          },
          {
            data: { data: info }
          },
          {
            data: { data: team }
          }
        ] = await Promise.all([
          getWalletList(),
          getWalletInfo({ wallet_type: 'section_wallet' }),
          teamInfo({}, true)
        ])

        if (!list || !info) {
          uni.showToast({ title: '获取钱包数据失败', icon: 'none' })
          return
        }

        info.type = 'qp_wallet'
        info.isTeamWallet = team.settlement_status == 1
        info.isTeamAdmin = team.if_admin

        list.push(info)
        this.walletList = list
      } catch (error) {
        console.error('获取钱包数据异常：', error)
        uni.showToast({ title: '获取钱包数据异常，请稍后重试', icon: 'none' })
        this.walletList = []
      }
    },

    matchWalletType({ type, isTeamAdmin }) {
      if (isTeamAdmin && type === 'qp_wallet') {
        return '切片团队钱包'
      }
      const typeList = [
        { name: '蝉选钱包', type: '' },
        { name: '抖客钱包', type: 'pangolin_wallet' },
        { name: '切片钱包', type: 'qp_wallet' }
      ]
      const name = typeList.find((item) => item.type === type)?.name ?? '蝉选钱包'
      return name
    },
    onGoReflect({ is_withdraw, type }) {
      if (type !== 'qp_wallet' && !is_withdraw) {
        uni.showToast({ title: '今日已提现过了', icon: 'none' })
        return
      }
      if (type === 'qp_wallet') {
        cmmRoutes.nav2_qp_wallet()
      } else {
        console.log(type, '122222')
        cmmRoutes.nav2_mine_reflect(type)
      }
    },
    onGoReflectDetail({ type }) {
      if (type === 'qp_wallet') {
        cmmRoutes.nav2_qp_wallet_detail()
      } else {
        cmmRoutes.nav2_mine_reflect_detail(type)
      }
    },
    openTips(content) {
      // 默认提示内容
      const defaultContent =
        '每月25日入账上个自然月"已结算"的正常订单，被判断为违规的订单，抖音不给予结算。订单佣金入账到抖客钱包的可提现金额，平台收取订单结算佣金的2%作为服务费。'
      const finalContent = content === undefined || content === null ? defaultContent : content

      uni.showModal({
        title: '提示',
        content: finalContent,
        confirmText: '我知道了',
        confirmColor: '#ff7752',
        showCancel: false
      })
    },
    formatNumber
  }
}
</script>
