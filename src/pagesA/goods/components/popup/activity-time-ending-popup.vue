<template>
  <div>
    <u-popup
      :show="show"
      mode="center"
      :safe-area-inset-bottom="false"
      :close-on-click-overlay="false"
      round="24rpx"
      @close="onClose"
    >
      <div class="w-682 flex flex-direction-column align-items-center pt32">
        <div class="c333 font-weight-600 text-44">活动到期时间展示</div>
        <div class="c666 fs32 mt32 pl48 pr48" style="line-height: 26px">
          我们将商品活动到期时间展示在商品保障信息中（如下图所示）
        </div>
        <div class="mt-32">
          <img src="@cdn?b2c69696472f" class="w-586 h-286" alt="" />
        </div>
        <div
          class="mt-48 w-566 h-90 rounded-16 text-align-center bg-[#FF5628] cfff font-600 text-28 leading-90"
          @click="onClose"
        >
          我知道了
        </div>
        <div class="w-100 h-40"></div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { gls, sls } from '@/utils/storage.js'
export default {
  data() {
    return {
      show: false
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (gls('activityTimeEndPopShow') !== 'already') {
        this.open()
      }
    })
  },
  methods: {
    open() {
      this.show = true
      sls('activityTimeEndPopShow', 'already')
    },
    onClose() {
      this.show = false
    }
  }
}
</script>
