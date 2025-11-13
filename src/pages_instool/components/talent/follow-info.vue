<template>
  <view class="pt26 pl24 pr24">
    <view class="box bg-f br16 pt32 pl24 pr24 flex align-items-center pb32">
      <view class="c666 fs28">建联商务</view>
      <view class="c333 fs28 ml40">{{ followInfo.rel_name }}</view>
    </view>
  </view>
</template>

<script>
import { getTalentFollow } from '@/services/module/instool/talent'

export default {
  name: 'FollowInfo',
  props: {
    author_id: {
      type: String,
      default: () => {
        return ''
      }
    }
  },
  data() {
    return {
      followInfo: {}
    }
  },
  methods: {
    async getFollowInfo() {
      try {
        const {
          data: { data }
        } = await getTalentFollow({
          author_id: this.author_id
        })
        this.followInfo = data
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}
</style>
