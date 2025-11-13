<template>
  <div>
    <u-overlay :show="show">
      <div class="w-100vw h-100vh flex-center">
        <div class="flex-center flex-direction-column relative">
          <img
            v-if="success_list.length > 0"
            src="@cdn?c6885f64d866"
            class="w-298 h-274 absolute -top-200 left-158 z-2"
          />
          <img v-else src="@cdn?2bf3cdef1ff2" class="w-344 h-254 absolute -top-158 left-158 z-2" />
          <div
            class="w-638 rounded-28 flex items-center flex-direction-column"
            style="background: linear-gradient(180deg, #ffd3c7 0%, #fff 34.96%)"
          >
            <!--          <img v-if="success_list.length > 0" src="@cdn?149789e6a7df" class="w-480 h-48 mt-92" />-->
            <!--          <img v-else src="@cdn?7549655f6434" class="w-480 h-48 mt-92 mb-20" />-->
            <div v-if="success_list.length > 0" class="num-font text-#111 text-48 font-600 mt-92">
              {{ name }}报名成功！
            </div>
            <div v-else class="num-font text-#111 text-48 font-600 mt-110">{{ name }}报名失败！</div>
            <div v-if="success_list.length > 0" class="mt-40">
              <div
                class="flex items-center relative"
                :style="{
                  left: -(success_list.length < 5 ? success_list.length : 5) * 8 + 'rpx'
                }"
              >
                <div
                  v-for="(item, index) in success_list.slice(0, 5)"
                  :key="index"
                  class="w-64 h-64 box-border border-4 border-white border-solid rounded-full overflow-hidden flex-center relative"
                  :style="{
                    zIndex: success_list.length - index + 1,
                    right: -((success_list.length < 5 ? success_list.length : 5) - index) * 16 + 'rpx'
                  }"
                >
                  <u-image :src="item.avatar" width="60rpx" height="60rpx" />
                </div>
                <div class="text-#666 text-24 ml-24">等{{ success_list.length }}个抖音号参赛</div>
              </div>
            </div>
            <template v-if="fail_list.length === 0">
              <u-image :src="code" width="336rpx" height="336rpx" class="mt-74" />
              <div class="text-#999 text-24 mb-78 mt-16">请添加大赛助手领取福利包</div>
            </template>
            <template v-else>
              <div v-if="success_list.length > 0" class="mt-40 w-578 h-1 bg-#0000000c"></div>
              <div class="mt-50 flex items-center w-578">
                <img src="@cdn?0786973f2761" class="w-50 h-48" />
                <div class="text-#333 text-24 ml-14">以下抖音号报名失败，建议核对后重试</div>
              </div>
              <div class="mt-32">
                <div class="w-578 h-64 bg-#f6f6f6 flex items-center">
                  <div class="box-border pl-30 text-#999 text-24 w-338">抖音号</div>
                  <div class="text-#999 text-24 flex-1">原因</div>
                </div>
              </div>
              <div
                v-for="(item, index) in fail_list"
                :key="index"
                class="w-578 h-80 border-b-1 border-b-solid border-b-#0000000c flex items-center"
              >
                <div class="box-border pl-30 text-#333 text-24 w-338 ellipsis">{{ item.dy_id }}</div>
                <div class="text-#333 text-24 flex-1">{{ item.fali_msg }}</div>
              </div>
              <div class="mt-64">
                <div
                  v-if="success_list.length > 0"
                  class="w-576 h-84 flex-center box-border rounded-12 border-2 border-solid border-#ff7752 mb-24"
                  @click="onContackKefu"
                >
                  <div class="text-#ff7752 text-34">联系客服，领取大礼包</div>
                </div>
                <div class="w-576 h-82 bg-#ff7752 rounded-12 flex-center mb-64">
                  <div class="text-white text-34" @click="onReApplication">核对抖音号，再次报名</div>
                </div>
              </div>
            </template>
          </div>
          <img src="@cdn?de23eb8f593a" class="w-80 h-80 mt-30" @click="onClose" />
        </div>
      </div>
    </u-overlay>
    <kefu-popup ref="kefuPopupRef" />
  </div>
</template>

<script>
import { regionList } from '@/pages_activity/promotion-competition/const'
import KefuPopup from '@/pages_activity/promotion-competition/components/kefu-popup.vue'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'ApplicationResultPopup',
  components: { KefuPopup },
  data() {
    return {
      show: false,
      success_list: [],
      fail_list: [],
      region: 1
    }
  },
  computed: {
    code() {
      return regionList.find((it) => it.id === this.region).code
    },
    name() {
      return regionList.find((it) => it.id === this.region).name
    }
  },
  methods: {
    onOpen(region, data) {
      this.region = region
      this.success_list = data.success_list ?? []
      this.fail_list = data.fali_list ?? []
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onReApplication() {
      trackEvent('StudentPromotionFeedback', 'Click', 'ChecTiktokReenroll')
      reportWxEvent('studentpromotionfeedback_click_chectiktokreenroll')
      this.onClose()
      this.$emit('reApplication')
    },
    onContackKefu() {
      trackEvent('StudentPromotionFeedback', 'Click', 'ContactCustomer')
      reportWxEvent('studentpromotionfeedback_click_contactcustomer')
      this.onClose()
      this.$refs.kefuPopupRef.onOpen()
    }
  }
}
</script>

<style scoped lang="scss"></style>
