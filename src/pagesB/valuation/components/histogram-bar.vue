<template>
  <div>
    <div class="c333 font-weight-500 fs28 pt-28 pl-36">GMV</div>
    <div class="flex align-items-end h-280 pl-40">
      <div class="w-30 h-116 br40 bg-[#86E79E] animation-bar1"></div>
      <div class="w-30 h-172 br40 bg-[#FF4E42] animation-bar2 ml-14"></div>
      <div class="w-30 h-172 br40 bg-[#86E79E] animation-bar3 ml-14"></div>
      <div class="w-30 h-200 br40 bg-[#FF4E42] animation-bar4 ml-14"></div>
      <div class="w-30 h-120 br40 bg-[#86E79E] animation-bar5 ml-14"></div>
      <div class="w-30 h-160 br40 bg-[#FF4E42] animation-bar6 ml-14"></div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'HistogramBar'
}
</script>

<style scoped lang="scss">
.animation-bar1 {
  animation: heightInit1 4s;
  animation-iteration-count: 1;
}

.animation-bar2 {
  animation: heightInit2 4s;
  animation-iteration-count: 1;
}

.animation-bar3 {
  animation: heightInit3 4s;
  animation-iteration-count: 1;
}

.animation-bar4 {
  animation: heightInit4 4s;
  animation-iteration-count: 1;
}

.animation-bar5 {
  animation: heightInit5 4s;
  animation-iteration-count: 1;
}

.animation-bar6 {
  animation: heightInit6 4s;
  animation-iteration-count: 1;
}
@keyframes heightInit1 {
  0% {
    height: 0;
  }

  100% {
    height: 116rpx;
  }
}
@keyframes heightInit2 {
  0% {
    height: 0;
  }

  100% {
    height: 172rpx;
  }
}
@keyframes heightInit3 {
  0% {
    height: 0;
  }

  100% {
    height: 172rpx;
  }
}
@keyframes heightInit4 {
  0% {
    height: 0;
  }

  100% {
    height: 200rpx;
  }
}
@keyframes heightInit5 {
  0% {
    height: 0;
  }

  100% {
    height: 120rpx;
  }
}
@keyframes heightInit6 {
  0% {
    height: 0;
  }

  100% {
    height: 160rpx;
  }
}
</style>
