<template>
  <div class="pl-20 pr-20 mb-40">
    <div
      v-if="showCommision"
      class="h-96 flex align-items-center justify-content-space-between rounded-24 relative pl-24 pr-24"
      style="background: linear-gradient(90deg, #fcece7 0, #fcf6f3 100%); border: 2rpx solid #ffd9cc"
    >
      <img
        src="@cdn?2b69c08d1ca2"
        class="w-32 h-32 absolute top-[-10px] right-[-10px]"
        style="z-index: 10"
        @click.stop="onCloseCommision"
      />
      <div class="flex align-items-center">
        <img src="@cdn?23dadafdcb1e" class="w-48 h-48" />
        <span class="c333 fs24 ml-12 font-500">开启商品高佣通知，随时掌握商品佣金情况</span>
      </div>
      <div
        class="flex-center w-132 h-48 bg-primary rounded-40 text-#FFF text-20 font-500"
        @click.stop="onCommision"
      >
        去开启
      </div>
    </div>
    <!--    <div v-if="showCommision" class="h-106 rounded-24 relative flex-center" @click.stop="onCommision">-->
    <!--      <img-->
    <!--        src="@cdn?2b69c08d1ca2"-->
    <!--        class="w-32 h-32 absolute top-[-10px] right-[-10px]"-->
    <!--        style="z-index: 10"-->
    <!--        @click.stop="onCloseCommision"-->
    <!--      />-->
    <!--      <img src="@cdn?1ee2272f5caa" class="w-700 h-106" />-->
    <!--    </div>-->
    <div
      v-if="showNotice"
      class="h-96 flex align-items-center justify-content-space-between rounded-24 relative pl-24 pr-24"
      style="background: linear-gradient(90deg, #fcece7 0, #fcf6f3 100%); border: 2rpx solid #ffd9cc"
    >
      <img
        src="@cdn?2b69c08d1ca2"
        class="w-32 h-32 absolute top-[-10px] right-[-10px]"
        style="z-index: 10"
        @click.stop="onCloseNotice"
      />
      <div class="flex align-items-center">
        <img src="@cdn?23dadafdcb1e" class="w-48 h-48" />
        <span class="c333 fs24 ml-12 font-500"
          >开启自动提佣：实时检测，第一时间提升商品佣金（不会替换定向链接商品）</span
        >
      </div>
      <div class="flex-center w-132 h-48 bg-primary rounded-40 text-#FFF text-20 font-500" @click.stop="setConfig">
        去开启
      </div>
    </div>
  </div>
</template>
<script>
import { getBlastConfig, userInfo, uSwitchSetConfig } from '@/services/module/user'
import dayjs from 'dayjs'
import { gls, sls } from '@/utils/storage'
import { mapActions, mapGetters } from 'vuex'
import { authList } from '@/services/module/dou'

export default {
  name: 'BottomNoticePopup',
  data() {
    return {
      showNotice: false,
      showCommision: false,
      isHavDou: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  async mounted() {
    await this.getData()
    // this.getConfigApi()
  },
  methods: {
    async getData() {
      if (!this.token) return
      await this.getDouApi()
      if (this.isHavDou) return
      this.getUswitchConfigApi()
    },
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    async getDouApi() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await authList()
        this.isHavDou = data?.list.length === 0
      } catch (e) {
        console.log(e)
      }
    },
    async updateUser() {
      const {
        data: { data, errCode }
      } = await userInfo({}, false)
      if (errCode != 0) {
        return
      }
      await this.updateUserInfo(data)
    },
    async getUswitchConfigApi() {
      const date = dayjs().format('YYYY-MM-DD')
      if (this.info?.sys_config?.auto_change_cosratio?.status === 1 && gls('isShowBottomCommisionPopup') != date) {
        this.showNotice = true
        this.showCommision = false
      } else {
        this.getConfigApi()
      }
    },
    async getConfigApi() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBlastConfig()
        const date = dayjs().format('YYYY-MM-DD')
        if (gls('isShowBottomNoticePopup') != date && data?.cosratio_change_status !== 1) {
          this.showNotice = false
          this.showCommision = true
        }
      } catch (e) {
        console.log(e)
      }
    },
    onCloseNotice() {
      const date = dayjs().format('YYYY-MM-DD')
      sls('isShowBottomCommisionPopup', date)
      this.showNotice = false
    },
    onCloseCommision() {
      const date = dayjs().format('YYYY-MM-DD')
      sls('isShowBottomNoticePopup', date)
      this.showCommision = false
      this.getUswitchConfigApi()
      // this.getConfigApi()
      // try {
      //   const {
      //     data: { errCode, errMsg }
      //   } = await uSwitchSetConfig({
      //     name: 'auto_change_cosratio',
      //     status: 1
      //   })
      //   if (errCode !== 0) {
      //     uni.showToast({
      //       title: errMsg,
      //       icon: 'none'
      //     })
      //     return
      //   }
      //   this.updateUser()
      // } catch (e) {
      //   console.log(e)
      // }
    },
    onNotice() {
      uni.navigateTo({
        url: '/pagesA/singleBlasting/index'
      })
    },
    onCommision() {
      uni.navigateTo({
        url: '/pagesA/singleBlasting/index'
      })
    },
    async setConfig() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'auto_change_cosratio',
          status: 2
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '开启成功',
          icon: 'none'
        })
        this.showNotice = false
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
