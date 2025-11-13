<template>
  <u-overlay :show="show">
    <div class="box box-border" @click.stop="">
      <div
        class="flex flex-direction-column items-center"
        style="position: relative; width: 682rpx; min-height: 580rpx; overflow: hidden; border-radius: 24rpx"
      >
        <div class="w-full h-1"></div>
        <img
          class="absolute w-full h-full absolute"
          style="width: 100%; height: 100%"
          src="@cdn?ff78bf27bfdc"
          alt=""
        />
        <img src="@cdn?3293a7f956ef" class="w-456 h-56 mt-94" />

        <div class="w-618 bg-white mt-48 z-2 rounded-24 p-32 box-border">
          <div class="text-#666 text-28 break-words" style="text-align: justify">
            {{ codeData.dk_password }}
          </div>
        </div>
        <div
          class="mt-48 w-566 h-90 rounded-45 z-2 flex-center mb-48"
          style="background: linear-gradient(180deg, #ffa353 0%, #fa1820 83.33%, #fb2123 100%)"
          @click="copyPassword"
        >
          <div class="text-white text-center text-28 font-600">复制口令</div>
        </div>
      </div>
      <img
        style="display: flex; width: 80rpx; height: 80rpx; margin-top: 80rpx; justify-content: center"
        src="@cdn?74d19fadde2f"
        @click="onClose"
      />
    </div>
  </u-overlay>
</template>

<script>
import { copyToClipboard } from '@/utils/tools'

export default {
  name: 'PasswordPopup',
  props: {
    codeData: Object
  },
  data() {
    return {
      show: false,
      msg: '5u-:/ 按长緮墆此条消息，恺达ɒǪʮ溲ɎȈӢ索，查看活动详情￠￠x8M7tp9cKkyXG8ΘΘ##x8M7tp9cKkyXG8##'
    }
  },
  methods: {
    copyPassword() {
      copyToClipboard(this.codeData.dk_password)
    },
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  display: flex;
  width: 100%;
  height: 100%;
  padding: 0 32rpx;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
