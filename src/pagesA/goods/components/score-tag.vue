<template>
  <div class="score-tag items-center justify-center">
    <img src="@cdn?5395e4b862a8" class="w-24 h-24 ml-4" alt="" />
    <span class="text-24 text-#FF9C41 ml-5">激励</span>
    <span class="text-24 text-#FF9C41 ml-4">{{ score }}</span>
  </div>
</template>

<script>
export default {
  name: 'ScoreTag',
  props: ['score']
}
</script>

<style scoped lang="scss">
.score-tag {
  display: inline-flex;
  height: 40rpx;
  padding: 0 10rpx;
  line-height: 40rpx;
  background: url('~@cdn?f822d90e1a2a') no-repeat;
  background-size: 100% 100%;
}
</style>
