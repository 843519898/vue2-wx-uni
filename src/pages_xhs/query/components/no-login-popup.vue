<template>
  <div>
    <div v-if="!token" class="fixed bottom-0 left-0 right-0 z-1000">
      <div class="safe-area-padding">
        <div class="p-20" :class="['pb-' + bottom]">
          <div
            class="border-2 border-solid border-#FFD9CC rounded-24 bg-gradient-to-r from-[#FAEAE5] to-[#FAF4F1] p-24 flex justify-between"
          >
            <div class="flex items-center">
              <img src="@cdn?40046d7ecace" class="w-48 h-48" />
              <span class="text-#333 font-500 text-24 ml-16">{{ title }}</span>
            </div>
            <div
              class="bg-#FF5628 text-#fff pt-7 pb-7 pl-20 pr-20 text-24 rounded-40 font-500 flex items-center justify-center line-height-none"
              @click="onLogin"
            >
              去登录
            </div>
          </div>
        </div>
      </div>
    </div>
    <login-popup ref="loginPopupRef" :from-page="fromPage" @success="onSuccessLogin" @openKefu="openKefu" />
    <code-popup ref="codePopupRef"></code-popup>
  </div>
</template>
<script>
import { cmmRoutes } from '@/routes'
import loginPopup from '@/components/login/login-popup.vue'
import CodePopup from '@/components/home/code-popup.vue'
import { mapGetters } from 'vuex'

export default {
  name: 'NoLoginPopup',
  components: { loginPopup, CodePopup },
  props: {
    bottom: {
      type: Number,
      default: () => 20
    },
    title: {
      type: String,
      default: () => '搜索结果为示意商品，登录解锁全部内容'
    }
  },
  data() {
    return {
      showLogin: false,
      fromPage: ''
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  mounted() {
    let pages = getCurrentPages() // 获取当前页面栈
    let currentPage = pages[pages.length - 1] // 获取当前页面
    this.fromPage = currentPage.route
  },
  methods: {
    onLogin() {
      // #ifdef H5
      cmmRoutes.nav2_login_register(this.fromPage)
      // #endif
      // #ifndef H5
      this.$refs.loginPopupRef.onOpen()
      // #endif
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    onSuccessLogin() {
      this.$emit('loginSuccess')
    }
  }
}
</script>

<style scoped lang="scss"></style>
