<template>
  <view class="expend flex align-items-start justify-content-space-between">
    <view ref="content" class="expend-text fs24 c4E5969" :class="[isFuncExpend()]">{{ text }}</view>
    <view
      v-if="showBut"
      class="flex align-items-center justify-content-center"
      style="max-width: 100rpx; min-width: 100rpx"
      @click="onClickButton"
    >
      <text class="fs24 c333">{{ isExpend ? '收起' : '更多' }}</text>
      <u-icon
        class="down-expend"
        :class="isExpend ? 'up-expend' : 'down-expend'"
        name="arrow-down"
        color="#333333"
        size="12"
      ></u-icon>
    </view>
  </view>
</template>

<script>
import { getRect } from '@/utils/tools'

export default {
  props: {
    text: {
      type: String,
      default: () => {
        return ''
      }
    },
    index: {
      type: Number,
      default: () => {
        return 0
      }
    }
  },
  data() {
    return {
      isExpend: false,
      showBut: false
    }
  },
  mounted() {
    // setTimeout(() => {
    //   this.getRect('#contentBox').then(box => {
    //     this.getRect(`#content${this.index}`).then(res => {
    //       console.log(box, 'box')
    //       console.log(res, 'res')
    //       if (box.width - res.width <= 16) {
    //         this.showBut = true
    //       }
    //     })
    //   })
    // }, 2000)
    this.$nextTick(() => {
      if (this.text.length >= 50) {
        this.showBut = true
      }
    })
  },
  methods: {
    getRect,
    onClickButton() {
      this.isExpend = !this.isExpend
    },
    isFuncExpend() {
      if (this.isExpend) {
        return 'ellipsis-aa'
      } else if (this.showBut) {
        return 'ellipsis-bb ellipsis-1'
      } else {
        return 'ellipsis-bb'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.expend {
  padding: 16rpx;
  background: #f7f8fa;
  border-radius: 8rpx;

  .expend-text {
    overflow: hidden;
    transition: all ease 0.5s;
  }
}

.ellipsis-aa {
  max-height: 1000rpx;
}

.ellipsis-bb {
  max-height: 66rpx;
}

.up-expend {
  transform: rotate(180deg);
}

.down-expend {
  transition: all ease 0.2s;
}
</style>
