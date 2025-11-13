<template>
  <div v-if="toast">
    <div
      v-if="type === 1"
      style="background: rgb(0 0 0 / 50%)"
      class="fixed left-50% -translate-x-50% top-0 w-screen h-screen box-border flex-center flex-col z-99999 px-30"
      @click="close"
    >
      <div
        class="bg-#fff box-border w-full px-30 rounded-28 py-40 px-52 flex flex-col items-center"
        @click.stop="() => {}"
      >
        <div class="text-44 c-#111 font-600">{{ toastInfo.title }}</div>
        <div class="bg-#F7F8FA py-40 px-50 my-52 flex flex-col items-center rounded-12">
          <div class="flex items-center">
            <img class="w-32 h-32" src="@cdn?14dea9892b00" alt="" />
            <div class="c-#FF5628 text-32 ml-8">蝉选积分 +{{ toastInfo.score }}</div>
          </div>
          <div class="c-#666 text-32 mt-10">{{ toastInfo.content }}</div>
        </div>
        <div class="w-full box-border grid grid-cols-2 gap-26">
          <div
            class="border-#E5E6EB border-2 border-solid flex-center h-90 text-28 font-600 c-#666 rounded-45"
            @click="close"
          >
            下次再说
          </div>
          <div class="bg-#FF5628 c-#fff text-28 font-600 flex-center rounded-45" @click="goPointsCenter">
            获取更多积分
          </div>
        </div>
      </div>
    </div>
    <div
      v-else-if="type === 2"
      class="fixed left-50% -translate-x-50% top-25% w-316 bg-#333 rounded-24 p-50 box-border flex items-center flex-col z-9999"
    >
      <img class="w-96 h-96 flex-shrink-0" src="@cdn?c8e538c9900c" alt="" />
      <div class="mt-30 text-36 c-#fff font-500">{{ toastInfo.title }}</div>
      <div v-if="isAddStore" class="text-24 mt-10 c-#fff">已自动同步至选品车</div>
      <div class="flex items-center mt-8">
        <img class="w-32 h-32" src="@cdn?14dea9892b00" alt="" />
        <div class="ml-8 text-24 c-#fff">蝉选积分 +{{ toastInfo.score }}</div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import store from '@/store'

export default {
  data() {
    return {
      type: 0,
      timer: []
    }
  },
  computed: {
    ...mapGetters('points', ['toast', 'toastInfo', 'pointsResolve']),
    isAddStore() {
      return this.toastInfo?.isAddStore ?? false
    }
  },
  watch: {
    toast: {
      handler(v) {
        if (v) {
          this.open(this.toastInfo)
        }
      }
    }
  },
  destroyed() {
    this.close()
  },
  methods: {
    open() {
      this.type = this.toastInfo.type
      this.timer.forEach((item) => {
        clearTimeout(item)
      })
      this.timer.length = 0
      if (this.type === 2) {
        const outTimer = setTimeout(() => {
          this.close()
        }, this.toastInfo?.timeOut ?? 3000)
        this.timer.push(outTimer)
      }
    },
    close() {
      store.dispatch('points/closeToast')
      store.dispatch('points/resolvePromise')
    },
    goPointsCenter() {
      uni.navigateTo({ url: '/pages_points/points-center' })
    }
  }
}
</script>

<style scoped lang="scss"></style>
