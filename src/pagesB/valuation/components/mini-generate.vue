<template>
  <div>
    <div class="flex-center flex-direction-column pt34">
      <div class="w-128 h-128 bg-f rounded-full flex-center">
        <img :src="douCurrent.avatar_medium" class="w-120 h-120 rounded-full" />
      </div>
      <div class="fs36 font-weight-700 cfff mt24">{{ douCurrent.nickname }}</div>
    </div>
    <div class="mt24">
      <div class="slider">
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <histogram-bar></histogram-bar>
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <img src="@cdn?c8be218f4f1e" class="w-330 h-386 br40" />
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <histogram-bar></histogram-bar>
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml46">
          <img src="@cdn?c8be218f4f1e" class="w-330 h-386 br40" />
        </div>
      </div>
      <div class="slider-left mt-50">
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <img src="@cdn?70caae67034c" class="w-330 h-386 br40" />
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <circular-progress-bar></circular-progress-bar>
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <img src="@cdn?ff334fb8f0e0" class="w-330 h-386 br40" />
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <img src="@cdn?70caae67034c" class="w-330 h-386 br40" />
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <circular-progress-bar></circular-progress-bar>
        </div>
        <div class="w-330 flex-shrink-0 h-386 br40 bg-f ml-46">
          <img src="@cdn?ff334fb8f0e0" class="w-330 h-386 br40" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import CircularProgressBar from './circular-progress-bar.vue'
import HistogramBar from './histogram-bar.vue'

export default {
  components: { HistogramBar, CircularProgressBar },
  props: {
    douCurrent: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {}
  }
}
</script>

<style scoped lang="scss">
.slider {
  display: flex;
  animation: scroll 15s linear infinite;
}

.slider-left {
  display: flex;
  animation: scrollLeft 24s linear infinite;
}
@keyframes scroll {
  0% {
    transform: translateX(-752rpx);
  }

  100% {
    transform: translateX(0);
  }
}
@keyframes scrollLeft {
  0% {
    transform: translateX(-211rpx);
  }

  100% {
    transform: translateX(-1337rpx);
  }
}
</style>
