<template>
  <u-popup :show="show" round="24rpx" mode="center" :safe-area-inset-bottom="false" @close="onClose">
    <div class="pt-32 pb-40 pl-60 pr-60">
      <div class="flex flex-direction-column justify-content-center align-items-center">
        <div class="text-[#333] text-[44px] font-600 text-center">{{ isEdit ? '更新' : '添加' }}授权</div>
        <div class="mt-32 text-[#666] text-[32px] font-300 text-center">授权暂时只能通过蝉选pc端进行授权</div>
        <div class="mt-10 text-[#666] text-[32px] font-300 text-center">请到蝉选pc个人中心进行抖客授权</div>
        <div class="mt-10 text-[#666] text-[32px] font-300 text-center">若有疑问请联系下方专属客服</div>
        <div class="mt-32 w-320 h-320 bg-[#d8d8d8]">
          <img src="@cdn?20bd22d1d6d0" class="w-320 h-320" alt="" />
        </div>
        <div class="mt-32 text-[24px] text-[#999]">微信扫一扫添加专属客服</div>
        <div
          class="mt-48 w-566 h-90 bg-[#ff5628] rounded-[12px] text-[#fff] font-600 text-[28px] leading-[90px] text-center"
          @click="close"
        >
          我知道了
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  data() {
    return {
      show: false,
      isEdit: false
    }
  },
  methods: {
    open(addOrEdit) {
      this.isEdit = !!addOrEdit
      this.show = true
    },
    close() {
      this.show = false
    },
    onClose() {}
  }
}
</script>

<style></style>
