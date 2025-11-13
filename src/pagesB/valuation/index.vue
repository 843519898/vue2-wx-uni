<template>
  <div v-if="token">
    <div class="bg-page">
      <div
        class="fixed bottom-0 left-0 right-0 pt-100 flex align-items-center flex-direction-column safe-area-padding"
        style="background: linear-gradient(180deg, rgb(255 51 51 / 0%) 0%, #f33 100%)"
      >
        <img src="@cdn?16d86e5c66a0" class="w-380 h-380 img-animation" @click="onClickButton" />
        <img
          v-if="historyList.length > 0"
          src="@cdn?b4eab0474d06"
          class="absolute right-0 top-188 w-128 h-58"
          @click="onHistory"
        />
        <div v-if="douCurrent.author_id" class="fs32 cfff font-weight-700 pb24 flex-center nowrap">
          <div class="w-48 h-48 bg-f rounded-full flex-center">
            <img :src="douCurrent.info.avatar_medium" class="w-42 h-42 rounded-full" />
          </div>
          <div class="ml16 mr8">{{ douCurrent.info.nickname }}</div>
          <u-button
            type="primary"
            color="#ffffff"
            :custom-style="{
              width: '90rpx',
              height: '40rpx',
              borderRadius: '50rpx',
              color: '#fff',
              border: '3rpx solid #fff',
              fontSize: '20rpx',
              fontWeight: 600,
              background: 'transparent',
              padding: 0
            }"
            @click="onChangeDou()"
          >
            <img src="@cdn?6c4b4314af41" class="w-24 h-24 mr4" />
            切换
          </u-button>
        </div>
      </div>
      <add-dou-popup ref="addDouPopupRef" @onSuccess="onSuccessDou" @onAddDou="onAddDou"></add-dou-popup>
    </div>
  </div>
  <div v-else class="h-screen w-screen bg-#E2E2E2" @click="goLogin">
    <img src="@cdn?522490d9712b" alt="" class="w-full mb-40" mode="widthFix" />
    <img src="@cdn?23c868f4e89b" alt="" class="w-full fixed bottom-0 left-0 right-0" mode="widthFix" />
  </div>
</template>
<script>
import AddDouPopup from './components/add-dou-popup.vue'
import { getEvaluationLog } from '@/services/module/evaluation'
import { sls } from '@/utils/storage'
import { reportWxEvent, trackEvent } from '@/common/event'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'

export default {
  components: { AddDouPopup },
  data() {
    return {
      douCurrent: {
        author_id: '',
        info: {}
      },
      historyList: []
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  watch: {
    token: {
      handler(v) {
        if (v) {
          this.getDouList()
          this.getHistoryList()
        }
      }
    }
  },
  onLoad(option) {
    sls('isValuationRegisterUser', true)
    this.getDouList(option?.author_id)
    this.getHistoryList()
    reportWxEvent('accountvaluationactivitypage_view_')
    trackEvent('Accountvaluationactivitypage', 'View')
  },
  onShow(options) {
    let pages = getCurrentPages()
    let prePage = pages[pages.length - 1]
    if (prePage?.data?.backSuccessInfo) {
      this.getDouList()
      this.getHistoryList()
      prePage.data.backSuccessInfo = false
    }
  },
  onShareAppMessage() {
    return {
      title: '免费账号评估！全面了解你的账号情况',
      imageUrl: require('@cdn?27ac783b98f0'),
      path: `pagesB/valuation/index?channel_id=10021`
    }
  },
  methods: {
    goLogin() {
      cmmRoutes.nav2_login()
    },
    async getDouList(author_id) {
      this.$nextTick(() => {
        this.$refs.addDouPopupRef?.getDouList().then((res) => {
          if (author_id) {
            this.douCurrent = res.filter((item) => item.author_id == author_id)[0] ?? { author_id: '', info: {} }
          } else {
            this.douCurrent = res[0] ?? { author_id: '', info: {} }
          }
        })
      })
    },
    onClickButton() {
      if (!this.token) {
        cmmRoutes.nav2_login()
        return
      }
      if (!this.douCurrent?.author_id) {
        this.$refs.addDouPopupRef?.onAddDou()
        return
      }
      reportWxEvent('accountvaluationactivitypage_click_immediateassessment')
      trackEvent('Accountvaluation activitypage', 'Click', 'Immediateassessment')
      uni.navigateTo({
        url: `/pagesB/valuation/generate?avatar_medium=${encodeURIComponent(
          this.douCurrent.info.avatar_medium
        )}&nickname=${this.douCurrent.info.nickname}&author_id=${this.douCurrent.author_id}`
      })
    },
    onChangeDou() {
      reportWxEvent('accountvaluationactivitypage_click_switch')
      trackEvent('Accountvaluation activitypage', 'Click', 'Switch')
      this.$refs.addDouPopupRef.onOpen(this.douCurrent)
    },
    onSuccessDou(j) {
      this.douCurrent = j
    },
    onAddDou(j) {
      this.douCurrent = j
      this.onClickButton()
    },
    onHistory() {
      reportWxEvent('accountvaluationactivitypage_click_valuationhistory')
      trackEvent('Accountvaluation activitypage', 'Click', 'Valuationhistory')
      uni.navigateTo({
        url: '/pagesB/valuation/history'
      })
    },
    async getHistoryList() {
      try {
        const {
          data: { data, errCode }
        } = await getEvaluationLog(undefined, false)
        this.historyList = data?.list
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss">
.bg-page {
  min-height: 100vh;
  background: url('~@cdn?6d3ebf3ccd64') no-repeat;
  background-size: 100% auto;
}

.img-animation {
  animation-duration: 4s;
  animation-iteration-count: infinite;
  animation-name: transformLong;
}
@keyframes transformLong {
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.2);
  }

  100% {
    transform: scale(1);
  }
}
</style>
