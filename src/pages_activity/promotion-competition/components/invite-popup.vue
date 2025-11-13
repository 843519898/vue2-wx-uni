<template>
  <u-overlay :show="show">
    <div class="relative w-100vw h-100vh">
      <div class="absolute w-full bottom-0 flex flex-direction-column items-center">
        <div
          class="w-638 h-682 rounded-28 flex flex-direction-column items-center"
          style="background: linear-gradient(180deg, #ffd3c7 0%, #fff 34.96%)"
        >
          <div class="mt64 fs48 font-weight-600 text-[#111111]">{{ participant.team_name }}</div>
          <div class="text-#666 text-24">邀请你加入</div>
          <img :src="urlImg" class="w-336 h-336 mt-40" />
          <div class="text-#666 text-24 mt-8">微信扫码即刻加入</div>
          <img src="@cdn?142c716c44ea" class="w-464 h-50 mt-30" />
        </div>
        <div class="w-full rounded-t-28 h-408 bg-white mt-120 flex flex-direction-column items-center">
          <div class="mt-40 text-#323233 text-28">邀请团队成员参赛</div>
          <div class="flex mt-40 mb-32">
            <u-button
              id="shareBtn"
              open-type="share"
              :custom-style="{ border: 'none', height: '144rpx' }"
              @click="onWxShare"
            >
              <div class="w-144 h-144 flex-shrink-0 flex flex-direction-column items-center" @click="onUpload">
                <div class="rounded-full flex-center flex-direction-column w-96 h-96 bg-#E1FFEF">
                  <img src="@cdn?125938f8960e" class="w-54 h-45" />
                </div>
                <div class="mt-16 text-#646566 text-24">微信分享</div>
              </div>
            </u-button>
            <div class="w-144 h-144 flex-shrink-0 ml180 flex flex-direction-column items-center" @click="onUpload">
              <div class="rounded-full flex-center flex-direction-column w-96 h-96 bg-#FFF2EE">
                <img src="@cdn?e81fd4bef0b4" class="w-48 h-48" />
              </div>
              <div class="mt-16 text-#646566 text-24">下载邀请海报</div>
            </div>
          </div>
          <div class="w-full h-16 bg-#F7F8FA"></div>
          <div class="w-full h-96 flex-center text-#646566 text-32" @click="onClose">取消</div>
        </div>
        <div class="safe-area-padding w-full bg-white box-border"></div>
      </div>
    </div>
  </u-overlay>
</template>
<script>
import { getTeamInviteQrCode } from '../../../services/module/activity'
import { generatePoster, onSavePhoto, showToast } from '@/utils/tools'
import { requestAlbumAuthorized } from '@/utils/weixin'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'InvitePopup',
  data() {
    return {
      show: false,
      urlImg: '',
      participant: {}
    }
  },
  methods: {
    onWxShare() {
      trackEvent('StudentPromotionShare', 'Click', 'WechatSharing')
      reportWxEvent('studentpromotionshare_click_wechatsharing')
    },
    onOpen(participant = '') {
      console.log(participant, 'participant')
      this.participant = participant
      this.getUrlImg()
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async getUrlImg() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getTeamInviteQrCode()
        this.urlImg = data
      } catch (e) {
        console.log(e)
      }
    },
    async onUpload() {
      trackEvent('StudentPromotionShare', 'Click', 'DownloadInvitation')
      reportWxEvent('studentpromotionshare_click_downloadinvitation')
      const isAlbumAuthorized = await requestAlbumAuthorized()
      if (!isAlbumAuthorized) {
        showToast('请开启相册访问权限！')
        return
      }
      const {
        data: { data, errCode, errMsg }
      } = await generatePoster({
        path: `commerce-poster?teamName=${this.participant.team_name}&qrcode=${encodeURIComponent(this.urlImg)}`,
        disableCache: true,
        viewport: {
          width: 319,
          height: 391,
          deviceScaleFactor: 2
        }
      })
      onSavePhoto(data?.fullPath)
    }
  }
}
</script>
<style scoped lang="scss"></style>
