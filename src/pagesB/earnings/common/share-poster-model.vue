<template>
  <div>
    <u-popup :show="showPopup" mode="bottom" :round="10" :safe-area-inset-bottom="false" @close="closePopup">
      <div class="flex flex-col">
        <div class="flex justify-content-space-between align-items-center p-32">
          <div class="w-1 h-1"></div>
          <div class="text-36 leading-48 text-#303133 font-bold">分享海报</div>
          <div class="p-8" @click="closePopup">
            <img src="@cdn?2eea92649c0b" class="w-24 h-24" alt="" />
          </div>
        </div>
        <div class="px-80 relative">
          <div
            id="imageContainer"
            class="w-full min-h-500 overflow-hidden rounded-40"
            :style="{ height: containerHeight + 'px' }"
          >
            <img
              :src="imageUrl"
              alt=""
              mode="widthFix"
              style="transform: translateY(-2%)"
              class="w-full object-cover object-top rounded-40"
            />
          </div>
        </div>
        <div class="bg-#EFEFEF mt-20 relative" style="border-radius: 20rpx 20rpx 0 0">
          <ShareOptions :image-url="imageUrl" :jump-path="jumpPath" :query="query" />
          <div class="pb-safe"></div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import ShareOptions from '../../components/common/share-options.vue'
import { trackEvent } from '@/common/event'
export default {
  components: {
    ShareOptions
  },
  data() {
    return {
      showPopup: false,
      imageUrl: '',
      jumpPath: '',
      query: '',
      containerHeight: 500
    }
  },
  mounted() {},
  methods: {
    closePopup() {
      this.showPopup = false
    },
    openPopup({ imageUrl, jumpPath, query }) {
      trackEvent('BurstBulletinPopUp', 'Click', 'burstbulletinpopup_view')
      this.imageUrl = imageUrl
      this.jumpPath = jumpPath
      this.query = query
      this.showPopup = true
      this.$nextTick(() => {
        this.setImageWidth()
      })
    },
    setImageWidth() {
      const query = uni.createSelectorQuery().in(this)
      query
        .select('#imageContainer')
        .boundingClientRect((data) => {
          if (data) {
            const width = data.width
            this.containerHeight = (width / 375) * 812 * 0.76
          }
        })
        .exec()
    }
  }
}
</script>
