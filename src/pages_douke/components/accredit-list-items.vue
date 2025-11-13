<template>
  <div class="rounded-[24px] bg-[#fff] mb-28 box-shadow">
    <div class="pt-32 pl-24 pr-24 pb-28">
      <div class="flex justify-between items-center">
        <div>
          <div class="flex items-center">
            <div class="text-[#333] text-[28px] font-500">{{ item.douke_name }}</div>
            <div
              v-if="item.status == 1"
              class="bg-[#ffecea] text-[#ff5550] text-[20px] font-400 ml-12 pt-2 pb-2 pl-14 pr-14 rounded-[8px]"
            >
              有效
            </div>
            <div
              v-else
              class="bg-[#999999] text-[#333333] text-[20px] font-400 ml-12 pt-2 pb-2 pl-14 pr-14 rounded-[8px]"
            >
              失效
            </div>
          </div>
          <div class="mt-20 text-[24px] text-[#999] font-400">百应id：{{ item.authority_id }}</div>
          <div class="mt-20 text-[24px] text-[#999] font-400">添加时间：{{ item.created_at }}</div>
        </div>
        <img v-if="!item.if_cx" src="@cdn?259e16de8ac3" class="w-60 h-60" alt="" @click="editAccredit" />
      </div>
      <div class="h-1 w-full bg-[#f1f1f1] mt-30 mb-30"></div>
      <div class="flex justify-between">
        <div class="flex items-center" @click="setDefault">
          <img v-if="item.if_default" src="@cdn?55708ae4ad6c" class="w-28 h-28" alt="" />
          <div v-else class="w-28 h-28 border-[#d8d8d8] border-solid border-1 rounded-[50%]"></div>
          <div class="ml-12 text-[#999] text-[24px]">默认</div>
        </div>
        <div v-if="!item.if_cx" class="text-[#999] text-[24px] font-400" @click="addAccredit">更新</div>
      </div>
    </div>
  </div>
</template>

<script>
import { doukeEmpowerDefault } from '@/services/module/douke.js'
export default {
  props: {
    item: {
      default: () => {},
      type: Object
    }
  },
  data() {
    return {}
  },
  methods: {
    setDefault() {
      if (this.item.if_default == 0) {
        this.formSetDefault(this.item.identifying)
      }
    },
    async formSetDefault(identifying) {
      const {
        data: { errCode, errMsg }
      } = await doukeEmpowerDefault({ identifying })
      if (!errCode) {
        uni.showToast({
          title: '设置成功！',
          icon: 'none'
        })
        this.$emit('refreshDefault', this.item)
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
      }
    },
    addAccredit() {
      this.$emit('showAddAccredit', 2)
    },
    editAccredit() {
      this.$emit('editAccredit', this.item)
    }
  }
}
</script>

<style lang="scss" scoped>
.box-shadow {
  box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%);
}
</style>
