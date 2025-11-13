<template>
  <div class="bg-#FFF1ED">
    <cx-progress-circle
      :position="0.7"
      direction="cw"
      :texture="[gredient, '#fff']"
      :range="[170, 10]"
      :size="170"
      :ring-width="14"
    >
      <div class="w-full h-full flex items-center flex-direction-column">
        <div class="text-#666 text-28 font-500 mt-40">视频带货力</div>
        <div class="flex items-baseline">
          <div class="text-#333 text-60 num-font font-600">7.0</div>
          <div class="text-#333 font-400 text-24">/10</div>
        </div>
      </div>
    </cx-progress-circle>
    <div class="bg-#FF3A3A">
      <cx-progress-circle
        :position="0.59"
        direction="cw"
        :texture="['#fff', '#F5F5F560']"
        :range="[0, 360]"
        :size="94"
        :ring-width="16"
        custom-img-class="rotate-270"
      >
        <div class="w-full h-full flex-center text-48 text-#fff num-font font-700 relative top-4 -left-4">5.9</div>
      </cx-progress-circle>
    </div>
    <div class="bg-white">
      <cx-progress-circle
        :position="0.65"
        direction="cw"
        :texture="['#FF4E42', '#F5F5F5']"
        :range="[0, 360]"
        :size="94"
        :ring-width="16"
        custom-img-class="rotate-270"
      >
        <div class="w-full h-full flex-center num-font font-700 relative top-2 -left-2">65%</div>
      </cx-progress-circle>
    </div>
  </div>
</template>
<script>
import CxProgressCircle from '@/pagesB/valuation/components/cx-progress-circle.vue'

export default {
  components: { CxProgressCircle },
  data() {
    return {
      gredient: `
      <linearGradient id="paint0_linear_795_24456" x1="96.5" y1="25.5" x2="4.5" y2="120.5" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FF4643"/>
        <stop offset="1" stop-color="#FF8F54"/>
      </linearGradient>
     `
    }
  },
  methods: {}
}
</script>
