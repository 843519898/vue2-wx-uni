<template>
  <div class="bg flex flex-col items-center w-750 h-308 safe-area-padding">
    <div class="mt-140 text-32">您当前是游客，权限不足，请先登录</div>
    <div
      class="w-476 h-80 mt-16 bg-#FF5628 flex-center text-white text-28 font-600 rounded-50"
      @click.stop="gotoLogin"
    >
      立即登录
    </div>
    <login-popup ref="loginPopupRef" :from-page="fromPage" />
  </div>
</template>
<script>
import { cmmRoutes } from '@/routes'
import loginPopup from '@/components/login/login-popup.vue'
export default {
  components: { loginPopup },
  data() {
    return {
      fromPage: ''
    }
  },
  mounted() {
    let pages = getCurrentPages() // 获取当前页面栈
    let currentPage = pages[pages.length - 1] // 获取当前页面
    this.fromPage = currentPage.route
  },
  methods: {
    gotoLogin() {
      // #ifdef H5
      cmmRoutes.nav2_login_register(this.fromPage)
      // #endif
      // #ifndef H5
      this.$refs.loginPopupRef.onOpen()
      // #endif
    }
  }
}
</script>
<style scoped lang="scss">
.bg {
  background: linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, #fff 41%);
}
</style>
