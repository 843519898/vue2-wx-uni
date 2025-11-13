<template>
  <div class="px-32 pt-20 pb-40 rounded-24 bg-#fff box-border double-reward-content">
    <!-- 晒单赢双倍奖励标题 -->
    <div class="flex justify-center mb-20">
      <!-- #ifdef H5 -->
      <img :src="require('@cdn?32c3de016407')" style="width: 100%; height: auto; object-fit: contain" />
      <!-- #endif -->
      <!-- #ifndef H5 -->
      <image :src="require('@cdn?32c3de016407')" mode="widthFix" class="w-full h-56" />
      <!-- #endif -->
    </div>

    <!-- 晒单福利 -->
    <div
      class="flex items-center p-32 py-24 mb-16 rounded-16 reward-item-bg relative box-border"
      style="min-height: 200rpx"
    >
      <!-- #ifdef H5 -->
      <div style="width: calc(100% - 80px); flex-shrink: 0">
        <!-- #endif -->
        <!-- #ifndef H5 -->
        <div class="w-420!">
          <!-- #endif -->
          <div class="text-28 font-bold text-#1D2129 mb-12">【晒单福利】晒单就送800积分</div>
          <div class="text-24 text-#86909C line-height-40">
            在朋友圈/视频号/抖音任一平台晒1张蝉选收益看板截图，即送800积分！
          </div>
        </div>
        <!-- #ifdef H5 -->
        <img
          :src="require('@cdn?9eefc8d5212a')"
          style="position: absolute; top: 2px; right: -10px; width: 110px; height: 98px; object-fit: contain"
        />
        <!-- #endif -->
        <!-- #ifndef H5 -->
        <image :src="require('@cdn?9eefc8d5212a')" class="w-220! h-196 absolute -right-20! top-0" />
        <!-- #endif -->
      </div>

      <!-- 每日打卡 -->
      <div class="flex items-center p-32 rounded-16 reward-item-bg">
        <div class="flex-1">
          <div class="text-28 font-bold text-#1D2129 mb-12">【每日打卡】打卡就送蝉快剪VIP</div>
          <div class="text-24 text-#86909C line-height-40">
            发「收益看板」打卡视频，每天领蝉快剪1日VIP（内含3000条高清素材）
          </div>
        </div>
        <!-- #ifdef H5 -->
        <img
          :src="require('@cdn?f4b361efef58')"
          style="width: 70px; height: 45px; margin-left: 10px; object-fit: contain"
        />
        <!-- #endif -->
        <!-- #ifndef H5 -->
        <image :src="require('@cdn?f4b361efef58')" mode="widthFix" class="w-140 ml-20 h-90" />
        <!-- #endif -->
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DoubleReward'
}
</script>

<style lang="scss" scoped>
.double-reward-content {
  width: 100%;
  max-width: 100vw;
  background: #fff;
  box-sizing: border-box;
}

.reward-item-bg {
  width: 100%;
  background: #f7f7f7;
  box-sizing: border-box;
  justify-content: space-between;
}

/* H5特殊样式适配 */

/* #ifdef H5 */
.double-reward-content {
  max-width: calc(100vw - 48rpx); /* 减去左右margin */
}

.reward-item-bg {
  overflow: hidden; /* 防止内容溢出 */
}

/* #endif */
</style>
