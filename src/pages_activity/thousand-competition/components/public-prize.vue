<template>
  <div class="px-32 pt-20 pb-30 rounded-24 bg-#fff box-border public-prize-content">
    <!-- 全民出单奖标题 -->
    <div class="flex justify-center mb-20">
      <image :src="require('@cdn?c4bb12399ea7')" mode="widthFix" class="w-full h-56" />
    </div>
    <!-- 蝉妈妈会员卡片 -->
    <image :src="require('@cdn?65c8f28fd26a')" mode="widthFix" class="w-full rounded-16 h-164" />
  </div>
</template>

<script>
export default {
  name: 'PublicPrize'
}
</script>

<style lang="scss" scoped>
.public-prize-content {
  background: #fff;
}
</style>
