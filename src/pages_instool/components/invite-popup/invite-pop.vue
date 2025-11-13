<template>
  <div class="u-popup-zindex-10099">
    <u-popup
      :show="show"
      mode="bottom"
      :close-on-click-overlay="false"
      round="16"
      z-index="10100"
      :custom-style="{ zIndex: 10099 }"
      @close="onClose"
    >
      <div class="pt48 pl48 pr48 pb48 flex flex-direction-column relative">
        <div class="absolute" style="top: 24rpx; right: 24rpx">
          <img src="@cdn?3c2b2c041a51" style="width: 32rpx; height: 32rpx" @click="onClose" />
        </div>
        <div style="height: 480rpx">
          <div
            class="fs32 font-weight-600 c333 flex flex-direction-column justify-content-space-between"
            style="height: 96rpx"
          >
            <div>邀请达人成功后</div>
            <div>蝉选小程序将成为您的专属小程序</div>
          </div>
          <div class="flex align-items-center mt16" @click="showExample">
            <div class="cff5110 font-weight-600 fs24 mr8">查看示例</div>
            <img src="@cdn?4cca0d8c39f8" style="width: 8rpx; height: 16rpx" />
          </div>
          <div class="c333 fs24 mt48">请输入您想服务的达人</div>
          <div class="dy-box mt16 pt26 pl20 pr20 relative" :class="calDyBoxBorder" @click="openSearchPopup">
            <div v-if="!kolInfo.nickname" class="c999 fs28">请输入达人昵称/抖音号</div>
            <div v-else class="flex align-items-center">
              <div>{{ kolInfo.nickname }}</div>
              <div class="absolute" style="top: 34rpx; right: 20rpx">
                <img src="@cdn?3c2b2c041a51" style="width: 28rpx; height: 28rpx" @click.stop="onClear" />
              </div>
            </div>
          </div>
          <div v-if="bindInfo.length > 0" class="flex mt24 align-items-start">
            <div class="mt6"><img src="@cdn?707cdffe86c8" style="width: 30rpx; height: 30rpx" /></div>
            <div class="ml16">
              {{ kolInfo.nickname }}已有<span v-for="(item, index) in bindInfo" :key="index">[{{ item }}]</span
              >服务，您不可以发起邀请哦！
            </div>
          </div>
        </div>
        <div class="flex-1">
          <button
            v-if="canInvite"
            class="invite-box mt50 flex justify-content-center align-items-center cfff fs40"
            open-type="share"
            :loading="loading"
            :disabled="loading"
            @click="onInviteSend"
          >
            发送邀请
          </button>
          <button
            v-else
            class="invite-box mt50 flex justify-content-center align-items-center cfff fs40"
            :loading="loading"
            :disabled="loading"
            @click="onInvite"
          >
            发送邀请
          </button>
        </div>
      </div>
      <SearchPopup ref="searchPopup" @ok="confirmSearch" />
      <example-popup ref="examplePopup" />
    </u-popup>
  </div>
</template>

<script>
import SearchPopup from '@/pages_instool/components/invite-popup/search-popup'
import { showToast } from '@/utils/tools'
import ExamplePopup from '@/pages_instool/components/invite-popup/example-popup'
import { mapActions } from 'vuex'
import { INVITEINFO } from '@/utils/const/const'
import { generatePoster, saveInvitationRecord } from '@/services/module/instool/invite'

export default {
  name: 'InvitePop',
  components: { ExamplePopup, SearchPopup },
  data() {
    return {
      show: false,
      kolInfo: {},
      bindInfo: [],
      pageShare: '',
      loading: false,
      errMsg: ''
    }
  },
  computed: {
    calDyBoxBorder() {
      return this.bindInfo.length > 0 ? 'dy-warn' : ''
    },
    canInvite() {
      return !!this.kolInfo.nickname && this.bindInfo.length <= 0 && this.errMsg.length === 0
    },
    shareWatchFlag() {
      return this.show && this.canInvite
    }
  },
  watch: {
    async shareWatchFlag(n) {
      console.log('shareWatchFlag', n ? '可以分享' : '不能分享')
      if (n) {
        this.changeShareFlag('invite')
      } else {
        this.changeShareFlag('normal')
      }
    }
  },
  created() {},
  methods: {
    ...mapActions('share', ['changeShareFlag']),
    onClear() {
      this.kolInfo = {}
      this.bindInfo = []
    },
    onInviteSend() {
      setTimeout(() => {
        this.onClose()
      }, 1000)
    },
    onInvite() {
      if (!this.kolInfo.nickname) {
        showToast('请先选择达人！')
        return
      }
      if (this.bindInfo.length > 0) {
        let bindStr = ''
        this.bindInfo.forEach((item) => {
          bindStr += `[${item}]`
        })
        showToast(`${this.kolInfo.nickname}已有${bindStr}服务，您不可以发起邀请哦！`)
        return
      }
      console.log('errMsg', this.errMsg)
      if (this.errMsg.length > 0) {
        showToast(this.errMsg)
      }
    },
    openSearchPopup() {
      this.$refs.searchPopup.onOpen()
    },
    async confirmSearch(kolInfo, bindInfo) {
      console.log('confirmSearch', kolInfo, bindInfo)
      this.kolInfo = kolInfo
      this.bindInfo = bindInfo
      this.loading = true
      try {
        const {
          data: { code, msg, data }
        } = await saveInvitationRecord({
          author_id: this.kolInfo.author_id,
          nickname: this.kolInfo.nickname,
          avatar: this.kolInfo.avatar
        })
        if (code !== 0) {
          this.errMsg = msg
          showToast(msg)
          return
        } else {
          this.errMsg = ''
        }

        /*
        * ins_mp_avatar: "https://chanmama-private-test.oss-cn-shanghai.aliyuncs.com/upload/jx/staff/avatar/1666682428_1666662781_2.jpeg"
        ins_mp_nickname: "林怡鹏123"
        * */
        const imageUrl =
          data.staffInfo.ins_mp_avatar.length > 0
            ? data.staffInfo.ins_mp_avatar
            : 'https://cdn-static.chanmama.com/sub-module/static-file/7/a/1dc3caffdd'
        console.log('imageUrl', imageUrl)
        const name =
          data.staffInfo.ins_mp_nickname.trim().length > 0 ? data.staffInfo.ins_mp_nickname : '专属选品官'
        const {
          data: {
            data: { fullPath }
          }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/agentSharing?name=${name}&imageUrl=${imageUrl}`,
          viewport: {
            width: 500,
            height: 400,
            deviceScaleFactor: 2
          }
        })
        console.log('generatePoster,', fullPath)
        console.log('invitePromise', data)
        uni.$emit(INVITEINFO, {
          kolInfo: this.kolInfo,
          fullPath: fullPath,
          invite_id: data.id
        })
      } catch (e) {
        showToast('网络错误')
      } finally {
        this.loading = false
      }
    },
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    showExample() {
      this.$refs.examplePopup.onOpen()
    }
  }
}
</script>

<style scoped>
.dy-box {
  width: 654rpx;
  height: 90rpx;
  background: #f9f9f9;
  border-radius: 16rpx;
}

.dy-warn {
  border: 2rpx solid #ff1010;
}

.invite-box {
  width: 654rpx;
  height: 90rpx;
  background: linear-gradient(90deg, #ff6e40 0.98%, #ff5110 100%);
  border-radius: 16rpx;
}
</style>
