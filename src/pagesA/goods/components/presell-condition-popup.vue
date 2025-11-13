<template>
  <div>
    <u-popup
      :show="show"
      mode="center"
      round="32rpx"
      :safe-area-inset-bottom="false"
      :close-on-click-overlay="false"
      @close="onClose"
    >
      <div class="pt32 pb48 pl48 pr48 box-border" style="width: 682rpx">
        <div class="font-600 fs44 c333 text-center">预售商品添加要求</div>
        <div class="mt32 mb10 fs32 c666">该商品属于预售商品，需满足：</div>
        <div v-for="(item, index) in textList" :key="index" class="flex items-center mt24">
          <img src="@cdn?f1333125dfdb" class="w-36 h-36" />
          <div class="fs32 c333 ml16 flex-1">{{ item }}</div>
        </div>
        <div class="w-full h-90 mt48 flex-center bg-#f15831 cfff br16 font-600 fs28" @click="knowPresell">
          我知道了
        </div>
        <div class="w-full flex-center mt32">
          <u-checkbox
            v-model="isNeverTip"
            label="不再提醒"
            label-color="#333"
            active-color="#ff5628"
            shape="circle"
            @change="changeCheck"
          >
          </u-checkbox>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { sls } from '@/utils/storage'

export default {
  name: 'PresellConditionPopup',
  data() {
    return {
      show: false,
      textList: [
        '电商等级≥L3',
        '口碑分≥4.2',
        '近30天无不适合开通推广权限的违规行为或情况',
        '创作者保证金金额≥20000元'
      ],
      isNeverTip: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    changeCheck() {
      this.isNeverTip = !this.isNeverTip
    },
    knowPresell() {
      this.isNeverTip && sls('isOpenedPresellPopup', true)
      this.onClose()
      this.$emit('knowPresell')
    }
  }
}
</script>

<style lang="scss" scoped></style>
