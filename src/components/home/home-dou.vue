<template>
  <div>
    <div class="evaluate pt32 pb32 pl24 pr24 flex justify-content-space-between align-items-center">
      <div>
        <div class="fs28 font-weight-600 cfff">授权抖音号，推荐更准确</div>
        <div class="fs24 mt8" style="color: #fffab4">还可获得免费领样资格哦</div>
      </div>
      <div class="submit fs24 flex align-items-center justify-content-center font-weight-500" @click="addDou">
        去授权
      </div>
    </div>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
  </div>
</template>

<script>
import AuthDouPopup from '../common/auth-dou-popup'
import { trackEvent } from '../../common/event'

export default {
  name: 'HomeDou',
  components: { AuthDouPopup },
  data() {
    return {
      value: ''
    }
  },
  methods: {
    addDou() {
      trackEvent('为你推荐', '点击', '反馈卡片-授权抖音号')
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.$emit('ok')
    }
  }
}
</script>

<style lang="scss" scoped>
.evaluate {
  background: #ff5628;
  border-radius: 24rpx;
  //background-image: url("~@cdn?d4847254fc63");
  //background-repeat: no-repeat;
  //background-size: 182rpx 148rpx;
  //background-position: 372rpx 0rpx;
}

.submit {
  width: 120rpx;
  height: 60rpx;
  color: #ff5628;
  background: #fff;
  border-radius: 30rpx;
}
</style>
