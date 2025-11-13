<template>
  <div>
    <u-popup :show="show" :round="16">
      <div class="h-1264 relative">
        <div class="w-full h-96 flex-center relative">
          <div class="text-#323233 text-32 font-500">报名</div>
          <div class="p-24 absolute right-0" @click="onClose">
            <img src="@cdn?2992383be4ef" class="w-24 h-24" />
          </div>
        </div>

        <div class="px-30">
          <div class="py-20 text-#333 text-28 font-500">赛区</div>
          <div class="grid grid-cols-4 gap-x-16">
            <div
              v-for="item in regionList"
              :key="item.id"
              class="border-2 border-solid w-160 h-100 rounded-12 box-border px-16 py-14"
              :class="[
                selfSignupData.region === item.id ? 'bg-#FFEBE6 border-#ff7752' : 'bg-#f7f7f7 border-transparent '
              ]"
              @click="onChangeRegion(item.id)"
            >
              <div class="text-24" :class="[selfSignupData.region === item.id ? 'text-#ff7752' : 'text-#333']">
                {{ item.name }}
              </div>
              <div class="text-20" :class="[selfSignupData.region === item.id ? 'text-#ff7752' : 'text-#999']">
                {{ item.desc }}
              </div>
            </div>
          </div>
          <div class="flex items-center mt-20 mb-40 h-40" @click="navGuide">
            <div class="text-#ff7752 text-22 leading-40">
              报名信息一经填写无法更改，带货等级不符合要求将无法领奖
            </div>

            <img src="@cdn?8f7a73919383" class="w-26 h-26 ml-8 relative -top-1" />
          </div>
          <div class="w-full h-1 bg-#0000000C"></div>
          <div v-show="selfSignupData.region !== 4">
            <div class="pt-40 text-#333 text-28 font-500 pb-20">参赛抖音号</div>
            <!-- 接口抖音号 -->
            <scroll-view scroll-y class="h-660 mb-40" :scroll-into-view="scrollIntoView">
              <div
                v-for="(item, index) in douList"
                :key="item.access_id"
                class="py-40 flex items-center justify-between border-bottom-1 border-bottom-#0000000C border-bottom-solid"
                :class="{
                  'pt-16': index === 0,
                  'border-none!': index === douList.length - 1
                }"
                @click="onClickDouItem(item)"
              >
                <div class="flex items-center">
                  <u-image :src="item.info.avatar_medium" width="76rpx" height="76rpx" radius="50%" />
                  <div class="ml-20">
                    <div class="text-#333 text-32 font-500">{{ item.info.nickname }}</div>
                    <div class="mt-2 text-#999 text-24">抖音号:{{ item.info.dy_id }}</div>
                  </div>
                </div>
                <template>
                  <div v-if="item.info.promotion_type !== 0" class="text-#999 text-24">
                    已报名{{ getRegionName(item.info.promotion_region) }}
                  </div>

                  <img
                    v-else-if="selfSignupData.access_ids.includes(item.access_id)"
                    src="@cdn?fdc190adda18"
                    class="w-46 h-46 rounded-full"
                  />

                  <div v-else class="box-border w-46 h-46 rounded-full border-4 border-solid border-#d8d8d8"></div>
                </template>
              </div>
              <!-- 手动输入 -->
              <div>
                <div
                  v-if="selfSignupData.dy_ids.length > 0"
                  class="bg-#f9f9f9 rounded-16 px-26 py-22 w-696 h-88 box-border flex items-center justify-between mb-20"
                >
                  <u-input
                    v-model="selfSignupData.dy_ids[0]"
                    placeholder="请输入要参赛的抖音号"
                    type="text"
                    color="#999"
                    font-size="26rpx"
                    border="none"
                    :custom-style="{ padding: 0 }"
                    class="flex-1"
                    @input="onInputInput(0)"
                  />
                  <div
                    v-if="selfSignupData.dy_ids[0].length === 0"
                    class="text-#ff7752 text-26"
                    @click="onInputParse(0)"
                  >
                    粘贴
                  </div>
                  <div v-else class="pl-8" @click.stop="clearInput(0)">
                    <img src="@cdn?6e98d649c76c" class="w-32 h-32" />
                  </div>
                </div>
                <div
                  v-if="selfSignupData.dy_ids.length > 1"
                  class="bg-#f9f9f9 rounded-16 px-26 py-22 w-696 h-88 box-border flex items-center justify-between mb-20"
                >
                  <u-input
                    v-model="selfSignupData.dy_ids[1]"
                    placeholder="请输入要参赛的抖音号"
                    type="text"
                    color="#999"
                    font-size="26rpx"
                    border="none"
                    :custom-style="{ padding: 0 }"
                    class="flex-1"
                    @input="onInputInput(1)"
                  />
                  <div
                    v-if="selfSignupData.dy_ids[1].length === 0"
                    class="text-#ff7752 text-26"
                    @click="onInputParse(1)"
                  >
                    粘贴
                  </div>
                  <div v-else class="pl-8" @click.stop="clearInput(1)">
                    <img src="@cdn?6e98d649c76c" class="w-32 h-32" />
                  </div>
                </div>
                <div
                  v-if="selfSignupData.dy_ids.length > 2"
                  class="bg-#f9f9f9 rounded-16 px-26 py-22 w-696 h-88 box-border flex items-center justify-between mb-20"
                >
                  <u-input
                    v-model="selfSignupData.dy_ids[2]"
                    placeholder="请输入要参赛的抖音号"
                    type="text"
                    color="#999"
                    font-size="26rpx"
                    border="none"
                    :custom-style="{ padding: 0 }"
                    class="flex-1"
                  />
                  <div
                    v-if="selfSignupData.dy_ids[2].length === 0"
                    class="text-#ff7752 text-26"
                    @click="onInputParse(2)"
                  >
                    粘贴
                  </div>
                  <div v-else class="pl-8" @click.stop="clearInput(2)">
                    <img src="@cdn?6e98d649c76c" class="w-32 h-32" />
                  </div>
                </div>
              </div>

              <div v-if="selfSignupData.dy_ids.length > 0" class="text-#999 text-22 pb-54">
                您也可以 <span class="text-#ff7752" @click="addUser">授权抖音号</span> 进行报名
              </div>
              <div v-else class="flex-center pb-30">
                <div
                  class="w-292 h-82 border-2 border-solid border-#ff7752 rounded-50 flex-center"
                  @click="addUser"
                >
                  <img src="@cdn?262525958353" class="w-32 h-32" />
                  <div class="text-#ff7752 text-28 ml-12">抖音授权</div>
                </div>
                <div
                  v-if="selfSignupData.dy_ids.length === 0"
                  class="w-292 h-82 border-2 border-solid border-#ff7752 rounded-50 ml-30 flex-center"
                  @click="onWriteDou"
                >
                  <img src="@cdn?af577536b57b" class="w-32 h-32" />
                  <div class="text-#ff7752 text-28 ml-12">手动填写</div>
                </div>
              </div>
              <div id="bottom"></div>
            </scroll-view>
          </div>
          <div v-show="selfSignupData.region === 4">
            <div class="pt-40 text-#333 text-28 font-500">参赛团队</div>
            <div class="flex-center flex-direction-column mt-72 mb-90">
              <u-image :src="require('@cdn?1861c96e2d6f')" alt="" width="404rpx" height="404rpx" class="mt-30" />
              <div class="text-#999 text-28 mt-30 mb-26">联系大赛助手登记团队信息</div>
            </div>
          </div>
        </div>
        <div v-show="selfSignupData.region !== 4" class="w-full mb-8 absolute bottom-0 z-2 bg-white">
          <div class="w-full h-2 bg-#f1f1f1"></div>
          <div
            class="ml-30 mt-24 w-690 h-84 rounded-12 flex-center"
            style="background: linear-gradient(180deg, #ff8d6e 0%, #ff6a42 100%)"
            @click="selfSignup"
          >
            <div class="text-white text-34 font-600">确认报名</div>
          </div>
        </div>
      </div>
    </u-popup>
    <auth-dou-popup ref="authDouPopupRef" @success="authSuccess" />
    <application-result-popup
      ref="applicationResultPopupRef"
      @reApplication="onOpen(selfSignupData.region, false)"
    />
  </div>
</template>

<script>
import { authList } from '@/services/module/dou'
import { showToast } from '@/utils/tools'
import { competition_selfSignup } from '@/services/module/activity'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import ApplicationResultPopup from '@/pages_activity/promotion-competition/components/application-result-popup.vue'
import { regionList } from '@/pages_activity/promotion-competition/const'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'ApplicationPopup',
  components: { ApplicationResultPopup, AuthDouPopup },
  props: {
    promotionConfig: {}
  },
  data() {
    return {
      scrollIntoView: '',
      show: false,
      douList: [],
      regionList,
      selfSignupData: {
        region: 1, //赛区 1-新人成长赛 2-达人冲刺赛 3-大神擂台赛
        access_ids: [],
        dy_ids: []
      }
    }
  },
  mounted() {},
  methods: {
    getRegionName(region) {
      return regionList.find((it) => it.id === region).name
    },
    navGuide() {
      uni.navigateTo({
        url: '/pages_activity/promotion-competition/guide'
      })
    },
    clearInput(n) {
      this.selfSignupData.dy_ids[n] = ''
      this.$forceUpdate()
    },
    onInputParse(n) {
      const _that = this
      uni.getClipboardData({
        showToast: false,
        success(res) {
          if (!res.data) return
          _that.selfSignupData.dy_ids[n] = res.data
          _that.onInputInput(n)
          _that.$forceUpdate()
        }
      })
    },
    onClickDouItem({ access_id, info: { promotion_type } }) {
      if (promotion_type !== 0) return
      if (this.selfSignupData.access_ids.includes(access_id)) {
        this.selfSignupData.access_ids.splice(this.selfSignupData.access_ids.indexOf(access_id), 1)
      } else {
        this.selfSignupData.access_ids.push(access_id)
      }
      this.$forceUpdate()
    },
    onInputInput(n) {
      if (this.selfSignupData.dy_ids.length <= n + 1) {
        this.selfSignupData.dy_ids.push('')
        this.$forceUpdate()
        this.scrollIntoView = ''
        this.$nextTick(() => {
          this.scrollIntoView = 'bottom'
        })
      }
    },
    addUser() {
      trackEvent('StudentPromotionRegistration', 'Click', 'AuthorizedTiktok')
      reportWxEvent('studentpromotionregistration_click_authorizedtiktok')
      this.onClose()
      this.$refs.authDouPopupRef.onOpen()
    },
    authSuccess(success_author_id) {
      console.log('success_dy_id', success_author_id, typeof success_author_id)
      this.getDouList(success_author_id)
      this.onOpen(this.selfSignupData.region)
    },
    onOpen(region = 1, reset = true) {
      if (reset) {
        this.selfSignupData = {
          region: 1, //赛区 1-新人成长赛 2-达人冲刺赛 3-大神擂台赛
          access_ids: [],
          dy_ids: []
        }
      }
      this.selfSignupData.region = region
      this.getDouList()

      this.show = true
      if (!reset) {
        this.scrollIntoView = ''
        this.$nextTick(() => {
          this.scrollIntoView = 'bottom'
        })
      }
    },
    onClose() {
      this.show = false
    },
    onChangeRegion(v) {
      this.selfSignupData.region = v
    },
    onWriteDou() {
      trackEvent('StudentPromotionRegistration', 'Click', 'FillTiktok')
      reportWxEvent('studentpromotionregistration_click_filltiktok')
      this.selfSignupData.dy_ids.push('')
      this.$forceUpdate()
      this.scrollIntoView = ''
      this.$nextTick(() => {
        this.scrollIntoView = 'bottom'
      })
    },
    async getDouList(success_author_id) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await authList({
          type: 1,
          sort_column: 'promotion',
          period: this.promotionConfig.period
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.douList = data?.list ?? []
        if (this.douList.length === 0 && this.selfSignupData.dy_ids.length === 0) {
          this.onWriteDou()
        }
        if (this.douList.some((it) => it.author_id === success_author_id)) {
          this.selfSignupData.access_ids.push(
            this.douList.find((it) => it.author_id === success_author_id).access_id
          )
        }
        //promotion_type
        if (this.douList.some((it) => it.info.promotion_type !== 0)) {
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
    async selfSignup() {
      console.log(this.selfSignupData)
      trackEvent('StudentPromotionRegistration', 'Click', 'ConfirmRegistration')
      reportWxEvent('studentpromotionregistration_click_confirmregistration')
      if (
        this.selfSignupData.dy_ids.filter((it) => it.length > 0).length === 0 &&
        this.selfSignupData.access_ids.length === 0
      ) {
        showToast('请至少有一个有效抖音号')
        return
      }
      this.selfSignupData.period = this.promotionConfig.period
      try {
        uni.showLoading({
          title: '提交中'
        })
        const {
          data: { data, errCode, errMsg }
        } = await competition_selfSignup(this.selfSignupData)
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        console.log('signup data', data)
        this.onClose()
        this.$refs.applicationResultPopupRef.onOpen(this.selfSignupData.region, data)
        this.$emit('onSignupOk')
      } catch (e) {
        showToast('网络错误')
        console.log('err', e)
      } finally {
        uni.hideLoading()
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
