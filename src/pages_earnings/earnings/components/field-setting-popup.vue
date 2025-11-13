<template>
  <u-popup :show="show" mode="bottom" round="20rpx" :safe-area-inset-bottom="true" @close="onClose">
    <div class="flex justify-content-space-between align-items-center px-24 mt-26">
      <div class="w-1 h-1"></div>
      <div class="text-#323233 font-500 text-32">字段设置</div>
      <img src="@cdn?0eaa8b9b5a8e" class="w-24 h-24" alt="" @click="onClose" />
    </div>
    <div class="mt-66 px-30 grid gap-20 grid-cols-3">
      <div
        v-for="(item, index) in fieldList"
        :key="index"
        class="text-center text-#333 text-24 py-20 rounded-70 bg-#f6f6f6"
        :class="{ 'bg-#FFF1EE check-border text-#FF7752 font-500': item.show }"
        @click="itemChoose(item, index)"
      >
        {{ item.title }}
      </div>
    </div>
    <div class="mt-48">
      <u-line color="#F1F1F1"></u-line>
    </div>
    <div class="px-24 py-20 grid grid-cols-2 gap-22">
      <div
        class="h-80 rounded-40 border-#e3e4e5 border-1 border-solid text-align-center text-#333 font-500 leading-80 text-30"
        @click="reset"
      >
        重置
      </div>
      <div
        class="h-80 rounded-40 border-#fff border-1 border-solid text-align-center text-#fff bg-#ff5628 font-500 leading-80 text-30"
        @click="ok"
      >
        确定
      </div>
    </div>
  </u-popup>
</template>

<script>
import { clone } from 'ramda'
export default {
  data() {
    return {
      show: false,
      fieldList: []
    }
  },
  methods: {
    open(fieldList = []) {
      this.show = true
      this.fieldList = clone(fieldList)
    },
    onClose() {
      this.show = false
    },
    itemChoose(item, index) {
      this.fieldList[index].show = !this.fieldList[index].show
    },
    reset() {
      this.fieldList = this.fieldList.map((item) => {
        return {
          ...item,
          show: true
        }
      })
    },
    ok() {
      this.$emit('ok', this.fieldList)
      this.onClose()
    }
  }
}
</script>

<style lang="scss" scoped>
.check-border {
  box-shadow: inset 0 0 2px #ff7752;
}
</style>
