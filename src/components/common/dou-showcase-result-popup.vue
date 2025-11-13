<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
    <div class="pt140 pl32 pr32 pb120">
      <div class="flex flex-direction-column align-items-center">
        <img v-if="showSuccess" src="@cdn?5a8e1073219e" style="width: 200rpx; height: 200rpx" />
        <img v-else src="@cdn?ab2d1cc04c74" style="width: 200rpx; height: 200rpx" />
        <span class="mt32 font-weight-600 fs44 c333">{{ showSuccess ? '添加成功' : '添加失败' }}</span>
      </div>
      <div v-if="showSuccess && list.length !== 0" style="background: #f9f9f9" class="br16 p32 mt32">
        <div class="fs32 c333 font-weight-500">部分达人添加失败</div>
        <div class="flex flex-flow-row-wrap mt12">
          <div v-for="(item, index) in list" :key="index" class="c999 fs28 mr40 mt24">{{ item.author_name }}</div>
        </div>
      </div>
      <div v-if="list.length > 0" class="flex justify-content-center">
        <div
          style="width: 200rpx; height: 64rpx; border: 1px solid #d1d1d1"
          class="flex align-items-center justify-content-center br36 c333 fs24 font-weight-600 mt32"
          @click="onClickError"
        >
          查看失败原因
        </div>
      </div>
      <div style="height: 100rpx"></div>
      <view class="bottom-button pt18 flex align-items-center justify-content-center pl24 pr24">
        <button class="bottom-button-1 mb18 cfff" style="width: 370rpx" @click="onClose">
          <span class="relative" style="top: -2rpx">关闭</span>
        </button>
      </view>
    </div>
    <showcase-result-popup ref="showcaseResultPopup" />
  </u-popup>
</template>

<script>
import { clone } from 'ramda'
import showcaseResultPopup from './showcase-result-popup'
import dayjs from 'dayjs'
import { gls, rls } from '@/utils/storage'

export default {
  name: 'DouShowcaseResultPopup',
  components: { showcaseResultPopup },
  data() {
    return {
      show: false,
      showSuccess: false,
      list: [],
      dataList: []
    }
  },
  methods: {
    onClose() {
      this.showSuccess = false
      this.list = []
      this.show = false
    },
    open(data, dataList = []) {
      this.dataList = dataList
      for (let key in data.add_fail) {
        if (data.add_fail[key] == null) {
          this.showSuccess = true
        } else {
          this.list.push(data.add_fail[key][0])
        }
      }
      this.show = true
    },
    onClickError() {
      const arr = clone(this.list)
      this.onClose()
      this.$nextTick(() => {
        uni.navigateTo({
          url: '/pagesA/addShowcase/error',
          success: (msg) => {
            // 通过eventChannel向被打开页面传送数据
            msg.eventChannel.emit('acceptDataFromOpenerPage', {
              list: arr,
              dataList: this.dataList
            })
          }
        })
      })
    },
    addShowcaseOK(l, ids) {
      const date = dayjs().format('YYYY-MM-DD')
      if (l?.length > 0 && gls('smartShowcase') != date) {
        this.$refs?.showcaseResultPopup?.onOpen(l, ids)
        rls('smartShowcase')
      }
    },
    updataLength() {
      const s = gls('smartGoods')
      if (s) {
        this.$refs.showcaseResultPopup.length = s
      } else if (s == 0) {
        this.$refs.showcaseResultPopup.length = 0
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;

  .bottom-button-1 {
    width: 476rpx;
    height: 84rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }
}
</style>
