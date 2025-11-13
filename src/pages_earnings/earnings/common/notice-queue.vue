<template>
  <div>
    <!-- 授权过期 -->
    <div v-if="showExpired" class="box relative pl-24 pr-32">
      <div class="flex justify-between items-center h-full">
        <div class="flex align-items-center">
          <img src="@cdn?23dadafdcb1e" class="w-48 h-48" alt="" />
          <div class="text-24 text-#333 text-center leading-36 ml-12">
            {{ expiredAuthorNum }}个小红书号授权过期，影响订单数据统计
          </div>
        </div>
        <div
          class="w-102 h-48 rounded-200 bg-#ff5628 text-24 text-white flex-center-col font-500"
          @click="openList"
        >
          去授权
        </div>
      </div>
      <!-- 关闭按钮 -->
      <img src="@cdn?0c9793712aed" class="absolute -right-12 -top-12 w-32 h-32" alt="" @click="onClose" />
    </div>
    <!-- 抖音号授权过期弹窗 -->
    <auth-expired-popup
      ref="authExpiredPopupRef"
      :auto-open="false"
      @showQuene="onShowQuene"
      @close="onClose"
    ></auth-expired-popup>
  </div>
</template>

<script>
import AuthExpiredPopup from '@/components/home/auth-expired-popup'
import { mapGetters } from 'vuex'

export default {
  name: 'NoticeQueue',
  components: { AuthExpiredPopup },
  data() {
    return {
      expiredAuthorNum: 0,
      showExpired: false,
      showAuto: false,
      showNotice: false
    }
  },
  computed: {
    ...mapGetters('user', ['info'])
  },
  methods: {
    // 初始化
    noticeInit() {},
    onShowQuene(num) {
      this.showExpired = true
      this.expiredAuthorNum = num
    },
    openList() {
      this.$refs.authExpiredPopupRef.eariningOpen()
    },
    onClose() {
      this.showExpired = false
      this.$refs.authExpiredPopupRef.setCuurentClosePopupTime()
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  height: 96rpx;
  background: linear-gradient(
    265deg,
    rgb(255 247 241 / 50%) -14.93%,
    rgb(255 224 213 / 50%) 89.95%,
    rgb(255 237 227 / 50%) 89.95%
  );
  border: 2rpx solid #ffd9cc;
  border-radius: 24rpx;
  backdrop-filter: blur(30rpx);
}
</style>
