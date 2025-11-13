<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
    <div class="pt32 pr32 pl32 pb20">
      <div class="flex justify-content-space-between align-items-center">
        <div class="c333 font-weight-500 fs36">修改名称</div>
        <img src="@cdn?703882c62c83" style="width: 32rpx; height: 32rpx" @click="onClose" />
      </div>
      <div class="input-div mt48">
        <input
          v-model="title"
          :adjust-position="false"
          type="text"
          maxlength="10"
          @focus="inputChange"
          @blur="inputKeyBoardHeight = 0"
        />
      </div>
      <div class="mt80 flex justify-content-center align-items-center">
        <div
          class="cancel-btn flex justify-content-center align-items-center c333 fs28 font-weight-600 mr30"
          @click="onClose"
        >
          取消
        </div>
        <div
          class="confirm-btn flex justify-content-center align-items-center cff5628 fs28 font-weight-600"
          @click="confirm"
        >
          确定
        </div>
      </div>
      <div :style="{ height: inputKeyBoardHeight + 'px', width: '40px' }"></div>
    </div>
  </u-popup>
</template>

<script>
import { editPalletTitle } from '@/services/module/instool/pallet'
import { showToast } from '@/utils/tools'

export default {
  name: 'ChangeTitlePopup',
  data() {
    return {
      show: false,
      id: '',
      title: '',
      inputKeyBoardHeight: 0
    }
  },
  methods: {
    inputChange(e) {
      this.inputKeyBoardHeight = e?.detail?.height ?? 0
    },
    onOpen(id, title) {
      console.log('xx', id, title)
      this.id = id
      this.show = true
      this.title = title
    },
    onClose() {
      this.show = false
    },
    async confirm() {
      try {
        const {
          data: { data, code, message }
        } = await editPalletTitle({
          fav_pallet_id: +this.id,
          title: this.title
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        showToast('修改成功')
        this.$emit('confirm')
        this.onClose()
      } catch (e) {
        showToast('网络错误')
      }
    }
  }
}
</script>

<style scoped lang="scss">
.input-div {
  width: 686rpx;
  height: 90rpx;
  padding: 25rpx 24rpx;
  background: #f9f9f9;
  border-radius: 16rpx;
}

.cancel-btn {
  width: 252rpx;
  height: 82rpx;
  border: 1rpx solid #999;
  border-radius: 44rpx;
}

.confirm-btn {
  width: 252rpx;
  height: 82rpx;
  border: 1rpx solid #ff5628;
  border-radius: 44rpx;
}
</style>
