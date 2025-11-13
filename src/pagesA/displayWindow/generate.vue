<template>
  <div v-if="token">
    <div
      class="h-[100vh] pt-332 box-sizing-border-box"
      :style="{
        background: list1.length > 0 ? 'linear-gradient(180deg, #ffe2e2 14.62%, #fff 100%)' : '#F8F9FA'
      }"
    >
      <template v-if="list1.length > 0">
        <div class="flex-center">
          <div class="w-420 h-420 rounded-full relative flex-center" style="border: 2rpx solid #ff5628">
            <div class="absolute left-0 right-0 bottom-0 top-0 animation-full">
              <div class="rounded-full w-27 h-27 bg-[#FF5628] absolute bottom-30 left-60"></div>
              <div class="rounded-full w-20 h-20 bg-[#FF5628] absolute top-60 left-40"></div>
              <div class="rounded-full w-30 h-30 bg-[#FF5628] absolute top-32 right-60"></div>
            </div>
            <div class="w-388 h-388 rounded-full relative flex-center" style="border: 2rpx solid #ff5628">
              <div class="w-364 h-364 rounded-full relative flex-center" style="border: 2rpx dashed #ff5628">
                <div class="absolute left-0 right-0 bottom-0 top-0 animation-inside-full">
                  <div class="rounded-full w-20 h-20 bg-[#FF5628] absolute bottom-54 right-32"></div>
                </div>
                <div class="w-340 h-340 rounded-full relative flex-center" style="border: 2rpx solid #ff5628">
                  <div class="w-180 h-180 rounded-full bg-f flex-center">
                    <div class="w-170 h-170 rounded-full overflow-hidden">
                      <u-swiper
                        :list="list1"
                        class="w-170 h-170 rounded-full"
                        height="170rpx"
                        radius="85rpx"
                      ></u-swiper>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex-center mt-120">
          <div class="w-360" style="transform: translateX(25rpx)">
            <u-line-progress
              :percentage="time"
              :show-text="false"
              active-color="#FF5628"
              inactive-color="rgba(236, 236, 236, 0.5)"
              class="w-360"
              :height="10"
            ></u-line-progress>
          </div>
          <div class="ml-18 c333 fs20 w-40 font-weight-500" style="transform: translateX(25rpx)">{{ time }}%</div>
        </div>
        <div class="flex-center text-[#111111] fs20 mt-16">正在为您检测橱窗商品...</div>
      </template>
      <template v-else>
        <div class="flex-center flex-direction-column">
          <img src="@cdn?41bfb53b75c9" class="w-200 h-200 rounded-full" />
          <div class="c666 fs24 mt-32">检测失败，请先授权抖音号</div>
          <div class="mt-64">
            <u-button
              type="primary"
              shape="circle"
              color="#FF5628"
              :custom-style="{
                width: '280rpx',
                height: '80rpx',
                fontWeight: '600'
              }"
              @click="onClickFunc"
              >立即授权</u-button
            >
          </div>
        </div>
      </template>
      <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
    </div>
  </div>
  <div v-else class="h-screen w-screen bg-#E2E2E2" @click="goLogin">
    <img src="@cdn?728685251903" alt="" class="w-full" mode="widthFix" />
  </div>
</template>
<script>
import { authList } from '@/services/module/dou'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { reportWxEvent, trackEvent } from '@/common/event'
import { getTotalIncCommission } from '@/services/module/store'
import { showToast } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'

export default {
  components: { AuthDouPopup },
  data() {
    return {
      douList: [],
      list1: [],
      time: 0,
      timeInterval: '',
      timeOut: '',
      douObjInfo: {}
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  watch: {
    token: {
      handler(v) {
        if (v) {
          this.getDouInfoList()
          this.getDouList()
        }
      }
    }
  },
  onLoad() {
    this.getDouInfoList()
    this.getDouList()
    reportWxEvent('commissiondetectiontool_view_commissiondetectionpage')
    trackEvent('Commissiondetectiontool', 'View', 'commissiondetectionpage')
  },
  onUnload() {
    this.time = 0
    clearInterval(this.timeInterval)
    clearTimeout(this.timeOut)
  },
  methods: {
    goLogin() {
      cmmRoutes.nav2_login()
    },
    getDouInfoList() {
      return new Promise(async (resolve) => {
        try {
          this.loading = true
          const {
            data: { data, errCode, errMsg }
          } = await getTotalIncCommission(undefined, false)
          if (errCode !== 0) {
            showToast(errMsg)
            return
          }
          this.douObjInfo = data
        } catch (e) {
          console.log('err', e)
        } finally {
          this.loading = false
        }
      })
    },
    getDouList() {
      return new Promise(async (resolve) => {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await authList(
            {
              with_dy_id: true
            },
            false
          )
          if (errCode !== 0) {
            showToast(errMsg)
            return
          }
          data?.list.forEach((item) => {
            this.list1.push(item.info?.avatar_medium)
          })
          if (this.list1.length !== 0) {
            this.timeInterval = setInterval(() => {
              if (this.time >= 100 && this.douObjInfo?.author) {
                clearInterval(this.timeInterval)
                this.timeOut = setTimeout(() => {
                  uni.redirectTo({
                    url: `/pagesA/displayWindow/result?can_improve_product_count=${this.douObjInfo?.can_improve_product_count}&total_increase_commission=${this.douObjInfo?.total_increase_commission}&douLength=${this.douObjInfo?.author.length}`
                  })
                }, 500)
              } else if (this.time >= 100) {
                this.time = 100
              } else {
                this.time += 1
              }
            }, 30)
          }
        } catch (e) {
          console.log('err', e)
        }
      })
    },
    onClickFunc() {
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getDouInfoList()
      this.getDouList()
    }
  }
}
</script>

<style scoped lang="scss">
.animation-full {
  animation: move1 8s linear infinite;
}
@keyframes move1 {
  0% {
    transform: rotate(0);
  }

  100% {
    transform: rotate(360deg);
  }
}

.animation-inside-full {
  animation: move2 8s linear infinite;
}
@keyframes move2 {
  0% {
    transform: rotate(0);
  }

  100% {
    transform: rotate(-360deg);
  }
}
</style>
