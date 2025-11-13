<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" :round="16" width="100%" @close="onClose">
    <div class="pt32 pl32 pr32">
      <div class="flex align-items-center justify-content-space-between">
        <div class="flex align-items-center">
          <div class="c333 fs40 font-weight-600 mr16">确认类目</div>
        </div>
        <img src="@cdn?3b0e50b4d556" style="width: 48rpx; height: 48rpx" @click="onClose" />
      </div>
      <div class="c333 fs32 font-weight-500 mt32">{{ preference_key }}指定类目</div>
      <div class="flex flex-flow-row-wrap mb72">
        <div v-for="(item, index) in subList" :key="index" class="type-item mr16 mt32">{{ item.cat_name }}</div>
      </div>
      <div class="btn-area flex justify-content-end mr8 mb16">
        <div class="return-btn cff5628 fs30 font-weight-600" @click="onClose">返回编辑</div>
        <div class="confirm-btn cfff fs30 font-weight-600" @click="confirm">确定</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'ConfirmCustomTypePopup',
  props: {
    preference_key: String
  },
  data() {
    return {
      show: false,
      subList: []
    }
  },
  methods: {
    onOpen(list) {
      this.list = list
      let subList = []
      list.map((item) => {
        if (item.sub_categories.length === 0) {
          subList = [...subList, item]
        } else {
          subList = [...subList, ...item.sub_categories]
        }
      })
      this.subList = subList
      console.log('subList', this.subList)
      this.show = true
    },
    onClose() {
      this.show = false
    },
    confirm() {
      this.$emit('confirm', this.list, this.preference_key)
    }
  }
}
</script>

<style scoped lang="scss">
.type-item {
  height: 40rpx;
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  font-weight: 600;
  color: #666;
  text-align: center;
  background: #f5f5f5;
  border-radius: 72rpx;
}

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
