<template>
  <div class="word-cloud-container" :style="{ height: height + 'rpx' }">
    <div
      v-for="(item, index) in processedWords"
      :key="index"
      class="word-item"
      :style="{
        fontSize: item.fontSize + 'rpx',
        color: item.color,
        left: item.left + 'rpx',
        top: item.top + 'rpx',
        fontWeight: item.fontWeight,
        opacity: item.opacity
      }"
    >
      {{ item.word }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'WordCloud',
  props: {
    words: {
      type: Array,
      default: () => []
    },
    width: {
      type: Number,
      default: 654 // 默认容器宽度，与父容器保持一致
    },
    height: {
      type: Number,
      default: 300 // 默认容器高度
    },
    padding: {
      type: Number,
      default: 10 // 增加垂直间距，减少重叠
    },
    horizontalPadding: {
      type: Number,
      default: 20 // 增大水平间距，避免文本重叠
    }
  },
  data() {
    return {
      processedWords: [],
      positions: [], // 用于存储已放置词的位置信息
      maxAttempts: 400, // 增加最大尝试次数，提高布局成功率
      centerX: 0,
      centerY: 0,
      maxRadius: 0,
      maxHorizontalRadius: 0, // 水平方向的最大半径，用于创建椭圆形状布局
      angleStep: 0, // 角度步进值
      currentAngle: 0, // 当前角度
      scaleFactor: 1 // 基于高度的缩放因子
    }
  },
  watch: {
    words: {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          this.generateWordCloud()
        }
      },
      immediate: true
    }
  },
  methods: {
    generateWordCloud() {
      this.positions = []
      this.processedWords = []

      // 计算基于高度的缩放因子，300为默认高度
      this.scaleFactor = this.height / 300
      // 计算椭圆形布局的中心点和最大半径 - 向上偏移中心点
      this.centerX = this.width * 0.5 // 将中心点设置在正中央
      this.centerY = this.height * 0.45 // 向上偏移中心点，减少顶部空白
      // 设置最大半径，水平方向使用更大的值，增强左右扩散效果
      this.maxRadius = this.height / 2.0 // 稍微增大垂直半径，充分利用空间
      this.maxHorizontalRadius = this.width / 1.4 // 水平半径显著增大，向左右扩散更多

      // 对词按权重排序，权重大的先放置
      const sortedWords = [...this.words].sort((a, b) => b.weight - a.weight)

      // 计算角度步进值，确保词云均匀分布在椭圆周上
      this.angleStep = (Math.PI * 2) / sortedWords.length
      // 均匀分布起始角度，形成椭圆形布局
      this.currentAngle = 0

      // 先放置权重最大的词在中心
      if (sortedWords.length > 0) {
        const centerWord = sortedWords[0]
        this.placeCenterWord(centerWord)

        // 其余词按照椭圆形布局放置
        for (let i = 1; i < sortedWords.length; i++) {
          this.placeWord(sortedWords[i], i)
        }
      }
    },

    placeCenterWord(word) {
      // 中心词使用更大字体，进一步增大字体
      const fontSize = 42 * this.scaleFactor

      // 中心词使用主色调
      const color = '#FF5628'
      const opacity = 1
      const fontWeight = 'bold'

      // 计算词的宽度和高度 - 更精确的宽度计算
      const wordWidth = word.word.length * fontSize * 0.75
      const wordHeight = fontSize * 1.2

      // 放置在中心位置
      const left = this.centerX - wordWidth / 2
      const top = this.centerY - wordHeight / 2

      // 记录这个位置
      this.positions.push({
        left,
        top,
        width: wordWidth,
        height: wordHeight
      })

      // 添加到处理后的词列表
      this.processedWords.push({
        word: word.word,
        fontSize,
        color,
        opacity,
        fontWeight,
        left,
        top
      })
    },

    placeWord(word, index) {
      // 根据容器高度缩放字体大小，适当调整字号范围
      const minFontSize = 20 * this.scaleFactor // 稍微减小最小字号
      const maxFontSize = 34 * this.scaleFactor // 稍微减小最大字号
      // 使用非线性映射，让中等权重的词也能获得更大字号
      const weightFactor = Math.pow(word.weight / 10, 0.8) // 使用幂函数使中等权重词获得更大字号
      const fontSize = minFontSize + weightFactor * (maxFontSize - minFontSize)

      // 根据权重设置颜色
      let color
      let opacity

      if (word.weight > 7) {
        color = '#FF5628' // 权重大的词使用红色
        opacity = 1
      } else {
        color = '#FFA07A' // 权重小的词使用橙色
        // 增加透明度差异，使外围词更透明
        opacity = 0.4 + (word.weight / 10) * 0.4 // 权重越小透明度越高，范围在0.4-0.8之间
      }

      // 根据权重设置字体粗细
      const fontWeight = word.weight > 7 ? 'bold' : 'normal'

      // 尝试找到一个不重叠的位置
      let attempts = 0
      let position = null

      // 根据权重决定词的放置位置
      // 权重大的词更靠近中心，权重小的词更靠近边缘
      const normalizedWeight = word.weight / 10 // 归一化权重到0-1范围
      const minRadius = this.maxRadius * 0.3 // 适当增大最小半径，避免过于密集
      const maxRadiusForWord = this.maxRadius * (1.1 - normalizedWeight * 0.1) // 垂直方向的最大半径

      // 水平方向使用更大的最小半径和最大半径，增强左右扩散
      const minHorizontalRadius = this.maxHorizontalRadius * 0.3
      const maxHorizontalRadiusForWord = this.maxHorizontalRadius * (1.2 - normalizedWeight * 0.1) // 增大水平扩散范围

      // 计算初始角度 - 均匀分布在椭圆周上
      let baseAngle = this.currentAngle
      this.currentAngle = (this.currentAngle + this.angleStep) % (Math.PI * 2)

      while (attempts < this.maxAttempts && !position) {
        // 计算词的宽度和高度 - 更精确的宽度计算
        const wordWidth = word.word.length * fontSize * 0.75
        const wordHeight = fontSize * 1.2

        // 在基础角度的基础上适度浮动，保持椭圆形布局
        const angleVariation = (Math.random() - 0.5) * this.angleStep * 0.2
        const angle = baseAngle + angleVariation

        // 根据尝试次数逐渐增大半径，确保能找到位置
        const radiusProgress = Math.min(attempts / (this.maxAttempts * 0.8), 1)
        const currentRadius = minRadius + radiusProgress * (maxRadiusForWord - minRadius)
        const currentHorizontalRadius =
          minHorizontalRadius + radiusProgress * (maxHorizontalRadiusForWord - minHorizontalRadius)

        // 使用椭圆形公式计算位置，增强水平扩散
        const x = this.centerX + currentHorizontalRadius * Math.cos(angle)
        const y = this.centerY + currentRadius * Math.sin(angle)

        // 确保词不会超出容器边界，留出适当边距
        const margin = 15
        const left = Math.max(margin, Math.min(x - wordWidth / 2, this.width - wordWidth - margin))
        const top = Math.max(margin, Math.min(y - wordHeight / 2, this.height - wordHeight - margin))

        // 检查是否与已放置的词重叠
        const newPosition = {
          left,
          top,
          width: wordWidth,
          height: wordHeight
        }

        if (!this.checkOverlap(newPosition)) {
          position = newPosition
          this.positions.push(position)

          this.processedWords.push({
            word: word.word,
            fontSize,
            color,
            opacity,
            fontWeight,
            left,
            top
          })
        }

        attempts++
      }

      // 如果找不到合适位置，使用更智能的回退策略
      if (!position) {
        const fallbackAngle = baseAngle
        const fallbackRadius = maxRadiusForWord * 0.9
        const fallbackHorizontalRadius = maxHorizontalRadiusForWord * 0.9

        const x = this.centerX + fallbackHorizontalRadius * Math.cos(fallbackAngle)
        const y = this.centerY + fallbackRadius * Math.sin(fallbackAngle)

        const wordWidth = word.word.length * fontSize * 0.75
        const wordHeight = fontSize * 1.2

        const margin = 15
        const left = Math.max(margin, Math.min(x - wordWidth / 2, this.width - wordWidth - margin))
        const top = Math.max(margin, Math.min(y - wordHeight / 2, this.height - wordHeight - margin))

        // 降低透明度，表示这是回退放置的词
        const fallbackOpacity = opacity * 0.8

        this.processedWords.push({
          word: word.word,
          fontSize: fontSize * 0.9, // 稍微缩小字体
          color,
          opacity: fallbackOpacity,
          fontWeight,
          left,
          top
        })
      }
    },

    checkOverlap(newPosition) {
      for (const pos of this.positions) {
        // 增强重叠检测，确保有足够间距
        const horizontalOverlap =
          newPosition.left < pos.left + pos.width + this.horizontalPadding &&
          newPosition.left + newPosition.width + this.horizontalPadding > pos.left
        const verticalOverlap =
          newPosition.top < pos.top + pos.height + this.padding &&
          newPosition.top + newPosition.height + this.padding > pos.top

        if (horizontalOverlap && verticalOverlap) {
          return true
        }
      }
      return false
    }
  }
}
</script>

<style scoped>
.word-cloud-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: transparent;
}

.word-item {
  position: absolute;
  white-space: nowrap;
  transition: all 0.3s ease;
  user-select: none;
}

.word-item:hover {
  z-index: 10;
  transform: scale(1.1);
}
</style>
