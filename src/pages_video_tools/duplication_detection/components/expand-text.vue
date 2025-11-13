<template>
  <view class="text-expansion">
    <view class="text-expansion__text" :class="isExpand ? 'text-expansion__text--expand' : ''">
      <view class="text-expansion__button" @click="onClick">{{ isExpand ? collapseText : expandText }}</view>
      <rich-text :nodes="richTextContent" />
    </view>
  </view>
</template>
<script>
export default {
  props: {
    text: {
      type: String,
      default() {
        return ''
      }
    },
    sensitiveList: {
      type: Array,
      default() {
        return []
      }
    },
    expandText: {
      type: String,
      default() {
        return '展开'
      }
    },
    collapseText: {
      type: String,
      default() {
        return '收起'
      }
    }
  },
  data() {
    return {
      isExpand: false
    }
  },
  computed: {
    richTextContent() {
      if (this.text) {
        let result = this.text
        let replaced = false
        const keywords = this.sensitiveList ?? []
        const frontSpan = `<span class="text-#F53F3F font-500">`
        const backSpan = `</span>`
        // 按照字符串长度排序，长的在前面
        keywords.sort((a, b) => b.length - a.length)
        // 遍历关键词数组
        for (let keyword of keywords) {
          let regex = new RegExp(`(?<!${frontSpan})${keyword}(?!${backSpan})`, 'g')

          // 如果关键词在字符串中，那么替换它
          if (regex.test(result)) {
            replaced = true
            result = result.replace(regex, `${frontSpan}${keyword}${backSpan}`)
          }
        }
        if (replaced) {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.isExpand = true
        }
        return result
      } else {
        return ''
      }
    }
  },
  methods: {
    onClick() {
      this.isExpand = !this.isExpand
      this.$emit('reCalculateTopHeight')
    }
  }
}
</script>

<style scoped lang="scss">
.text-expansion {
  display: flex;

  &__text {
    position: relative;
    max-height: 1.5em;
    overflow: hidden;
    font-size: 28rpx;
    line-height: 1.5;
    color: #999;
    text-align: justify;

    &::before {
      float: right;
      height: 100%;
      margin-bottom: -40rpx;
      content: '';
    }

    &::after {
      position: absolute;
      width: 100vw;
      height: 100vh;
      margin-left: -120rpx;
      content: '';
      box-shadow: inset calc(120rpx - 100vw) calc(1.45em - 100vh) 0 0 #fff;
    }
  }

  &__button {
    position: relative;
    float: right;
    clear: both;
    font-size: 28rpx;
    font-weight: 500;
    line-height: 36rpx;
    color: #333;

    &::before {
      margin-right: 8rpx;
      color: #999;
      content: '...';
    }

    &::after {
      display: inline-block;
      width: 20rpx;
      height: 20rpx;
      margin-left: 4rpx;
      background-image: url('~@cdn?1be7f0176f6b');
      background-repeat: no-repeat;
      background-size: 20rpx 20rpx;
      content: '';
      transition: transform 0.3s;
    }
  }
}

.text-expansion__text--expand {
  max-height: none;

  &::after {
    visibility: hidden;
  }

  .text-expansion__button::before {
    visibility: hidden;
  }

  .text-expansion__button::after {
    transform: rotate(180deg);
  }
}
</style>
