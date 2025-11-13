<template>
  <div>
    <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
      <div class="pt32 pl32 pr32">
        <div class="flex align-items-center justify-content-space-between">
          <div class="flex align-items-center">
            <div class="c333 fs40 font-weight-600 mr16">设置</div>
          </div>
          <img src="@cdn?3b0e50b4d556" style="width: 48rpx; height: 48rpx" @click="onClose" />
        </div>
        <div class="c333 fs32 font-weight-500 mt64 mb64">
          是否对【{{ item.preference_key || item.category_name }}】操作以下动作？
        </div>
        <div class="btn-area flex justify-content-end mr8 mb16">
          <div class="return-btn cff5628 fs30 font-weight-600" @click="edit">编辑类目</div>
          <div class="confirm-btn cfff fs30 font-weight-600" @click="isDel">删除</div>
        </div>
      </div>
    </u-popup>
    <u-modal
      :show="delModalShow"
      :title-style="{ color: '#333333' }"
      :show-title="false"
      show-cancel-button
      cancel-color="#666"
      confirm-color="#ff7752"
      @confirm="del"
      @cancel="onCancel"
    >
      <div slot="default" class="text-align-center fs30 c666">是否确认删除?</div>
    </u-modal>
  </div>
</template>

<script>
import { deleteMyPreferenceCategory } from '@/services/module/person'
import { cmmRoutes } from '@/routes'

export default {
  name: 'SetCustomPopup',
  data() {
    return {
      show: false,
      item: {},
      index: -1,
      delModalShow: false
    }
  },
  methods: {
    onOpen(item, index) {
      this.index = index
      this.item = item
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onCancel() {
      this.delModalShow = false
    },
    edit() {
      cmmRoutes.nav2_addDirections(this.item.preference_key, this.item)
      this.onClose()
    },
    isDel() {
      this.delModalShow = true
    },
    async del() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await deleteMyPreferenceCategory({
          id: this.item.id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.$emit('del', this.index)
        this.onClose()
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        this.onCancel()
      }
    }
  }
}
</script>

<style scoped lang="scss">
.btn-area {
  .return-btn {
    width: 200rpx;
    height: 86rpx;
    line-height: 86rpx;
    text-align: center;
    background: linear-gradient(90deg, rgb(255 135 85 / 25%) 0.98%, rgb(255 178 100 / 25%) 100%);
    border-radius: 50rpx 0 0 50rpx;
  }

  .confirm-btn {
    width: 200rpx;
    height: 86rpx;
    line-height: 86rpx;
    text-align: center;
    background: #ff5628;
    border-radius: 0 50rpx 50rpx 0;
  }
}
</style>
