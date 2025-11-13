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
        <div class="text-[36px] text-[#333] font-500">{{ isEdit ? '编辑' : '添加' }}授权</div>
        <img src="@cdn?78859be30737" class="w-48 h-48" alt="" @click="close" />
      </div>

      <div class="mt-60">
        <u--form ref="uForm" label-position="left" label-width="170rpx">
          <u-form-item label="名称" prop="form.site_name" border-bottom>
            <u--input
              ref="doukeNameRef"
              v-model="form.site_name"
              border="none"
              type="text"
              placeholder="自定义推广位名称"
              :show-word-limit="true"
              maxlength="10"
            ></u--input>
          </u-form-item>
          <u-form-item label="授权抖客号" prop="form.identifying" border-bottom>
            <div v-if="isEdit" class="flex justify-between items-center">
              <div class="text-[#aaaaaa] text-[28px]">{{ matchDoukeName(rowInfo.identifying) }}</div>
            </div>
            <div v-else class="flex justify-between items-center" @click="chooseAcc">
              <div v-if="form.identifying" class="text-[#333333] text-[28px] font-400">
                {{ matchDoukeName(form.identifying) }}
              </div>
              <div v-else class="text-[#aaaaaa] text-[28px]">请选择</div>
              <img src="@cdn?0e1e7f6a4be0" class="w-14 h-24" alt="" />
            </div>
          </u-form-item>
          <u-form-item v-if="isEdit" label="推广位id" border-bottom>
            <div class="text-[#aaaaaa] text-[28px] ellipsis-1">{{ rowInfo.pid }}</div>
          </u-form-item>
        </u--form>
        <div class="mt-40 flex">
          <div class="flex items-center" @click="setDefault">
            <img v-if="form.if_default" src="@cdn?55708ae4ad6c" class="w-28 h-28" alt="" />
            <div v-else class="w-28 h-28 inside-boxshadown rounded-[50%]"></div>
            <div class="ml-12 text-[#999] text-[24px]">设为默认</div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-120 bottom-btn-box">
      <u-button
        type="primary"
        shape="circle"
        plain
        :custom-style="{
          borderColor: '#FF5628',
          color: '#FF5628',
          backgroundColor: '#fff',
          width: '370rpx',
          height: '86rpx',
          marginTop: '18rpx'
        }"
        :loading-text="'保存中'"
        :loading="loading"
        :disabled="loading"
        text="确认"
        @click="submit"
      ></u-button>
    </div>
    <ChooseAccreditPop ref="ChooseAccreditPopRef" :list="empowerList" @choose="chooseEmit" />
  </u-popup>
</template>

<script>
import { doukePromotionEdit, doukePromotionAdd } from '@/services/module/douke.js'
import ChooseAccreditPop from './choose-accredit-pop.vue'

export default {
  components: {
    ChooseAccreditPop
  },
  props: {
    empowerList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false,
      loading: false,
      isFocus: false,
      rowInfo: {},
      form: {
        identifying: null,
        site_name: null,
        if_default: false
      },
      isEdit: false
    }
  },
  methods: {
    open(rowInfo = {}) {
      this.reset()
      if (rowInfo.identifying) {
        this.isEdit = true
        this.form.if_default = rowInfo.if_default == 1
      }
      this.rowInfo = rowInfo
      this.form.identifying = rowInfo.identifying
      this.form.site_name = rowInfo.site_name
      this.form.site_name = rowInfo.site_name

      this.show = true
    },
    close() {
      this.show = false
    },
    onClose() {},
    reset() {
      this.isEdit = false
      this.form = { identifying: null, site_name: null, if_default: false }
      this.rowInfo = {}
    },
    submit() {
      if (!this.form.site_name) {
        uni.showToast({
          title: '请输入名称',
          icon: 'none'
        })
        return false
      }
      if (!this.form.identifying) {
        uni.showToast({
          title: '请选择抖客号',
          icon: 'none'
        })
        return false
      }
      if (this.isEdit) {
        this.toFormEdit()
      } else {
        this.toFormAdd()
      }
    },
    async toFormAdd() {
      try {
        this.loading = true
        const {
          data: { errCode, errMsg }
        } = await doukePromotionAdd(this.form)
        if (!errCode) {
          uni.showToast({
            title: '添加成功',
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
    },
    async toFormEdit() {
      try {
        this.loading = true
        const { pid } = this.rowInfo
        const formData = {
          pid,
          ...this.form
        }
        const {
          data: { errCode, errMsg }
        } = await doukePromotionEdit(formData)
        if (!errCode) {
          uni.showToast({
            title: '修改成功',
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
    },
    matchDoukeName(identifying) {
      const idx = this.empowerList.find((item) => item.identifying == identifying)
      if (idx) {
        return idx.douke_name
      }
      return ''
    },
    chooseEmit(id) {
      this.form.identifying = id
    },
    chooseAcc() {
      this.$refs.ChooseAccreditPopRef.open(this.form.identifying)
    },
    setDefault() {
      this.form.if_default = !this.form.if_default
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-btn-box {
  background: #fff;
  box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%);
}

.inside-boxshadown {
  box-shadow: 0 0 0 1rpx #d8d8d8 inset;
}
</style>
