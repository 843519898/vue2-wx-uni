<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    round="28"
    :closeable="false"
    @close="close"
    @open="open"
  >
    <div class="pop-bg w-680 rounded-28 overflow-hidden">
      <div class="pt-48 pl-32 pr-32 pb-48 flex flex-direction-column justify-content-center align-items-center">
        <img src="@cdn?911b896d95a4" class="w-176 h-45" alt="" />
        <div class="mt-40 p-26">
          <div class="rounded-24 bg-f block w-618 pt-26 pb-26">
            <div class="leading-loose text-[#333] text-28 text-center" v-html="content"></div>
          </div>
        </div>

        <div class="mt-48">
          <img src="@cdn?5f3668c35b3d" class="w-566 h-90" alt="" @click="close" />
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import dayjs from 'dayjs'
export default {
  data() {
    return {
      show: false,
      content: ''
    }
  },
  methods: {
    open({ content = '' }) {
      this.show = true
      this.content = content
    },
    close() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.pop-bg {
  background: linear-gradient(180deg, #f42b5b 0%, #ff6d39 100%);
}
</style>
