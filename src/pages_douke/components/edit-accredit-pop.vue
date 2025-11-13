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
        <div class="text-[36px] text-[#333] font-500">编辑授权</div>
        <img src="@cdn?78859be30737" class="w-48 h-48" alt="" @click="close" />
      </div>

      <div class="mt-60">
        <u--form ref="uForm" label-position="left" :rules="rules" label-width="120rpx">
          <u-form-item ref="item1" label="名称" prop="form.douke_name" border-bottom>
            <u--input
              ref="doukeNameRef"
              v-model="form.douke_name"
              border="none"
              type="text"
              placeholder="自定义抖客名称"
              :show-word-limit="true"
              maxlength="10"
            ></u--input>
          </u-form-item>
          <u-form-item ref="item1" label="百应id" prop="form.identifying">
            <div class="text-[#999]">{{ rowInfo.authority_id }}</div>
          </u-form-item>
        </u--form>
      </div>
    </div>
    <div class="mt-120 bottom-btn-box">
      <u-button
        type="primary"
        shape="circle"
        plain
        text="确认"
        loading-text="保存修改中"
        :loading="loading"
        :disabled="loading"
        :custom-style="{
          borderColor: '#FF5628',
          color: '#FF5628',
          width: '370rpx',
          height: '86rpx',
          marginTop: '18rpx'
        }"
        @click="submit"
      ></u-button>
    </div>
  </u-popup>
</template>

<script>
import { doukeEmpowerEdit } from '@/services/module/douke.js'
export default {
  data() {
    return {
      show: false,
      loading: false,
      isFocus: false,
      rowInfo: {},
      form: {
        identifying: null,
        douke_name: null
      },
      isEdit: false,
      rules: {
        douke_name: {
          type: 'string',
          min: 1,
          max: 10,
          message: '请输入名称',
          trigger: ['change']
        }
      }
    }
  },
  methods: {
    open(rowInfo) {
      this.reset()
      this.rowInfo = rowInfo
      this.form.identifying = rowInfo.identifying
      this.form.douke_name = rowInfo.douke_name

      this.show = true
      this.isFocus = true
    },
    close() {
      this.show = false
    },
    onClose() {},
    reset() {
      this.form = { identifying: null, douke_name: null }
      this.rowInfo = {}
      this.focus = false
    },
    submit() {
      if (!this.form.douke_name) {
        uni.showToast({
          title: '请输入名称',
          icon: 'none'
        })
        return false
      }
      this.toForm()
    },
    async toForm() {
      try {
        if (this.loading) return false
        this.loading = true
        const {
          data: { errCode, errMsg }
        } = await doukeEmpowerEdit(this.form)
        if (!errCode) {
          uni.showToast({
            title: '设置成功',
            icon: 'none'
          })
          this.$emit('success')
          this.close()
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-btn-box {
  background: #fff;
  box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%);
}
</style>
