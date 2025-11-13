<template>
  <div :id="`text-more-box-${index}`" class="w100p flex">
    <div class="flex justify-content-space-between align-items-start pt30 pb30" @click="onClickItem">
      <span
        :id="`text-more-box-text${index}`"
        :class="[show ? '' : 'ellipsis-1', 'fs28', 'c333', 'flex-1']"
        style="line-height: 52rpx"
      >
        <rich-text :nodes="funcText" class="flex-1"></rich-text>
      </span>
      <div
        v-if="showArrow"
        style="transition: all 300ms"
        :class="[show ? 'rotate-img' : '', 'mt18', 'flex-shrink-0', 'mr26', 'ml12']"
      >
        <u-icon name="arrow-down" size="20rpx"></u-icon>
      </div>
    </div>
    <div class="flex-1" />
  </div>
</template>

<script>
export default {
  name: 'TextMore',
  props: {
    text: {
      type: String,
      default: () => ''
    },
    index: {
      type: Number,
      default: () => 0
    }
  },
  data() {
    return {
      show: false,
      showArrow: false,
      width: 0
    }
  },
  computed: {
    funcText() {
      if (this.show) {
        return this.text.replace(new RegExp('ellipsis-1'), 'showText')
      } else {
        return this.text.replace(new RegExp('showText'), 'ellipsis-1')
      }
    }
  },
  mounted() {
    this.initArrow()
  },
  methods: {
    onClickItem() {
      this.show = !this.show
    },
    initArrow() {
      this.$nextTick(async () => {
        try {
          const containerWidth = await this.getContainerWidth()
          const textWidth = await this.getTextWidth()
          this.showArrow = textWidth >= containerWidth
        } catch (e) {
          this.showArrow = true
          console.log(e)
        }
      })
    },
    async getContainerWidth() {
      return new Promise((resolve, reject) => {
        const selector = `#text-more-box-${this.index}`
        const query = uni.createSelectorQuery().in(this)
        query.select(selector).boundingClientRect()
        query.exec((res) => {
          if (res && res[0]) {
            resolve(res[0].width)
          } else {
            reject()
          }
        })
      })
    },
    async getTextWidth() {
      return new Promise((resolve, reject) => {
        const selector = `#text-more-box-text${this.index}`
        const query = uni.createSelectorQuery().in(this)
        query.select(selector).boundingClientRect()
        query.exec((res) => {
          if (res && res[0]) {
            resolve(res[0].width)
          } else {
            reject()
          }
        })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.rotate-img {
  transform: rotate(180deg);
}
</style>
