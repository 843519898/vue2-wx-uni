<template>
  <view class="container">
    <u-navbar
      v-if="!isInMiniProgram"
      placeholder
      title="AI文案助手"
      title-color="#333333"
      title-size="36"
      :background="{ background: '#ffffff' }"
      :border-bottom="true"
      @click-left="goBack"
    >
      <template #left>
        <view class="custom-back" @click="goBack">
          <img src="@cdn?15d6b26c473a" class="w-48 h-48" />
        </view>
      </template>
    </u-navbar>

    <view class="card">
      <view class="form-group">
        <view class="section-title">
          <view class="title-bar"></view>
          <u-text text="商品信息" size="18" bold></u-text>
        </view>

        <u-textarea
          v-model="productInfo"
          placeholder="请输入商品名称和卖点，例如：'保湿面霜，补水保湿，修复肌肤屏障'"
          :height="200"
          count
          maxlength="140"
          :custom-style="{
            padding: '20rpx',
            borderRadius: '16rpx',
            marginTop: '20rpx'
          }"
        ></u-textarea>

        <view class="tips">
          <view class="warning-icon"></view>
          <text class="tips-text">输入商品名称、卖点或其他相关信息，AI将为您生成小红书风格文案</text>
        </view>

        <view class="examples">
          <view class="example-title">
            <text class="example-title-text">示例：</text>
          </view>

          <view class="example-item" @click="fillExample('防晒霜，SPF50+，防水防汗，清爽不油腻')">
            <view class="arrow-right"></view>
            <text class="example-text">防晒霜，SPF50+，防水防汗，清爽不油腻</text>
          </view>

          <view class="example-item" @click="fillExample('小白鞋清洗剂，快速去污，不伤鞋面')">
            <view class="arrow-right"></view>
            <text class="example-text">小白鞋清洗剂，快速去污，不伤鞋面</text>
          </view>
        </view>
      </view>

      <u-button
        text="生成文案"
        type="primary"
        color="#ff2442"
        shape="circle"
        :custom-style="{
          marginTop: '40rpx',
          marginBottom: '20rpx',
          boxShadow: '0 10rpx 20rpx rgba(255, 36, 66, 0.2)'
        }"
        :loading="loading"
        @click="generateContent"
      ></u-button>

      <u-loadmore
        v-if="loading"
        status="loading"
        loading-text="AI正在创作中，请稍候..."
        margin-top="30"
      ></u-loadmore>

      <view v-if="showResult" ref="resultArea" class="result">
        <view class="section-title">
          <view class="title-bar"></view>
          <u-text text="生成结果" size="18" bold></u-text>
        </view>

        <view class="content-box">
          <text class="content-text">{{ content }}</text>
        </view>

        <u-button
          text="复制文案"
          type="success"
          shape="circle"
          :custom-style="{
            marginTop: '30rpx',
            boxShadow: '0 10rpx 20rpx rgba(39, 174, 96, 0.2)'
          }"
          @click="copyContent"
        ></u-button>
      </view>

      <u-toast ref="uToast"></u-toast>
    </view>
  </view>
</template>

<script>
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import Vue from 'vue'
import { generateContent } from '@/services/module/xhs'
import { copy2Clipboard } from '@/utils/js-bridge'
export default {
  name: 'TextGenerate',
  data() {
    return {
      productInfo: '',
      content: '',
      loading: false,
      showResult: false,
      isInApp: Vue.prototype.isInApp,
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },

  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  onLoad(option) {
    let pages = getCurrentPages() // 获取当前页面栈
    let currentPage = pages[pages.length - 1] // 获取当前页面
    this.fromPage = currentPage.route
    this.productInfo = decodeURIComponent(option?.productInfo || '')
  },
  methods: {
    parsedProductInfo() {
      const info = this.productInfo.trim()
      let productName = ''
      let sellingPoints = ''

      // 如果包含逗号，尝试将第一部分作为商品名称，其余作为卖点
      if (info.includes('，') || info.includes(',')) {
        const parts = info.split(/[,，]/)
        productName = parts[0].trim()
        sellingPoints = parts.slice(1).join('，').trim()
      } else {
        // 如果没有逗号，将整个输入作为商品名称
        productName = info
      }

      return {
        productName: productName || '未指定商品',
        sellingPoints: sellingPoints || '未提供卖点'
      }
    },
    goBack() {
      uni.navigateBack()
    },

    // 封装消息方法
    showMessage(type, text, duration = 2000) {
      this.$refs.uToast.show({
        type:
          type === 'success' ? 'success' : type === 'error' ? 'error' : type === 'warn' ? 'warning' : 'primary',
        message: text,
        duration
      })
    },

    fillExample(text) {
      this.productInfo = text
      this.showMessage('success', '已填入示例', 1000)
    },

    async generateContent() {
      if (!this.token) {
        cmmRoutes.nav2_login_register(this.fromPage)
        return
      }
      if (!this.productInfo.trim()) {
        this.showMessage('warn', '请输入商品信息')
        return
      }

      this.loading = true
      this.showResult = false

      try {
        const {
          data: { data, errCode, errMsg }
        } = await generateContent(this.parsedProductInfo())

        if (errCode !== 0) {
          this.showMessage('error', `生成失败：${errMsg}`)
          return
        }

        this.content = data.content
        this.showResult = true

        // 优化滚动到结果区域的代码
        setTimeout(() => {
          const query = uni.createSelectorQuery().in(this)
          query
            .select('.result')
            .boundingClientRect((data) => {
              if (data) {
                uni.pageScrollTo({
                  scrollTop: data.top - 44,
                  duration: 300
                })
              }
            })
            .exec()
        }, 300)
      } catch (error) {
        this.showMessage('error', `请求失败：${error}`)
      } finally {
        this.loading = false
      }
    },

    copyContent() {
      // #ifdef H5
      copy2Clipboard(this.content, this.isInApp)
      // #endif
      // #ifndef H5
      uni.openEmbeddedMiniProgram({
        appId: 'wxbf43b4637ccc5574',
        path: 'pages/copy/index?link=' + encodeURIComponent(this.content),
        envVersion: require('@/../get-version-env')(),
        complete: () => {
          uni.hideLoading()
        },
        success: (res) => {
          // 打开小程序成功的回调函数
          console.log('打开小程序成功', res)
        },
        fail: (res) => {
          // 打开小程序失败的回调函数
          console.error('打开小程序失败', res)
        }
      })
      // #endif
    }
  }
}
</script>

<style lang="scss" scoped>
/* stylelint-disable selector-type-no-unknown */
page {
  background-color: #f7f8fa;
}

.container {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.page-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  padding: 20rpx 30rpx;
  background-color: #fff;
  align-items: center;
  justify-content: space-between;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.card {
  padding: 40rpx 30rpx;
  margin: 30rpx;
  background-color: #fff;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 16rpx rgb(0 0 0 / 5%);
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.title-bar {
  width: 8rpx;
  height: 32rpx;
  margin-right: 16rpx;
  background-color: #ff2442;
  border-radius: 4rpx;
}

.tips {
  display: flex;
  padding: 16rpx 20rpx;
  margin: 20rpx 0 30rpx;
  background-color: #fff9f9;
  border-left: 6rpx solid #ffd6dd;
  border-radius: 16rpx;
  align-items: flex-start;
}

.warning-icon {
  position: relative;
  height: 28rpx;
  min-width: 28rpx;
  margin-top: 6rpx;
  background: #ff9800;
  border-radius: 50%;
}

.warning-icon::after {
  position: absolute;
  top: 50%;
  left: 50%;
  font-size: 20rpx;
  font-weight: bold;
  color: #fff;
  content: '!';
  transform: translate(-50%, -50%);
}

.tips-text {
  margin-left: 12rpx;
  font-size: 26rpx;
  line-height: 1.5;
  color: #666;
}

.examples {
  margin-top: 30rpx;
}

.example-title {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.example-title-text {
  margin-left: 10rpx;
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.example-item {
  display: flex;
  align-items: center;
  padding: 16rpx 20rpx;
  margin-bottom: 16rpx;
  background-color: #fff9f9;
  border-radius: 16rpx;
  transition: all 0.3s;
}

.example-item:active {
  background-color: #ffe8ec;
}

.example-text {
  margin-left: 10rpx;
  font-size: 26rpx;
  line-height: 1.5;
  color: #ff2442;
}

.arrow-right {
  display: inline-block;
  width: 16rpx;
  height: 16rpx;
  margin-right: 16rpx;
  border-top: 3rpx solid #ff2442;
  border-right: 3rpx solid #ff2442;
  transform: rotate(225deg);
}

.result {
  padding-top: 30rpx;
  margin-top: 50rpx;
  border-top: 2rpx dashed #eee;
}

.content-box {
  padding: 30rpx;
  margin-top: 30rpx;
  margin-bottom: 30rpx;
  background-color: #f8f9fb;
  border: 2rpx solid #eaedf2;
  border-radius: 16rpx;
}

.content-text {
  font-size: 28rpx;
  line-height: 1.8;
  color: #333;
  word-break: break-all;
  white-space: pre-wrap;
}
</style>
