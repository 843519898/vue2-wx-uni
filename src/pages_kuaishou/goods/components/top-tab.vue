<template>
  <div>
    <div class="top" :style="{ background: topStyleBg }">
      <!-- #ifdef MP-WEIXIN -->
      <div :style="{ height: statusBar }"></div>
      <!-- #endif -->
      <!-- #ifdef H5 -->
      <div v-if="isInApp" :style="{ height: statusBar }"></div>
      <!-- #endif -->
      <div :style="{ height: customBar }" class="flex align-items-center pl24 relative justify-center">
        <!-- #ifdef MP-WEIXIN -->
        <div class="back-icon" @click="goBackPage">
          <img src="@cdn?f090b6b368c9" style="width: 38rpx; height: 36rpx" />
        </div>
        <!-- #endif -->
        <!-- #ifdef H5 -->
        <div v-if="isInApp" class="back-icon" @click="goBackPage">
          <img src="@cdn?f090b6b368c9" style="width: 38rpx; height: 36rpx" />
        </div>
        <!-- #endif -->
        <span class="font-weight-500 c333 fs34" :style="{ color: topStyleText }">快手商品详情</span>
      </div>
    </div>
    <div :class="['top-tab', 'nowrap']" :style="{ opacity: opacity, top: topHeight }">
      <u-tabs
        :duration="0.2"
        :list="list"
        :scrollable="false"
        :current="current"
        :active-style="{ color: '#333333', fontSize: '32rpx', fontWeight: 600 }"
        :inactive-style="{ color: '#666666', fontSize: '28rpx' }"
        line-width="40rpx"
        line-height="10rpx"
        line-color="#FF5628"
        @change="change"
      />
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { mapGetters } from 'vuex'

export default {
  name: 'TopTab',
  data() {
    return {
      current: 0,
      statusBar: Vue.prototype.statusBar + 'px',
      customBar: Vue.prototype.customBar + 'px',
      topHeight: do {
        //#ifdef MP-WEIXIN
        Vue.prototype.customBar + Vue.prototype.statusBar + 'px'
        //#endif
        //#ifdef H5
        Vue.prototype.isInApp
          ? Vue.prototype.customBar + Vue.prototype.statusBar + 'px'
          : Vue.prototype.customBar + 'px'
        //#endif
      },
      topStyleBg: 'rgba(255, 255, 255, 0)',
      topStyleText: 'rgba(52, 52, 52, 0)',
      opacity: 0,
      list: [
        {
          name: '商品信息'
        },
        {
          name: '数据概览'
        },
        {
          name: '店铺信息'
        },
        {
          name: '商品详情'
        }
      ],
      isInApp: Vue.prototype.isInApp
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    change({ index }) {
      this.$emit('changeTab', index)
    },
    goBackPage() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.redirectTo({
          url: '/pages_kuaishou/home/index'
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    },
    onScrollTop(top) {
      let bgColor = 0
      bgColor += top.scrollTop / 100
      this.topStyleBg = `rgba(255, 255, 255, ${bgColor})`
      this.topStyleText = `rgba(52, 52, 52, ${bgColor})`
      this.opacity = bgColor
    }
  }
}
</script>

<style lang="scss" scoped>
.top {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 100;
}

.back-icon {
  position: absolute;
  left: 24rpx;
  display: flex;
  width: 64rpx;
  height: 64rpx;
  background: rgb(255 255 255 / 80%);
  //border: 1rpx solid #E9E9E9;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
}

.top-tab {
  position: fixed;
  right: 0;
  left: 0;
  z-index: 100;
  background: #fff;
}
</style>
