<template>
  <div
    class="px-32 pt-20 pb-40 rounded-24 bg-#fff box-border prize-content"
    :class="{ 'bg-class': activityStatus === 0 }"
  >
    <!-- 蝉选排名大赛标题 -->
    <div class="flex justify-center mb-20">
      <image :src="require('@cdn?1e0667405339')" mode="widthFix" class="w-full h-56" />
    </div>

    <!-- 冠军礼包 -->
    <div
      class="flex items-center mb-16 rounded-16 prize-item-bg pt-10"
      style="background: linear-gradient(90deg, #fff8e3 0%, #ffedb6 100%)"
    >
      <image :src="require('@cdn?45b8f170254c')" mode="widthFix" class="w-156 h-124" />
      <div class="flex-1">
        <div class="flex items-baseline mb-8">
          <span class="text-32 font-bold text-#1D2129 mr-8">冠军</span>
          <span class="text-32 font-bold text-#FF4412"> ¥5000礼包</span>
        </div>
        <div class="text-22 text-#4E5969 font-bold">50万积分 + 蝉妈妈会员(5000元)</div>
      </div>
      <image :src="require('@cdn?262b3029aa93')" mode="widthFix" class="w-164 absolute -right-10 top-16 z-16" />
    </div>

    <!-- 亚军礼包 -->
    <div
      class="flex items-center mb-16 rounded-16 prize-item-bg pt-10"
      style="background: linear-gradient(90deg, #f0faff 0%, #cbeeff 100%)"
    >
      <image :src="require('@cdn?9affe84fda67')" mode="aspectFit" class="w-156 h-124" />
      <div class="flex-1">
        <div class="flex items-baseline mb-8">
          <span class="text-32 font-bold text-#1D2129 mr-8">亚军</span>
          <span class="text-32 font-bold text-#FF4412"> ¥4000礼包</span>
        </div>
        <div class="text-22 text-#4E5969 font-bold">30万积分 + 蝉妈妈会员(3799元)</div>
      </div>
      <image :src="require('@cdn?262b3029aa93')" mode="widthFix" class="w-164 absolute -right-10 top-16 z-16" />
    </div>

    <!-- 季军礼包 -->
    <div
      class="flex items-center mb-16 rounded-16 prize-item-bg pt-10"
      style="background: linear-gradient(90deg, #fff4f0 0%, #ffdbce 100%)"
    >
      <image :src="require('@cdn?c79219ee5680')" mode="aspectFit" class="w-156 h-124" />
      <div class="flex-1">
        <div class="flex items-baseline mb-8">
          <span class="text-32 font-bold text-#1D2129 mr-8">季军</span>
          <span class="text-32 font-bold text-#FF4412"> ¥2500礼包</span>
        </div>
        <div class="text-22 text-#4E5969 font-bold">20万积分 + 蝉妈妈会员(2598元)</div>
      </div>
      <image :src="require('@cdn?262b3029aa93')" mode="widthFix" class="w-164 absolute -right-10 top-16 z-16" />
    </div>

    <!-- TOP 4-10 和 TOP 11-50 -->
    <div class="grid grid-cols-2 gap-16">
      <!-- TOP 4-10 -->
      <div class="px-32 py-24 rounded-16 prize-item-bg">
        <div class="text-24 font-600 text-#1D2129 mb-8 flex items-center" style="word-break: keep-all">
          TOP 4-10
          <span class="text-24 font-600 text-#FF5628 ml-10"> ¥888礼包</span>
        </div>
        <div class="text-22 text-#86909C leading-relaxed font-bold">10万积分 + 蝉妈妈会员(798元)</div>
      </div>

      <!-- TOP 11-50 -->
      <div class="px-32 py-24 rounded-16 prize-item-bg">
        <div class="text-24 font-600 text-#1D2129 mb-8 flex items-center" style="word-break: keep-all">
          TOP 11-50
          <span class="text-24 font-600 text-#FF5628 ml-10"> ¥600礼包</span>
        </div>
        <div class="text-22 text-#86909C leading-relaxed font-bold">蝉妈妈会员(560元) + 蝉快剪会员(69元)</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PrizeDisplay',
  props: {
    activityStatus: {
      type: Number,
      default: 0
    }
  }
}
</script>

<style lang="scss" scoped>
.prize-content {
  background: #fff;
}

.prize-item-bg {
  position: relative;
  overflow: hidden;
  background: #fff9f1;
}

.bg-class {
  background: linear-gradient(0deg, rgb(255 240 233 / 0%) 89.57%, #ffdece 100%), #fff;
  border: 4rpx solid #fff;
}
</style>
