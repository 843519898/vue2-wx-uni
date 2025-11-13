<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="477"
    overlay-opacity="0.8"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="w-680">
      <img src="@cdn?271585ddcede" class="w-642 h-112 mb-20" />
      <div class="w-680 h-956 rounded-16 relative pages-bg">
        <div
          class="absolute right-92 bottom-40 w-130 h-130 flex align-items-center justify-content-center bg-f rounded-20"
        >
          <img :src="qrCodeImg" class="w-116 h-116" />
        </div>
      </div>
    </div>
    <div class="flex justify-content-center mt24">
      <div>
        <u-button
          type="primary"
          color="#ffffff"
          :custom-style="{
            width: '300rpx',
            height: '80rpx',
            borderRadius: '40rpx',
            border: '6rpx solid #FFFFFF',
            fontSize: '28rpx',
            fontWeight: 600,
            background:
              'linear-gradient(270deg, #FF7121 3.44%, #FF3333 97.64%),linear-gradient(0deg, #FFFFFF, #FFFFFF)'
          }"
          @click="onSaveImg()"
          >保存海报
        </u-button>
      </div>
    </div>
  </u-popup>
</template>
<script>
import { getNumberShow, round, generatePoster, onSavePhoto, showToast } from '@/utils/tools'
import { getEvaluationQrCode } from '../../../services/module/evaluation'
import { reportWxEvent, trackEvent } from '../../../common/event'

export default {
  name: 'ValuationPosterPopup',
  data() {
    return {
      show: false,
      douCurrent: {
        info: {}
      },
      reportInfo: {
        value: {}
      },
      qrCodeImg: ''
    }
  },
  methods: {
    round,
    onOpen(douCurrent = {}, reportInfo = {}, qrCodeImg = '') {
      this.douCurrent = douCurrent
      this.reportInfo = reportInfo
      this.getCodeImg()
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async getCodeImg() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getEvaluationQrCode()
        this.qrCodeImg = data?.url ?? ''
      } catch (e) {
        console.log(e)
      }
    },
    async onSaveImg() {
      reportWxEvent('posterpage_click_savetheposter')
      trackEvent('Posterpage', 'Click', 'Savetheposter')
      const {
        data: { data, errCode, errMsg }
      } = await generatePoster({
        path: `valuation-poster?avatar=${encodeURIComponent(this.douCurrent.info.avatar_medium)}&nickName=${
          this.douCurrent.info.nickname
        }&author_id=${this.douCurrent.author_id}&userMoney=${
          this.reportInfo.value.amount_str
        }&userPercent=${this.round((this.reportInfo.value.exceed_percent || 0) * 100)}&estimateMoney=${
          this.reportInfo.value.predict_amount_str
        }&qrCode=${encodeURIComponent(this.qrCodeImg)}`,
        disableCache: true,
        viewport: {
          width: 320,
          height: 444,
          deviceScaleFactor: 3
        }
      })
      onSavePhoto(data?.fullPath)
    }
  }
}
</script>

<style scoped lang="scss">
.pages-bg {
  background: url('~@cdn?ae07291a2158') no-repeat;
  background-size: 100% auto;
}
</style>
