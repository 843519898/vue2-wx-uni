<template>
  <view v-if="showWaterMark">
    <view class="water-mark">
      <view v-for="(v, k) in dataList" :key="k">
        <view class="align-items-center item flex">
          <view v-for="(v, k) in dataList" :key="k" class="item-span">
            <view class="word">{{ info.id }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'WaterMark',
  data() {
    return {
      dataList: new Array(20).fill(1),
      imgStr: ''
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'isWhiteUser']),
    showWaterMark() {
      return this.isWhiteUser && this.info?.is_sensitive_whitelist_watermark
    }
  }
}
</script>

<style scoped lang="scss">
.water-mark {
  position: fixed;
  top: 0;
  z-index: 9999999;
  width: 100%;
  height: 100%;
  padding-top: 50rpx;
  overflow: hidden;
  color: #f7f7f8;
  pointer-events: none;
  background-color: transparent;

  .item {
    position: relative;
    height: 15vh;
    white-space: nowrap;

    .item-span {
      min-width: 40vw;
      font-size: 24rpx;
      color: gray;
      opacity: 0.1;
      transform: rotate(-15deg);

      .word {
        width: auto;
        font-size: 24rpx;
        text-align: left;
      }
    }
  }
}
</style>
