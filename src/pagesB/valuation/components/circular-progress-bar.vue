<template>
  <div>
    <div class="c333 font-weight-500 fs28 pt-28 pl-36">账号权重分析</div>
    <div class="flex-center mt-62">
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
  name: 'CircularProgressBar',
  components: { CxProgressCircle }
}
</script>

<style scoped lang="scss"></style>
