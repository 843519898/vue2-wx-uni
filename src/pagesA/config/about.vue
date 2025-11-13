<template>
  <div class="page-background-F5F5F5">
    <div class="bg-f flex-center flex-direction-column pt80 pb80" @longpress="openNavPop">
      <img src="@cdn?8f9fa1d1be55" class="w-100 h-98" />
      <span class="fs28 c999 mt24">v 2.0.0</span>
    </div>
    <div class="p32">
      <div class="bg-f pl32 br24" style="box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%)">
        <div class="flex justify-content-space-between align-items-center pt30 pb30 pr32" @click="onClickH5(1)">
          <div class="c333 fs28">用户协议</div>
          <img src="@cdn?e22d810251b7" class="w-10 h-20" />
        </div>
        <div class="h-1 bg-[#EBEBEB]"></div>
        <div class="flex justify-content-space-between align-items-center pt30 pb30 pr32" @click="onClickH5(2)">
          <div class="c333 fs28">隐私政策</div>
          <img src="@cdn?e22d810251b7" class="w-10 h-20" />
        </div>
        <!-- #ifdef MP-WEIXIN -->
        <div class="h-1 bg-[#EBEBEB]"></div>
        <div class="flex justify-content-space-between align-items-center pt30 pb30 pr32" @click="onClickPolicy">
          <div class="c333 fs28">用户隐私保护指引</div>
          <img src="@cdn?e22d810251b7" class="w-10 h-20" />
        </div>
        <!-- #endif -->
      </div>
    </div>
    <div v-if="!isStrictRelease">
      <navigation-popup ref="navigationPopup" />
    </div>
  </div>
</template>

<script>
import { getBaseJxUrl } from '../../utils/tools'
import NavigationPopup from '@/pagesA/config/components/navigation-popup.vue'
import { isStrictRelease } from '@/utils/env'

export default {
  name: 'About',
  components: { NavigationPopup },
  data() {
    return {
      isStrictRelease
    }
  },
  methods: {
    openNavPop() {
      this.$refs.navigationPopup.onOpen()
    },
    onClickH5(number) {
      uni.navigateTo({
        url: '/pages/goods/commont-more',
        success: (msg) => {
          // 通过eventChannel向被打开页面传送数据
          msg.eventChannel.emit('acceptDataFromOpenerPage', {
            url: `${getBaseJxUrl()}/h5/privacy-word/${number === 1 ? 'service' : 'policy'}`
          })
        }
      })
    },
    onClickPolicy() {
      try {
        uni.openPrivacyContract({
          success: () => {}, // 打开成功
          fail: () => {}, // 打开失败
          complete: () => {}
        })
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped></style>
