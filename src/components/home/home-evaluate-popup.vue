<template>
  <view>
    <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
      <view class="picker-body">
        <view class="picker-title mb50">
          <text class="c333 fs36 font-weight-600 ml32">您对小蝉同学推荐的商品还满意吗？</text>
        </view>
        <div class="flex justify-content-space-between mt32 pl32 pr32" style="margin-bottom: 150rpx">
          <div
            v-for="(item, index) in list"
            :key="index"
            class="flex flex-direction-column align-items-center"
            @click="onClick(index)"
          >
            <img :src="select === index ? item.selectImg : item.img" style="width: 80rpx; height: 80rpx" />
            <span class="c666 fs24 mt16">{{ item.text }}</span>
          </div>
        </div>
        <view class="bottom-button pt18 flex align-items-center pl24 pr24 safe-area-inset-bottom">
          <button v-if="select > 2" class="bottom-button-2 mb18" @click="onSave">知道了</button>
          <button v-else class="bottom-button-2 mb18" @click="onSave">调整选品方向</button>
        </view>
      </view>
      <view class="image-close" @click="onClose"></view>
    </u-popup>
  </view>
</template>

<script>
import { cmmRoutes } from '@/routes'
import { getUserEvaluation } from '../../services/module/person'

export default {
  name: 'HomeEvaluatePopup',
  data() {
    return {
      show: false,
      list: [
        {
          img: require('@cdn?cbc492f74c0f'),
          selectImg: require('@cdn?523a9b42654d'),
          text: '很不满意'
        },
        {
          img: require('@cdn?77effe0d3d29'),
          selectImg: require('@cdn?90ec080dbb37'),
          text: '不满意'
        },
        {
          img: require('@cdn?2282dbc1dadc'),
          selectImg: require('@cdn?e30f0b351124'),
          text: '还可以'
        },
        {
          img: require('@cdn?da4302012798'),
          selectImg: require('@cdn?a94d3a10a066'),
          text: '满意'
        },
        {
          img: require('@cdn?c0c6eb1a9dfe'),
          selectImg: require('@cdn?90acc3c69b64'),
          text: '非常满意'
        }
      ],
      loadingButton: false,
      select: -1
    }
  },
  methods: {
    onOpen(item, index) {
      this.select = index
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onClick(index) {
      this.select = index
    },
    async onSave() {
      try {
        const {
          data: { data, errMsg, errCode }
        } = await getUserEvaluation({
          score: this.select + 1
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '评价成功',
          icon: 'none'
        })
        if (this.select > 2) {
          this.$emit('ok')
          this.onClose()
          return
        }
        this.$emit('ok')
        this.onClose()
        cmmRoutes.nav2_myDirection()
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  z-index: 9999;
  width: 100%;
  padding-top: 32rpx;
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-2 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border: none;
    border-radius: 50rpx;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
