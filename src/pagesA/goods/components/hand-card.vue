<template>
  <div class="details-card bg-#fff rounded-20">
    <div class="text-32 font-600 text-#333 flex items-center" @click="goCardDetail">
      <div>直播手卡</div>
      <div class="flex-1" />
      <div class="flex items-center text-24">
        <div>更多</div>
        <img src="@cdn?ae4c9175a49d" alt="" class="w-36 h-36" />
      </div>
    </div>
    <div class="bg-#F7F8FA rounded-16 flex-center mt-24 h-300 overflow-hidden" @click="goCardDetail">
      <!--      加载中-->
      <div v-if="loading" class="flex-center-col">
        <img src="@cdn?d4fd17f38179" alt="" class="w-148 h-148" />
        <div class="text-#333 text-28 font-600">正在努力为你<span class="text-primary">生成中...</span></div>
        <div class="text-#999 text-28 font-400 mt-8">预估时间需要30秒</div>
      </div>
      <template v-else>
        <!--        有权益-->
        <template v-if="!unavailable">
          <!--          有数据-->
          <div v-if="hasData" class="self-stretch flex items-center p-24">
            <div class="flex-1 text-#333 text-24 self-stretch">
              <div class="opacity-50">直播话术</div>
              <div class="mt-16 ellipsis-6">{{ liveWord }}</div>
            </div>
            <div class="self-stretch mx-24 flex items-center">
              <div class="h-125/150 bg-#E5E6EB w-1"></div>
            </div>

            <div class="flex-1 text-#333 text-24 self-stretch">
              <div class="opacity-50">短视频话术</div>
              <div class="mt-16 ellipsis-6">{{ videoWord }}</div>
            </div>
          </div>
          <!--          没数据-->
          <div v-else class="flex-center-col">
            <div class="text-#333 text-28 font-600">
              蝉选用户专享&nbsp;&nbsp;<span class="text-primary">免费生成</span>
            </div>
            <div
              class="flex-center text-#fff bg-primary text-24 font-500 mt-20 rounded-50 py-10 px-24"
              @click.stop="generateCard"
            >
              立即生成
            </div>
          </div>
        </template>
        <!--        没有权益-->
        <div v-else class="flex-center-col">
          <div class="text-#333 text-28 font-600">权益已用完 次日为您生成手卡</div>
          <div class="text-#999 mt-8 text-24 font-400">如需更多权益请联系客服</div>
          <div
            class="flex-center text-primary bg-#fff border-1 border-solid border-primary text-24 font-500 mt-20 rounded-50 py-10 px-24"
            @click.stop="onOpenCode"
          >
            联系客服
          </div>
        </div>
      </template>
    </div>
    <customer-service-popup ref="customerServicePopupRef" />
  </div>
</template>
<script>
import { handCards } from '@/services/module/hand-card'
import CustomerServicePopup from '@/components/common/customer-service-popup.vue'
import { gls, myCache } from '@/utils/storage'
import { trackEvent, reportWxEvent } from '@/common/event'
import { isRelease } from '@/utils/env'

export default {
  name: 'HandCard',
  components: { CustomerServicePopup },
  props: {
    product_id: {
      type: String
    }
  },
  data() {
    return {
      errCode: 0,
      cardData: null,
      loading: false,
      isRelease
    }
  },
  computed: {
    unavailable() {
      return this.errCode === 44001
    },
    hasData() {
      if (this.unavailable) return false
      return !!this.cardData?.list?.[0]
    },
    liveWord() {
      return this.cardData?.list?.[0]?.live_benefit ?? ''
    },
    videoWord() {
      return this.cardData?.list?.[0]?.short_video_script ?? ''
    }
  },
  watch: {
    product_id: {
      handler(v) {
        if (v) {
          this.getCardData()
        }
      },
      immediate: true
    }
  },
  methods: {
    goCardDetail() {
      reportWxEvent('goodsdetail_click_livepromptcard')
      trackEvent('GoodsDetail', 'click', 'LivePromptCard')
      uni.navigateToMiniProgram({
        appId: 'wxca3e78e4d63ef5f4',
        path: `package-tools/card/detail?product_id=${this.product_id}&cards_range=3`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: gls('token') ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    goCardPage() {
      uni.navigateToMiniProgram({
        appId: 'wxca3e78e4d63ef5f4',
        path: 'pages/index/index',
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: gls('token') ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
    },
    onOpenCode() {
      this.$refs.customerServicePopupRef.onOpen()
    },
    async generateCard() {
      return this.getCardData(false)
    },
    async getCardData(platform_card_check = true) {
      if (this.loading) return
      this.loading = true
      try {
        const {
          data: { data, errCode }
        } = await handCards({
          cards_range: 3,
          product_id: this.product_id,
          platform_card_check
        })
        this.errCode = errCode

        if (errCode !== 0) {
          this.cardData = null
          return
        }
        this.cardData = data
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
