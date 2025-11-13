<template>
  <u-popup
    v-model="show"
    mode="bottom"
    :safe-area-inset-bottom="true"
    border-radius="16"
    width="100%"
    @close="onClose"
  >
    <div class="pt32 pl32 pr32">
      <div class="flex align-items-center justify-content-space-between">
        <div class="flex align-items-center">
          <div class="c333 fs40 font-weight-600 mr16">查看类目</div>
        </div>
        <img src="@cdn?3b0e50b4d556" style="width: 48rpx; height: 48rpx" @click="onClose" />
      </div>
      <div v-if="item.preference_key" class="c333 fs32 font-weight-500 mt32">
        {{ item.preference_key }}指定类目
      </div>
      <div class="mb72 mt32">
        <template v-if="category_name_format.length > 0">
          <div v-for="(cItem, index) in category_name_format" :key="index">{{ cItem }}</div>
        </template>
        <template v-else>
          <div>全部类目</div>
        </template>
      </div>
      <div class="btn-area flex justify-content-end mr8 mb16">
        <div class="return-btn cff5628 fs30 font-weight-600" @click="edit">编辑类目</div>
        <div class="confirm-btn cfff fs30 font-weight-600" @click="onClose">确定</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { cmmRoutes } from '@/routes'
import { filter } from 'ramda'
import { it } from 'partial-application.macro'

export default {
  name: 'SeeCustomTypePopup',
  data() {
    return {
      show: false,
      item: {}
    }
  },
  computed: {
    category_name_format() {
      const x = this.item.category_name?.split('|') ?? []
      return x |> filter(it !== '')
    }
  },
  methods: {
    onOpen(item) {
      console.log('item', item)
      this.item = item
      this.show = true
    },
    onClose() {
      this.show = false
    },
    edit() {
      cmmRoutes.nav2_addDirections(this.item.preference_key, this.item)
      this.onClose()
    }
  }
}
</script>

<style scoped lang="scss">
.type-item {
  height: 80rpx;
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
