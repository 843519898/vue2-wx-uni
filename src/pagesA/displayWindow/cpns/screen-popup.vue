<template>
  <u-popup
    :show="show"
    mode="top"
    :safe-area-inset-bottom="true"
    :round="8"
    z-index="3"
    :overlay="false"
    @close="close"
  >
    <div class="relative w100p relative overflow-hidden" :style="{ top: customBar, height: '940rpx' }">
      <view>
        <view class="mt10 pl32">
          <view class="fs24 c333">
            <view
              v-for="(item, index) in sortList"
              :key="index"
              :class="['rank-item flex align-items-center', sortBy === index ? 'item-check' : '']"
              @click="sort(index)"
              >{{ item.name }}</view
            >
          </view>
          <view class="flex align-items-center mt32">
            <view v-show="!is_replaceable" class="br50p radio" @click="changeIsReplaceable(true)"></view>
            <image
              v-show="is_replaceable"
              :src="require('@cdn?fbd239d42c86')"
              style="width: 36rpx; height: 36rpx"
              @click="changeIsReplaceable(false)"
            />
            <text class="c333 fs28 ml16">仅展示可换链接的商品</text>
          </view>
        </view>
      </view>
    </div>
  </u-popup>
</template>

<script>
import Vue from 'vue'

export default {
  name: 'ScreenPopup',
  props: {
    sortBy: {
      type: Number,
      default: 0
    },
    sortList: {
      type: Array,
      required: true
    },
    is_replaceable: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      customBar: Vue.prototype.customBar + Vue.prototype.statusBar - 1 + 50 + 'px',
      show: false,
      item: {},
      active: false
    }
  },
  methods: {
    open(item) {
      this.item = item
      this.show = true
      this.$emit('open')
    },
    close() {
      this.show = false
      this.$emit('close')
    },
    sort(index) {
      this.$emit('sort', index)
    },
    changeIsReplaceable(f) {
      console.log('changeIsReplaceable', f)
      this.$emit('changeIsReplaceable', f)
      this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.rank-item {
  height: 100rpx;
  line-height: 60rpx;
  border-bottom: 1px solid #ebebeb;
  border-radius: 4rpx;
}

.item-check {
  color: #ff7752;
}

.radio {
  width: 36rpx;
  height: 36rpx;
  background: #fff;
  border: 1px solid #d1d1d1;
}
</style>
