<template>
  <div class="flex justify-content-around-between" style="width: 150rpx">
    <div class="item item1"></div>
    <div class="item item2"></div>
    <div class="item item3"></div>
  </div>
</template>

<script>
export default {
  name: 'CircularLoading'
}
</script>

<style lang="scss" scoped>
.item {
  width: 26rpx;
  height: 26rpx;
  background: #d8d8d8;
  border-radius: 50%;
  opacity: 0.8;
}

.item1 {
  opacity: 0.8;
  animation: move1 800ms;
  animation-iteration-count: infinite;
}

.item2 {
  opacity: 0.5;
  animation: move2 800ms;
  animation-iteration-count: infinite;
}

.item3 {
  opacity: 0.2;
  animation: move3 800ms;
  animation-iteration-count: infinite;
}

@keyframes move1 {
  0% {
    opacity: 0.8;
  }

  33% {
    opacity: 0.5;
  }

  66% {
    opacity: 0.2;
  }

  100% {
    opacity: 0.8;
  }
}
@keyframes move2 {
  0% {
    opacity: 0.2;
  }

  33% {
    opacity: 0.8;
  }

  66% {
    opacity: 0.5;
  }

  100% {
    opacity: 0.2;
  }
}
@keyframes move3 {
  0% {
    opacity: 0.5;
  }

  33% {
    opacity: 0.2;
  }

  66% {
    opacity: 0.8;
  }

  100% {
    opacity: 0.5;
  }
}
</style>
