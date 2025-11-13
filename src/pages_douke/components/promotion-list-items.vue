<template>
  <div class="rounded-[24px] bg-[#fff] mb-28 box-shadow">
    <div class="pt-32 pl-24 pr-24 pb-28">
      <div class="flex justify-between items-center">
        <div>
          <div class="flex items-center">
            <div class="text-[#333] text-[28px] font-500">{{ item.site_name }}</div>
          </div>
          <div class="mt-20 text-[24px] text-[#999] font-400 ellipsis-1">推广位id：{{ item.pid }}</div>
        </div>
        <img v-if="!item.if_cx" src="@cdn?259e16de8ac3" class="w-60 h-60" alt="" @click="editPromotion" />
      </div>
      <div class="h-1 w-full bg-[#f1f1f1] mt-30 mb-30"></div>
      <div class="flex justify-between">
        <div class="flex items-center" @click="setDefault">
          <img v-if="item.if_default == 1" src="@cdn?55708ae4ad6c" class="w-28 h-28" alt="" />
          <div v-else class="w-28 h-28 border-[#d8d8d8] border-solid border-1 rounded-[50%]"></div>
          <div class="ml-12 text-[#999] text-[24px]">默认</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { doukePromotionEdit } from '@/services/module/douke.js'
import { clone } from 'ramda'
export default {
  props: {
    item: {
      default: () => {},
      type: Object
    }
  },
  data() {
    return {
      loading: false
    }
  },
  methods: {
    setDefault() {
      if (this.item.if_default == 0) {
        this.formSetDefault()
      }
    },
    async formSetDefault() {
      let formData = clone(this.item)
      this.loading = true
      formData.if_default = true
      try {
        const {
          data: { errCode, errMsg }
        } = await doukePromotionEdit(formData)
        if (!errCode) {
          uni.showToast({
            title: '设置成功！',
            icon: 'none'
          })
          this.$emit('refreshDefault', formData)
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = false
      }
    },
    editPromotion() {
      this.$emit('editPromotion', this.item)
    }
  }
}
</script>

<style lang="scss" scoped>
.box-shadow {
  box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%);
}
</style>
