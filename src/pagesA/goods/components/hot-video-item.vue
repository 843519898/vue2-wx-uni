<template>
  <div
    class="video-item flex"
    @click="onMasterial(videoObj.aweme_info.aweme_id, '已复制链接，请打开浏览器查看视频')"
  >
    <cmm-image
      :src="videoObj.aweme_info.aweme_cover"
      width="150rpx"
      height="200rpx"
      class="flex-shrink-0 overflow-hidden"
      border-radius="8"
    />
    <div style="margin-left: 18rpx" class="flex-1">
      <div class="flex">
        <div class="must-icon-box flex-shrink-0" :class="[tagType]">
          {{ tagEnum[tagType] }}
        </div>
        <div class="ml8 fs26 font-weight-400 c333 ellipsis-1" style="line-height: 38rpx">
          {{ videoObj.aweme_info.aweme_title }}
        </div>
      </div>
      <div class="flex align-items-center justify-content-space-between mt15">
        <div class="flex align-items-center" @click.stop="onOpenTalent">
          <img
            :src="videoObj.author_info.avatar"
            style="width: 40rpx; height: 40rpx; border: 2px solid #f2f2f2"
            class="br50p"
            alt=""
          />
          <div class="fs24 font-400 c999 ml-10 flex items-center" style="width: 182rpx">
            <div class="in-block ellipsis-1 mr-6">{{ videoObj.author_info.nickname }}</div>
            <u-icon name="arrow-right"></u-icon>
          </div>
        </div>
        <div class="fs24 font-weight-400 c999">
          {{ formatUnixTime(videoObj.aweme_info.create_time, 'YYYY/MM/DD') }}
          发布
        </div>
      </div>
      <div class="flex justify-content-space-between align-items-center mt30">
        <div class="flex">
          <div style="width: 100%">
            <div class="fs22 font-weight-400 c999">总销量</div>
            <div class="c333 fs28 num-font mt5">
              {{ isWhiteUser ? getNumberShow(videoObj.product_info.volume) : videoObj.product_info.volume_value }}
            </div>
          </div>
          <div style="width: 130rpx">
            <div class="fs22 font-weight-400 c999">总点赞</div>
            <div class="c333 fs28 num-font mt5">
              {{ getNumberShow(videoObj.aweme_info.digg_count) }}
            </div>
          </div>
        </div>
        <div class="hot-video-copy">提取素材</div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatUnixTime, getNumberShow } from '@/utils/tools.js'
import { lastNDay } from '@/utils/date'
import { mapGetters } from 'vuex'

export default {
  name: 'HotVideoItem',
  props: {
    tagType: {
      type: String,
      default: 'hot'
    },
    videoObj: {
      type: Object,
      default: () => ({
        author_info: {},
        aweme_info: {
          create_time: 0
        },
        product_info: {}
      })
    }
  },
  data() {
    return {
      tagEnum: {
        new: '最新',
        hot: '最热'
      }
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  methods: {
    formatUnixTime,
    getNumberShow,
    onMasterial(aweme_id) {
      this.$emit('onMasterial', aweme_id)
    },
    onOpenTalent() {
      console.log(this.videoObj, 'videoObj')
      uni.navigateTo({
        url: `/pagesC/talent/briefReport?source_position=${1}&author_id=${
          this.videoObj?.author_info?.author_id
        }&currentTabs=0&start_date=${lastNDay(7)[0]}&end_date=${lastNDay(7)[1]}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.must-icon-box {
  width: 68rpx;
  height: 34rpx;
  font-family: PingFangSC-Regular, 'PingFang SC';
  font-size: 20rpx;
  font-weight: 400;
  line-height: 34rpx;
  text-align: center;
  border-radius: 8rpx;

  &.hot {
    color: #ff5550;
    background: #ffecea;
  }

  &.new {
    color: #08a07f;
    background: #c6f3eb;
  }
}

.hot-video-copy {
  height: 56rpx;
  padding: 0 20rpx;
  font-size: 24rpx;
  font-weight: 500;
  line-height: 56rpx;
  color: #fff;
  text-align: center;
  background: #ff5628;
  border-radius: 28rpx;
}
</style>
