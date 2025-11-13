<template>
  <div class="min-h-[100vh] bg-[#F5F5F5] pt-40 pl-32 pr-32">
    <div class="bg-f rounded-24 pt-46 pl-32 pr-32 pb-70">
      <div class="c333 fs-28">当前认证身份</div>
      <div class="flex align-items-center mt-32">
        <div class="c999 fs-28">认证人姓名</div>
        <div class="c333 fs-28 ml-48">{{ userFace.name }}</div>
      </div>
      <div class="flex align-items-center mt-32">
        <div class="c999 fs-28">身份证号码</div>
        <div class="c333 fs-28 ml-48">{{ userFace.id_card }}</div>
      </div>
    </div>
    <div class="fixed bottom-0 left-0 right-0 safe-area-padding">
      <div class="pb-12 flex-center">
        <u-button
          type="primary"
          color="#FF5628"
          :custom-style="{
            width: '640rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            fontWeight: '600'
          }"
          @click="onClickFunc"
          >更换认证身份</u-button
        >
      </div>
    </div>
    <face-contact-popup ref="faceContactPopupRef"></face-contact-popup>
  </div>
</template>
<script>
import FaceContactPopup from './components/face-contact-popup.vue'
import { getUserFaceVerify } from '@/services/module/user'

export default {
  components: { FaceContactPopup },
  data() {
    return {
      userFace: {}
    }
  },
  onLoad() {
    this.getUserFaceVerifyApi()
  },
  methods: {
    onClickFunc() {
      this.$refs.faceContactPopupRef.onOpen()
    },
    async getUserFaceVerifyApi() {
      try {
        const {
          data: { data, errCode }
        } = await getUserFaceVerify()
        this.userFace = data ?? {}
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
