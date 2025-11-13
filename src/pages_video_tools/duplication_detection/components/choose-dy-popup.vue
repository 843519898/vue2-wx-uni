<template>
  <div class="u-popup-zindex-10100">
    <u-popup :show="show" mode="bottom" round="16rpx" @close="close">
      <div class="px-32 bg-#fff">
        <div class="mt-40 flex items-center gap-x-24 overflow-x-scroll">
          <div
            class="border-#E5E6EB border-4 border-dashed rounded-20 flex-center-col w-176 h-204 flex-shrink-0"
            @click="authDY"
          >
            <img src="@cdn?f54482123939" alt="" class="w-64 h-64" />
            <div class="mt-20 text-24 text-#999">授权抖音号</div>
          </div>
          <u-loading-icon v-if="isLoadingDy" text="加载中" text-size="18" />
          <template v-for="item in dyList" v-else>
            <div
              :key="item.author_id"
              class="border-4 border-solid rounded-20 flex-center-col w-176 h-204 relative px-12 flex-shrink-0"
              :class="{
                'border-#FF5628 bg-#FFF6F0': author_id === item.author_id,
                'border-#E5E6EB bg-#FFF': author_id !== item.author_id
              }"
              @click="checkAuthorId(item.author_id)"
            >
              <img
                v-show="author_id === item.author_id"
                src="@cdn?0412183cac47"
                alt=""
                class="w-32 h-32 absolute right-0 top-0"
              />
              <img :src="item.info.avatar_medium" alt="" class="w-64 h-64 rounded-full" />
              <div class="mt-20 font-500 text-#333 ellipsis-1">{{ item.info.nickname }}</div>
            </div>
          </template>
        </div>
        <div class="h-120 w-full flex-center">
          <div class="w-540 h-86 flex-center c-#fff bg-#FF5628 rounded-43 text-32 font-500" @click="reDyTask">
            确定
          </div>
        </div>
      </div>
    </u-popup>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess" />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { cmmRoutes } from '@/routes'
import { authList } from '@/services/module/dou'
import { showToast } from '@/utils/tools'

export default {
  components: { AuthDouPopup },
  data() {
    return {
      show: false,
      isLoadingDy: false,
      author_id: '',
      dyList: []
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  methods: {
    open() {
      this.show = true
      this.getDyList()
    },
    close() {
      this.show = false
    },
    authDY() {
      this.$refs.authDouPopup.onOpen()
    },
    async getDyList() {
      try {
        if (this.isLoadingDy) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.isLoadingDy = true
        const {
          data: { errCode, data, errMsg }
        } = await authList()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.dyList = data?.list ?? []
        if (this.dyList.length) {
          this.checkAuthorId(this.dyList[0].author_id)
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.isLoadingDy = false
      }
    },
    checkAuthorId(id) {
      this.author_id = id
    },
    onSuccess() {
      this.author_id = ''
      this.getDyList()
    },
    reDyTask() {
      if (!this.author_id) {
        showToast('请选择一个抖音号')
        return
      }
      this.$emit('reDyTask', this.author_id)
    }
  }
}
</script>

<style scoped></style>
