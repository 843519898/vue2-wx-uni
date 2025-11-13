<template>
  <u-popup
    :show="show"
    mode="bottom"
    round="16rpx"
    z-index="20000"
    :overlay-style="{ zIndex: 19999 }"
    @close="onClose"
  >
    <div class="add-goods-pallet-popup flex flex-direction-column align-items-center relative">
      <div>添加商品到...</div>
      <img
        src="@cdn?d6978333f39f"
        class="absolute"
        style="top: 44rpx; right: 30rpx; width: 32rpx; height: 32rpx"
        @click="onClose"
      />
      <scroll-view style="height: 748rpx" scroll-y :scroll-into-view="scrollIntoView">
        <div
          v-for="item in favList"
          :id="'pallet' + item.id"
          :key="item.id"
          class="pallet-item flex justify-content-space-between align-items-center"
          @click="changeSelectedId(item.id)"
        >
          <div>{{ item.title }}</div>
          <view class="flex justify-content-center align-items-center">
            <view
              v-show="addPalletId !== item.id"
              class="cx-border-4 br50p mr16 ml4"
              style="width: 36rpx; height: 36rpx; box-sizing: border-box"
            >
            </view>
            <image
              v-show="addPalletId === item.id"
              class="mr12"
              :src="require('@cdn?5e717cefdef3')"
              style="width: 44rpx; height: 44rpx"
            />
          </view>
        </div>
      </scroll-view>
      <div class="line"></div>
      <div class="flex-1 w100p flex justify-content-center align-items-center" @click="confirmAdd">
        <div class="confirm-add-btn flex justify-content-center align-items-center cfff fs34">确认添加</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { getPalletFav } from '@/services/module/instool/pallet'
import { showToast } from '@/utils/tools'
import { mapMutations, mapState } from 'vuex'

export default {
  name: 'AddGoodsPalletPopup',
  data() {
    return {
      show: false,
      product_id: '',
      favList: [],
      scrollIntoView: ''
    }
  },
  computed: {
    ...mapState('pallet', ['addPalletId'])
  },
  methods: {
    ...mapMutations('pallet', ['CHANGE_ADD_PALLET_ID']),
    async getFavList() {
      try {
        const {
          data: { data, code, message }
        } = await getPalletFav()
        if (code !== 0) {
          showToast(message)
          return
        }
        this.favList = [
          {
            id: 0,
            title: '默认货盘'
          },
          ...(data ?? [])
        ]
      } catch (e) {
        showToast('网络错误')
      }
    },
    onOpen(product_id) {
      this.getFavList().then(() => {
        this.scrollIntoView = 'pallet' + this.addPalletId
      })
      console.log('onOpen', product_id)
      this.product_id = product_id
      this.show = true
    },
    onClose() {
      this.scrollIntoView = 'pallet0'
      this.show = false
    },
    changeSelectedId(f) {
      this.CHANGE_ADD_PALLET_ID(f)
    },
    confirmAdd() {
      this.$emit('confirmAdd', this.product_id, this.addPalletId)
    }
  }
}
</script>

<style scoped lang="scss">
.add-goods-pallet-popup {
  width: 750rpx;
  height: 1018rpx;
  padding: 44rpx 30rpx;
  box-sizing: border-box;

  .line {
    width: 750rpx;
    height: 1rpx;
    background: #f1f1f1;
    transform: translateX(-30rpx);
  }

  .pallet-item {
    width: 690rpx;
    height: 110rpx;
    border-bottom: 1rpx solid #f1f1f1;
  }

  .confirm-add-btn {
    width: 476rpx;
    height: 84rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }
}
</style>
