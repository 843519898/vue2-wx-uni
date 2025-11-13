<template>
  <div>
    <u-popup
      :show="show"
      mode="bottom"
      :safe-area-inset-bottom="false"
      :close-on-click-overlay="false"
      radius="16rpx"
    >
      <div class="relative pl40 pr40">
        <u-icon
          name="close"
          color="#333"
          size="40"
          class="absolute"
          style="top: 0; right: 20rpx"
          @click="onClose"
        ></u-icon>
        <div class="c333 fs44 font-weight-600 mt32" style="margin-left: 220rpx">专属选品官</div>
        <div class="mt48 flex relative">
          <div class="flex flex-direction-column align-items-center">
            <img
              v-if="hasPath(['InsMpAvatar'], homeShareInfo) ? homeShareInfo.InsMpAvatar.length > 0 : false"
              :src="homeShareInfo.InsMpAvatar"
              style="width: 120rpx; height: 120rpx"
              class="br50p"
            />
            <img v-else src="@cdn?7a1dc3caffdd" style="width: 120rpx; height: 120rpx" class="br50p" />
            <div class="c666 fs28 mt8 ellipsis" style="max-width: 170rpx">{{ homeShareInfo.InsMpNickname }}</div>
          </div>
          <img src="@cdn?a378c9707953" style="width: 26rpx; height: 26rpx" class="ml4" />
          <div class="box-1 c333 font-weight-600 fs32 pt40 pl32">
            <div style="width: 450rpx" class="ellipsis">Hello {{ decodeURI(homeShareInfo.author_nickname) }}</div>
            <div>以后我就是你的专属选品官啦</div>
          </div>
        </div>
        <div class="line mt48"></div>
        <div class="c666 fs28 mt40">我将为你提供以下特权服务：</div>
        <div class="mt28">
          <div class="flex align-items-center">
            <img src="@cdn?4db52ed25db8" style="width: 36rpx; height: 36rpx" />
            <div class="c333 fs32 font-weight-600 ml16">谈专属定向高佣，享最优机制</div>
          </div>
          <div class="flex align-items-center mt24">
            <img src="@cdn?4db52ed25db8" style="width: 36rpx; height: 36rpx" />
            <div class="c333 fs32 font-weight-600 ml16">最新爆品推荐，抓住第一波热度</div>
          </div>
          <div class="flex align-items-center mt24">
            <img src="@cdn?4db52ed25db8" style="width: 36rpx; height: 36rpx" />
            <div class="c333 fs32 font-weight-600 ml16">寄样时效跟踪，爆单快人一步</div>
          </div>
          <div class="flex align-items-center mt24">
            <img src="@cdn?4db52ed25db8" style="width: 36rpx; height: 36rpx" />
            <div class="c333 fs32 font-weight-600 ml16">行业趋势分析，学习投流玩法</div>
          </div>
        </div>
        <div class="c333 fs28 mt32">其他蝉选福利…</div>
        <div
          class="mt64 box-2 flex justify-content-center align-items-center cfff font-weight-600 fs32"
          @click="ok"
        >
          立即体验
        </div>
        <div class="mt32 pb74 flex align-items-center" @click="notMe">
          邀请的达人不是我？去纠正<u-icon
            name="arrow-right"
            size="22"
            class="relative"
            style="top: -2rpx"
          ></u-icon>
        </div>
        <img src="@cdn?9ff21826396f" style="right: 0; bottom: 0; width: 244rpx; height: 488rpx" class="absolute" />
      </div>
    </u-popup>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { hasPath } from 'ramda'

export default {
  name: 'InstoolInvitePopup',
  data() {
    return {
      show: false
    }
  },
  computed: {
    ...mapGetters('share', ['homeShareInfo'])
  },
  methods: {
    onClose() {
      uni.showTabBar()
      this.show = false
    },
    onOpen() {
      this.show = true
      uni.hideTabBar()
    },
    notMe() {
      this.onClose()
      this.$emit('notMe')
    },
    ok() {
      this.$emit('ok')
    },
    hasPath
  }
}
</script>

<style scoped lang="scss">
.box-1 {
  width: 520rpx;
  height: 168rpx;
  background: rgb(216 216 216 / 20%);
  border-radius: 0 16rpx 16rpx;
}

.box-2 {
  width: 380rpx;
  height: 86rpx;
  background: #ff5628;
  border-radius: 44rpx;
}

.line {
  width: 200%;
  height: 2rpx;
  background: #ebebeb;
  border-radius: 1rpx;
}
</style>
