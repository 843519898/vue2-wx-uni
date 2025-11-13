<template>
  <div class="flex justify-center flex-1 w-750">
    <div class="h-80 rounded-60 w-650 flex-shrink-0 bg-#fff flex items-center pl-20 pr-6 relative">
      <img src="@cdn?01e64f4845cf" class="w-32 h-32 mr-16" />
      <u--input
        v-model="value"
        placeholder="达人名称、抖音号或直播间链接"
        border="none"
        font-size="26rpx"
        @change="change"
        @confirm="onFuncButton"
      ></u--input>
      <img v-if="value" src="@cdn?0d4f963328cc" class="w-36 h-36 mr-18 ml-18" @click="value = ''" />
      <u-button
        type="primary"
        shape="circle"
        color="#FF5628"
        :custom-style="{
          width: '136rpx',
          height: '68rpx',
          color: '#FFFFFF',
          fontSize: '32rpx',
          fontWeight: 600
        }"
        @click="onFuncButton()"
        >搜索
      </u-button>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      value: ''
    }
  },
  methods: {
    onFuncButton() {
      if (!this.value) {
        uni.showToast({
          title: '请输入搜索内容',
          icon: 'none'
        })
        return
      }
      this.$emit('search', { keyword: this.value })
    },
    change(e) {
      if (!e) {
        this.$emit('onBackStatus')
      }
    }
  }
}
</script>
<style scoped lang="scss"></style>
