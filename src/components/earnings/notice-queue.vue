<template>
  <div>
    <!-- 授权过期 -->
    <div v-if="showExpired" class="box relative pl-24 pr-32">
      <div class="flex justify-between items-center h-full">
        <div class="flex align-items-center">
          <img src="@cdn?23dadafdcb1e" class="w-48 h-48" alt="" />
          <div class="text-24 text-#333 text-center leading-36 ml-12">
            {{ expiredAuthorNum }}个抖音号授权过期，影响订单数据统计
          </div>
        </div>
        <div
          class="w-102 h-48 rounded-200 bg-#ff5628 text-24 text-white flex-center-col font-500"
          @click="openList"
        >
          去授权
        </div>
      </div>
      <!-- 关闭按钮 -->
      <img src="@cdn?0c9793712aed" class="absolute -right-12 -top-12 w-32 h-32" alt="" @click="onClose" />
    </div>
    <!-- 自动升佣 -->
    <div v-else-if="showAuto" class="box relative pl-24 pr-32">
      <div class="flex justify-between items-center h-full">
        <div class="flex align-items-center">
          <img src="@cdn?23dadafdcb1e" class="w-48 h-48" alt="" />
          <div class="text-24 text-#333 text-center leading-36 ml-12">开启自动升佣：实时监测，提升商品佣金</div>
        </div>
        <div
          class="w-102 h-48 rounded-200 bg-#ff5628 text-24 text-white flex-center-col font-500"
          @click="setNoticeConfig"
        >
          去开启
        </div>
      </div>
      <!-- 关闭按钮 -->
      <img src="@cdn?0c9793712aed" class="absolute -right-12 -top-12 w-32 h-32" alt="" @click="onCloseAuto" />
    </div>
    <!-- 高佣通知 -->
    <div v-else-if="showNotice" class="box relative pl-24 pr-32">
      <div class="flex justify-between items-center h-full">
        <div class="flex align-items-center">
          <img src="@cdn?23dadafdcb1e" class="w-48 h-48" alt="" />
          <div class="text-24 text-#333 text-center leading-36 ml-12">开启商品高佣通知，随时掌握商品佣金情况</div>
        </div>
        <div
          class="w-102 h-48 rounded-200 bg-#ff5628 text-24 text-white flex-center-col font-500"
          @click="setNoticeConfig"
        >
          去开启
        </div>
      </div>
      <!-- 关闭按钮 -->
      <img src="@cdn?0c9793712aed" class="absolute -right-12 -top-12 w-32 h-32" alt="" @click="onCloseNotice" />
    </div>
    <!-- 抖音号授权过期弹窗 -->
    <auth-expired-popup
      ref="authExpiredPopupRef"
      :auto-open="false"
      @showQuene="onShowQuene"
      @close="onClose"
    ></auth-expired-popup>
  </div>
</template>

<script>
import AuthExpiredPopup from '@/components/home/auth-expired-popup'
import { mapGetters } from 'vuex'
import { getBlastConfig } from '@/services/module/user'
import dayjs from 'dayjs'
import { gls, sls } from '@/utils/storage'
import { uSwitchSetConfig, uSwitchPopupCheck } from '@/services/module/user'

export default {
  name: 'NoticeQueue',
  components: { AuthExpiredPopup },
  data() {
    return {
      expiredAuthorNum: 0,
      showExpired: false,
      showAuto: false,
      showNotice: false,
      canShowAuto: false
    }
  },
  computed: {
    ...mapGetters('user', ['info']),
    showAutoHighCommission() {
      return this.canShowAuto && this.showAuto
    }
  },
  mounted() {
    this.getCanShowDialog()
  },
  methods: {
    // 初始化
    async noticeInit() {
      await this.getUswitchConfigApi()
      await this.getConfigApi()
    },
    onShowQuene(num) {
      this.showExpired = true
      this.expiredAuthorNum = num
    },
    openList() {
      this.$refs.authExpiredPopupRef.eariningOpen()
    },
    onClose() {
      this.showExpired = false
      this.$refs.authExpiredPopupRef.setCuurentClosePopupTime()
    },
    // 自动升佣
    async getUswitchConfigApi() {
      const date = dayjs().format('YYYY-MM-DD')
      if (this.info?.sys_config?.auto_change_cosratio?.status === 1 && gls('isShowBottomCommisionPopup') != date) {
        this.showAuto = true
      }
    },
    // 高佣通知
    async getConfigApi() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBlastConfig()
        const date = dayjs().format('YYYY-MM-DD')
        if (gls('isShowBottomNoticePopup') != date && data?.cosratio_change_status !== 1) {
          this.showNotice = true
        }
      } catch (e) {
        console.log(e)
      }
    },
    // 高佣通知开启
    async setNoticeConfig() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'auto_change_cosratio',
          status: 2
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '开启成功',
          icon: 'none'
        })
        this.showNotice = false
      } catch (e) {
        console.log(e)
      }
    },
    // 自动升佣关闭
    onCloseAuto() {
      const date = dayjs().format('YYYY-MM-DD')
      sls('isShowBottomCommisionPopup', date)
      this.showAuto = false
    },
    // 高佣通知关闭
    onCloseNotice() {
      const date = dayjs().format('YYYY-MM-DD')
      sls('isShowBottomNoticePopup', date)
      this.showNotice = false
      this.getUswitchConfigApi()
    },
    onCommision() {
      uni.navigateTo({
        url: '/pagesA/singleBlasting/index'
      })
    },
    // 接口控制是否展示自动换高佣弹窗
    async getCanShowDialog() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await uSwitchPopupCheck({
          scene: 'autoHighCommissionDialog'
        })
        if (errCode !== 0) {
          return {}
        }
        this.canShowAuto = !!data?.show
      } catch (e) {
        console.log(e)
        return false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  height: 96rpx;
  background: linear-gradient(
    265deg,
    rgb(255 247 241 / 50%) -14.93%,
    rgb(255 224 213 / 50%) 89.95%,
    rgb(255 237 227 / 50%) 89.95%
  );
  border: 2rpx solid #ffd9cc;
  border-radius: 24rpx;
  backdrop-filter: blur(30rpx);
}
</style>
