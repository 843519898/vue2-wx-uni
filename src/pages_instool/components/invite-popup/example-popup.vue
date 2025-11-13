<template>
  <div>
    <u-popup :show="show" mode="bottom" round="16rpx" :safe-area-inset-bottom="false" @close="onClose">
      <div class="pt48 pl48 pr48 pb48 flex flex-direction-column relative">
        <div class="absolute" style="top: 24rpx; right: 24rpx">
          <img src="@cdn?3c2b2c041a51" style="width: 32rpx; height: 32rpx" @click="onClose" />
        </div>
        <div class="font-weight-600 fs32 c333">服务关系示例</div>
        <div class="fs24 c666 mt32">达人打开蝉选首页始终显示您的专属头像和昵称</div>
        <img src="@cdn?5c3b2561b7f1" style="width: 470rpx; height: 246rpx" class="mt16" />
        <div class="fs24 c666 mt32">达人可以在首页直接联系您</div>
        <img src="@cdn?47f0cf9f7a51" style="width: 472rpx; height: 594rpx" class="mt16" />
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'ExamplePopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style scoped lang="scss"></style>
