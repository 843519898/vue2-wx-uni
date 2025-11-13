<template>
  <div>
    <u-popup :show="show" :round="16">
      <div>
        <div class="w-full h-96 flex-center relative">
          <div class="text-#323233 text-32 font-500">抖音电商·团队赛</div>
          <div class="p-24 absolute right-0" @click="onClose">
            <img src="@cdn?2992383be4ef" class="w-24 h-24" />
          </div>
        </div>
        <div class="px-30">
          <div class="pt-20 text-#333 text-28 font-500 pb-20">加入团队</div>
          <div
            class="mt-14 w-690 h-144 rounded-24 flex items-center relative"
            style="background: linear-gradient(89deg, #ebf4ff 8.96%, #f2edff 104.15%)"
          >
            <img src="@cdn?5ccf37319f8a" class="w-336 h-158 absolute right-14 -top-14 z2" />
            <div class="text-#333 text-32 font-500 ml-40">{{ team_info.team_name }}</div>
          </div>
          <div class="pt-40 text-#333 text-28 font-500 pb-20">参赛抖音号</div>
          <!-- 接口抖音号 -->
          <scroll-view scroll-y class="h-660" :scroll-into-view="scrollIntoView">
            <div
              v-for="(item, index) in douList"
              :key="item.access_id"
              class="py-40 flex items-center justify-between border-bottom-1 border-bottom-#0000000C border-bottom-solid"
              :class="{
                'pt-16': index === 0
              }"
              @click="onClickDouItem(item)"
            >
              <div class="flex items-center">
                <u-image :src="item.info.avatar_medium" width="76rpx" height="76rpx" radius="9999rpx" />
                <div class="ml-20">
                  <div class="text-#333 text-32 font-500">{{ item.info.nickname }}</div>
                  <div class="mt-2 text-#999 text-24">抖音号:{{ item.info.dy_id }}</div>
                </div>
              </div>
              <template>
                <div
                  v-if="item.info.promotion_type !== 0 && item.info.promotion_region === 4"
                  class="text-#999 text-24"
                >
                  已报名团队赛
                </div>

                <img
                  v-else-if="teamSignupData.access_ids.includes(item.access_id)"
                  src="@cdn?fdc190adda18"
                  class="w-46 h-46 rounded-full"
                />

                <div v-else class="box-border w-46 h-46 rounded-full border-4 border-solid border-#d8d8d8"></div>
              </template>
            </div>
            <div class="flex-center pb-114 mt-44">
              <div class="w-292 h-82 border-2 border-solid border-#ff7752 rounded-50 flex-center" @click="addUser">
                <img src="@cdn?262525958353" class="w-32 h-32" />
                <div class="text-#ff7752 text-28 ml-12">授权抖音号</div>
              </div>
            </div>
            <div id="bottom"></div>
          </scroll-view>
        </div>
        <div class="w-full mb-8">
          <div class="w-full h-2 bg-#f1f1f1"></div>
          <div
            class="ml-30 mt-24 w-690 h-84 rounded-12 flex-center"
            style="background: linear-gradient(180deg, #ff8d6e 0%, #ff6a42 100%)"
            @click="teamSignup"
          >
            <div class="text-white text-34 font-600">确认加入</div>
          </div>
        </div>
      </div>
    </u-popup>
    <auth-dou-popup ref="authDouPopupRef" @success="authSuccess" />
    <application-result-popup
      ref="applicationResultPopupRef"
      @reApplication="onOpen(teamSignupData.race_no, false)"
    />
  </div>
</template>
<script>
import { authList } from '@/services/module/dou'
import { showToast } from '@/utils/tools'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { competition_getTeamInfo, competition_teamSignup } from '@/services/module/activity'
import ApplicationResultPopup from '@/pages_activity/promotion-competition/components/application-result-popup.vue'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'JoinTeamPopup',
  components: { ApplicationResultPopup, AuthDouPopup },
  data() {
    return {
      show: false,
      douList: [],
      region: 4,
      teamSignupData: {
        race_no: '',
        access_ids: []
      },
      team_info: {
        period: 1,
        race_no: '',
        team_name: ''
      },
      scrollIntoView: ''
    }
  },
  methods: {
    async getTeamInfo(race_no) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await competition_getTeamInfo({
          type: 2,
          race_no
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.team_info = data
        console.log('getTeamInfo', data)
      } catch (e) {
        console.log('err', e)
      }
    },
    async teamSignup() {
      trackEvent('StudentPromotionRegistration', 'Click', 'ConfirmRegistration')
      reportWxEvent('studentpromotionregistration_click_confirmregistration')
      if (this.teamSignupData.access_ids.length === 0) {
        showToast('请至少选择一个抖音号')
        return
      }
      try {
        uni.showLoading({
          title: '提交中'
        })
        const {
          data: { data, errCode, errMsg }
        } = await competition_teamSignup(this.teamSignupData)
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        console.log(this.region, data)
        this.$refs.applicationResultPopupRef.onOpen(this.region, data)
        this.$emit('onSignupOk')
        this.onClose()
      } catch (e) {
        showToast('网络错误')
        console.log('err', e)
      } finally {
        uni.hideLoading()
      }
      console.log(this.teamSignupData)
    },
    authSuccess(success_author_id) {
      console.log('success_dy_id', success_author_id, typeof success_author_id)
      this.getDouList(success_author_id)
      this.onOpen(this.teamSignupData.race_no)
    },
    addUser() {
      trackEvent('StudentPromotionRegistration', 'Click', 'AuthorizedTiktok')
      reportWxEvent('studentpromotionregistration_click_authorizedtiktok')
      this.$refs.authDouPopupRef.onOpen()
      this.onClose()
    },
    onClickDouItem({ access_id, info: { promotion_type } }) {
      if (promotion_type !== 0) return
      if (this.teamSignupData.access_ids.includes(access_id)) {
        this.teamSignupData.access_ids.splice(this.teamSignupData.access_ids.indexOf(access_id), 1)
      } else {
        this.teamSignupData.access_ids.push(access_id)
      }
      this.$forceUpdate()
    },
    async getDouList(success_author_id) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await authList({
          type: 2,
          sort_column: 'promotion'
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.douList = data?.list ?? []
        if (this.douList.some((it) => it.author_id === success_author_id)) {
          this.teamSignupData.access_ids.push(
            this.douList.find((it) => it.author_id === success_author_id).access_id
          )
        }
        //promotion_type
        if (this.douList.some((it) => it.info.promotion_type !== 0 && it.info.promotion_region === 4)) {
          this.scrollIntoView = ''
          this.$nextTick(() => {
            this.scrollIntoView = 'bottom'
          })
        }
        console.log('douList', this.douList)
      } catch (e) {
        console.log('err', e)
      }
    },
    onOpen(race_no = '', reset = true) {
      if (reset) {
        this.teamSignupData.access_ids = []
      }
      this.teamSignupData.race_no = race_no
      this.getTeamInfo(race_no)
      this.getDouList()
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>
