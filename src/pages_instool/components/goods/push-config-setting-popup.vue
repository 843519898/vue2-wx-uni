<template>
  <u-popup :show="show" mode="bottom" round="16rpx" z-index="10099" @close="show = false">
    <div class="pushConfigSettingPopup">
      <div class="c333 fs36 font-weight-500">标题</div>
      <div class="input-box flex align-items-center mt24">
        <u-input v-model="title" placeholder="请输入标题（8-10个字）" border="none" maxlength="10" />
      </div>
      <div class="c333 fs36 font-weight-500 mt48">小程序图片内容</div>
      <div class="input-box flex align-items-center mt24">
        <u-input v-model="cover_value" placeholder="图片内容展示（2-4个字）" border="none" maxlength="4" />
      </div>
      <div class="btn-area flex justify-content-end mt64">
        <div class="btn-cancel flex justify-content-center align-items-center c333 fs28 mr24" @click="onClose">
          取消
        </div>
        <div class="btn-confirm flex justify-content-center align-items-center cff5628 fs28" @click="save">
          保存
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { showToast } from '@/utils/tools'
import { palletConfigAdd, palletConfigEdit } from '@/services/module/instool/pallet'

export default {
  name: 'PushConfigSettingPopup',
  data() {
    return {
      show: false,
      title: '',
      cover_value: '',
      id: undefined
    }
  },
  methods: {
    onOpen(item = undefined) {
      if (item) {
        this.id = item.id
        this.title = item.title
        this.cover_value = item.cover_value
      }
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async save() {
      let l = this.title.length
      if (l < 8 || l > 10) {
        showToast('标题应在8-10个字之间')
        return
      }
      l = this.cover_value.length
      if (l < 2 || l > 4) {
        showToast('图片内容应在2-4个字之间')
        return
      }
      // 保存成功
      const fn = this.id === undefined ? palletConfigAdd : palletConfigEdit
      try {
        const {
          data: { data, code, message }
        } = await fn({
          id: this.id,
          title: this.title,
          cover_value: this.cover_value
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        this.$emit('saveSuccess')
        this.title = ''
        this.id = undefined
        this.cover_value = ''
        this.onClose()
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss">
.pushConfigSettingPopup {
  width: 750rpx;
  height: 636rpx;
  padding: 32rpx;
  box-sizing: border-box;

  .input-box {
    height: 90rpx;
    padding: 10rpx 15rpx;
    background: #f9f9f9;
    border-radius: 16rpx;
  }

  .btn-area {
    .btn-cancel,
    .btn-confirm {
      width: 200rpx;
      height: 82rpx;
      border-radius: 44rpx;
    }

    .btn-cancel {
      border: 1rpx solid #999;
    }

    .btn-confirm {
      border: 1rpx solid #ff5628;
    }
  }
}
</style>
