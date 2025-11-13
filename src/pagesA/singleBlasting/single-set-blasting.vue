<template>
  <div class="page-background-F5F5F5 safe-area-inset-bottom">
    <div class="mt32 ml24 mr24 relative">
      <div class="fs24 c666">系统将根据你设置的1分钟内出单数量推送提醒</div>
      <div class="mt20">
        <div class="br24 bg-f" style="height: 96rpx">
          <div class="pl24 pr24 flex justify-content-space-between" style="line-height: 96rpx">
            <!-- <div class="fs24 c333s">{{ formData.blast_count }}</div> -->
            <u-input
              v-model="formData.blast_count"
              type="number"
              maxlength="5"
              :border="false"
              style="width: 100%"
              class="flex-1"
              :focus="true"
              :height="96"
            />
            <div class="c999">单</div>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-of-single-box safe-area-inset-bottom">
      <div class="btn" :loading="loading" @click="setSetting">保存</div>
    </div>
    <!-- <u-picker mode="multiSelector" v-model="pickerShow" :default-selector='[0, 1, 3]'></u-picker> -->
  </div>
</template>

<script>
import { getCreateOne } from '@/services/module/user.js'

export default {
  data() {
    return {
      formData: {
        blast_status: 0,
        blast_count: 0,
        dayily_status: 0,
        report_status: 0,
        report_interval: 0
      },
      pickerShow: false,
      loading: false
    }
  },
  onLoad(option) {
    console.log(option)
    this.getRouterData(option)
  },
  methods: {
    getRouterData(option) {
      Object.keys(this.formData).forEach((item) => {
        this.formData[item] = Number(option[item])
      })
    },
    async setSetting() {
      if (this.loading) return false
      const formData = { ...this.formData }
      formData.blast_count = formData.blast_count - 0
      if (formData.blast_count == 0) {
        uni.showToast({
          title: '不能为0或为空',
          icon: 'none'
        })
        return false
      }
      if (formData.blast_count > 10000) {
        uni.showToast({
          title: '不能大于一万',
          icon: 'none'
        })
        return false
      }
      this.loading = true
      try {
        const {
          data: { errCode, errMsg }
        } = await getCreateOne(formData)
        if (!errCode) {
          uni.showToast({
            title: '修改成功',
            icon: 'none'
          })
          uni.navigateBack({ delta: 1 })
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
    }
  }
}
</script>

<style lang="scss" scoped>
.page-background-F5F5F5 {
  &::after {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    background: #f5f5f5;
    content: ' ';
  }
}

.bottom-of-single-box {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100vw;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .btn {
    height: 86rpx !important;
    margin: 16rpx 24rpx !important;
    font-size: 32rpx !important;
    font-weight: 600 !important;
    line-height: 86rpx !important;
    color: #fff !important;
    text-align: center !important;
    background: #ff5628 !important;
    border-radius: 43rpx !important;
  }
}
</style>
