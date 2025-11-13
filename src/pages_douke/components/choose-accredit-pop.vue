<template>
  <u-popup
    :show="show"
    round="24rpx"
    mode="bottom"
    :safe-area-inset-bottom="true"
    close-icon-pos="top-right"
    @close="onClose"
  >
    <div class="pt-32 pl-32 pr-32">
      <div class="flex justify-between items-center">
        <div class="w-1 h-1"></div>
        <div class="text-[36px] text-[#333] font-500">选择授权抖客号</div>
        <img src="@cdn?78859be30737" class="w-48 h-48" alt="" @click="close" />
      </div>
      <div class="mt-60">
        <div
          v-for="(item, index) in list"
          :key="index"
          class="pb-30 pt-30 item flex justify-between items-center"
          @click="itemClick(item)"
        >
          <div>
            <div class="text-[28px] text-[#333] font-500">{{ item.douke_name }}</div>
            <div class="mt-10 text-[20px] text-[#999] font-300">百应id：{{ item.authority_id }}</div>
          </div>

          <div>
            <img v-if="item.identifying == chooseId" src="@cdn?55708ae4ad6c" class="w-36 h-36" alt="" />
            <div v-else class="w-36 h-36 border-[#d8d8d8] border-solid border-1 rounded-[50%]"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-120 pt-32 pb-32 flex justify-center border-top">
      <div
        class="h-86 w-560 bg-[#ff5628] rounded-[86px] text-center leading-[86px] text-[#fff] text-[32px] font-600"
        @click="chooseOk"
      >
        选择
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  props: {
    list: {
      default: () => [],
      type: Array
    }
  },
  data() {
    return {
      show: false,
      chooseId: null
    }
  },
  methods: {
    open(id = null) {
      this.chooseId = id
      this.show = true
    },
    close() {
      this.show = false
    },
    onClose() {
      this.close()
    },
    itemClick(row) {
      this.chooseId = row.identifying
    },
    chooseOk() {
      this.$emit('choose', this.chooseId)
      this.close()
    }
  }
}
</script>

<style lang="scss" scoped>
.item {
  &:not(:last-child) {
    border-bottom: 1px solid #f5f5f5;
  }
}

.border-top {
  border-top: 1px solid #f5f5f5;
}
</style>
