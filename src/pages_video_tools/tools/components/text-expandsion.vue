<template>
  <view class="text-expansion">
    <view class="text-expansion__text" :class="isExpand ? 'text-expansion__text--expand' : ''" @click="onClick">
      <view v-if="isShowTitleBtn" class="text-expansion__button"></view>
      <span class="title-text-box fs-28 leading-[46px]"> {{ text }}</span>
    </view>
  </view>
</template>

<script>
export default {
  name: 'TextExpandsion',
  props: {
    text: {
      type: String,
      value: ''
    },
    isGenerating: {
      type: Boolean,
      value: false
    }
  },
  data: function () {
    return {
      isExpand: false,
      isShowTitleBtn: false
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.getRectDom('.title-text-box', this).then((res) => {
        this.isShowTitleBtn = res.height >= 45
      })
    })
  },
  methods: {
    onClick() {
      this.isExpand = !this.isExpand
    },
    getRectDom(selector) {
      return new Promise((resolve) => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(selector)
          .boundingClientRect((res) => {
            resolve(res)
          })
          .exec()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.text-expansion {
  display: flex;
  width: 100%;
  padding: 40rpx 24rpx;
  box-sizing: border-box;

  &__text {
    position: relative;
    width: 100%;
    max-height: 3em;
    overflow: hidden;
    font-size: 28rpx;
    font-weight: 500;
    color: #333;
    text-align: justify;

    &::before {
      float: right;
      height: 100%;
      margin-bottom: -40rpx;
      content: '';
    }
  }

  &__button {
    position: relative;
    float: right;
    clear: both;
    font-size: 24rpx;
    font-weight: bold;
    line-height: 42rpx;

    &::before {
      margin-right: 16rpx;
      content: '...';
    }

    &::after {
      display: inline-block;
      width: 32rpx;
      height: 32rpx;
      background: url('~@cdn?3c9a6c61a593') no-repeat;
      background-size: 100% 100%;
      content: '';
      transform: translateY(2rpx);
    }
  }
}

.text-expansion__text--expand {
  max-height: none;

  &::after {
    visibility: hidden;
  }

  .text-expansion__button::before {
    // visibility: hidden;
    display: none;
  }

  .text-expansion__button::after {
    transform: translateY(4rpx) rotate(180deg);
  }
}
</style>
