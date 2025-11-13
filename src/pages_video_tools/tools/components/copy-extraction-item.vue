<template>
  <div class="bg-f pt20 pb30 pl24 pr24 br20" @click="goDetail">
    <div class="fs28 c333 font-weight-500 ellipsis-2" style="min-height: 80rpx; line-height: 50rpx">
      {{ item.content }}
    </div>
    <div class="flex-between fs20 mt10" style="color: #babbbc">
      <div>提取时间 {{ formatUnixTime(item.aweme_time) }}</div>
      <div>来源 {{ formatType(item.aweme_type) }}</div>
    </div>
    <div class="w100p mt20 mb20" style="height: 1rpx; background: #e3e4e5"></div>
    <div class="flex-between">
      <div class="flex align-items-center">
        <u-image v-if="item.cover" :src="item.cover | cdnImgResize(48)" width="48rpx" height="48rpx" radius="5">
          <template slot="error">
            <div style="width: 48rpx; height: 48rpx">
              <img src="@cdn?c9f2b5425f7c" class="br10" style="width: 48rpx; height: 48rpx" />
            </div>
          </template>
        </u-image>
        <img v-else src="@cdn?c9f2b5425f7c" class="br10" style="width: 48rpx; height: 48rpx" />
        <div class="fs24 c666 ml14 ellipsis" style="width: 312rpx">
          {{ item.title }}
        </div>
      </div>
      <div class="fs24 c999">点赞数 {{ getNumberShow(item.digg_count) }}</div>
    </div>
  </div>
</template>

<script>
import { getNumberShow, formatUnixTime } from '@/utils/tools'
export default {
  name: 'CopyExtractionItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {}
  },
  methods: {
    goDetail() {
      let p = new Promise((resolve) => {
        uni.navigateTo({
          url: `/pages_video_tools/tools/copywriting-detail?aweme_id=${this.item.aweme_id}&aweme_type=${this.item.aweme_type}`,
          success: (res) => {
            res.eventChannel.emit('promiseText', resolve)
          }
        })
      })
      p.then((res) => {
        if (res.status === 'done') {
          this.$emit('getData')
        } else if (res.status === 'jump') {
          this.$emit('onJumpExamine', res.content)
        }
      })
    },
    formatType(type) {
      return type == 1 ? '抖音' : type == 2 ? '西瓜' : type == 3 ? '小红书' : '-'
    },
    getNumberShow,
    formatUnixTime
  }
}
</script>

<style scoped lang="scss"></style>
