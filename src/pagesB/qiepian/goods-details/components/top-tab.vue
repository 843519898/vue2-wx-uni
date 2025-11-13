<template>
  <div class="top-box">
    <div class="top" :style="{ background: topStyleBg }">
      <!-- #ifdef MP-WEIXIN -->
      <div :style="{ height: statusBar }"></div>
      <!-- #endif -->
      <div :style="{ height: customBar }" class="flex align-items-center pl24">
        <div class="back-icon" @click="goBackPage">
          <img src="@cdn?f090b6b368c9" style="width: 38rpx; height: 36rpx" />
        </div>
        <span class="font-weight-500 c333 fs34" :style="{ color: topStyleText, marginLeft: '220rpx' }"
          >商品详情</span
        >
      </div>
    </div>
    <div
      :class="['top-tab', 'nowrap']"
      :style="{ opacity: opacity, top: topHeight }"
      class="qiepian-details-tabs-dot"
    >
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
        Vue.prototype.customBar + 'px'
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
          name: '创作素材'
        },
        {
          name: '投放人群'
        },
        {
          name: '评价/详情'
        }
      ]
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  mounted() {
    this.getTabList()
  },
  methods: {
    change({ index }) {
      this.$emit('changeTab', index)
    },
    getTabList() {
      if (this.token) {
        this.list = [
          {
            name: '商品信息'
          },
          {
            name: '创作素材',
            badge: {
              isDot: true
            }
          },
          {
            name: '优秀案例'
          },
          {
            name: '投放人群'
          }
        ]
      } else {
        this.list = [
          {
            name: '商品信息'
          },
          {
            name: '创作素材'
          },
          {
            name: '评价/详情'
          }
        ]
      }
    },
    goBackPage() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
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
