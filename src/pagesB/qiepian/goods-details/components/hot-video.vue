<template>
  <div class="details-card">
    <div v-if="materialInfo.covers.length > 0">
      <div class="details-title flex align-items-center">
        蝉选免费素材
        <div class="flex-1" />
        <div class="flex-center" @click="onClickNoMoneyMaterial">
          <span class="fs24 c333 mr12">更多</span>
          <img src="@cdn?4073d6643bf6" style="width: 12rpx; height: 20rpx" />
        </div>
      </div>
      <div class="flex justify-content-space-between pt30 pb40">
        <div
          v-for="(item, index) in take(4)(materialInfo.covers)"
          :key="index"
          class="flex-shrink-0 w-120 h-160 br8 bg-[#F5F5F5] relative"
        >
          <u--image
            :src="item.cover_url | cdnImgResize(100)"
            width="120rpx"
            height="160rpx"
            radius="8rpx"
          ></u--image>
          <div class="absolute w-28 h-28 bg-[#000000] br4 flex-center" style="bottom: 6rpx; left: 6rpx">
            <img v-if="item.material_type === 1" src="@cdn?ab6b4728da2e" class="w-28 h-28" />
            <img v-else src="@cdn?6942ddf9694d" class="w-10 h-12" />
          </div>
        </div>
        <div class="flex-shrink-0 w-120 h-160 bg-[#F5F5F5] br8 flex-center flex-direction-column fs22 c666">
          <div>{{ materialInfo.video_count }}视频</div>
          <div>{{ materialInfo.photo_count }}图片</div>
        </div>
      </div>
    </div>
    <div v-if="isShowModule && false">
      <template v-if="!!hotVideoList.length">
        <div class="details-title flex align-items-center">
          30天热门视频
          <div class="flex-1" />
        </div>
        <div v-for="(hotVideoObjItem, idx) in hotVideoList" :key="idx" class="mt40">
          <hotVideoItem
            v-if="hotVideoObjItem.aweme_info.create_time"
            :video-obj="hotVideoObjItem"
            @onMasterial="onMasterial"
          />
          <div v-if="idx != hotVideoList.length - 1" class="split-line mt40 mb40"></div>
        </div>
      </template>
      <template v-else>
        <div v-if="isShowHotVideo" class="details-title flex align-items-center">30天热门视频</div>
        <div v-if="isShowHotVideo" class="mt40">
          <hotVideoItem
            v-if="hotVideoObj.aweme_info.create_time"
            key="hotVedio"
            :video-obj="hotVideoObj"
            tag-type="hot"
            @onMasterial="onMasterial"
          />
          <div
            v-if="hotVideoObj.aweme_info.create_time && newVideoObj.aweme_info.create_time"
            class="split-line mt40 mb40"
          ></div>
          <hotVideoItem
            v-if="newVideoObj.aweme_info.create_time"
            key="newVedio"
            :video-obj="newVideoObj"
            tag-type="new"
            @onMasterial="onMasterial"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { formatUnixTime, getNumberShow } from '@/utils/tools.js'
import { secondToHourMinuteSecond } from '@/utils/date.js'
import { copyToClipboard } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '@/common/event'
import hotVideoItem from './hot-video-item'
import { getProductMaterialBrief } from '@/services/module/material'
import { take } from 'ramda'

export default {
  name: 'HotVideo',
  components: { hotVideoItem },
  props: {
    productId: {
      type: String
    },
    dataInfo: {
      type: Object
    },
    fromIndex: {
      type: String
    },
    introInfo: {
      type: Object
    }
  },
  data() {
    return {
      hotVideoList: [],
      hotVideoObj: {
        author_info: {},
        aweme_info: {
          create_time: 0
        },
        product_info: {}
      },
      newVideoObj: {
        author_info: {},
        aweme_info: {
          create_time: 0
        },
        product_info: {}
      },
      liveList: [],
      qiepianDayType: 3, // 1是仅七天，3是近30天
      materialInfo: {
        covers: []
      }
    }
  },
  computed: {
    isShowModule() {
      return (
        !!this.hotVideoList.length ||
        this.liveList.length > 0 ||
        !!this.hotVideoObj?.aweme_info.create_time ||
        !!this.newVideoObj?.aweme_info.create_time
      )
    },
    isShowHotVideo() {
      return !!this.hotVideoObj?.aweme_info?.create_time || !!this.newVideoObj?.aweme_info.create_time
    },
    hasSeventDayHotVideo() {
      return this.hotVideoList.length > 0
    }
  },
  methods: {
    getNumberShow,
    formatUnixTime,
    copyToClipboard,
    take,
    async getMaterialListData() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getProductMaterialBrief({
          product_id: this.productId
        })
        this.materialInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    dayRangChange(val) {
      this.qiepianDayType = val
      this.$emit('qiepianChangeDayRang', val)
    },
    onMasterial(aweme_id, str) {
      trackEvent('SectionCommodityDetails', 'Click', 'ExtractMaterial')
      uni.navigateTo({
        url: `/pagesC/material/detail?aweme_id=${aweme_id}&form=details`
      })
      reportWxEvent('goodsdetail_click_30DaysofPopularVideosMoreEntries')
      trackEvent('GoodsDetail', 'Click', '30DayPopularVideos', '', {
        resource: this.fromIndex,
        product_info: {
          product_id: this.productId
        }
      })
      // copyToClipboard(url, str)
    },
    videoOpera(obj) {
      this.hotVideoList = obj?.list ?? []
      this.hotVideoObj = obj?.hottest
      this.newVideoObj = obj.newest
    },
    liveOpera(data) {
      if (!data.first_hot.room_id) return false
      let firstObjtimes = secondToHourMinuteSecond(data.first_hot.introduce_duration, false)
      let { first_total } = data
      let list = [
        {
          ...data.first_hot,
          liveH: firstObjtimes.h,
          liveM: firstObjtimes.m,
          liveS: firstObjtimes.s,
          total: first_total
        }
      ]
      if (data.snd_hot.room_id) {
        let secondObjimes = secondToHourMinuteSecond(data.snd_hot.introduce_duration, false)
        let { snd_total } = data
        list.push({
          ...data.snd_hot,
          liveH: secondObjimes.h,
          liveM: secondObjimes.m,
          liveS: secondObjimes.s,
          total: snd_total
        })
      }
      this.liveList = list || []
    },
    onClickNoMoneyMaterial() {
      uni.reLaunch({
        url: `/pages/materialLibrary/index?keyword=${this.dataInfo.product_id_ori}`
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

.split-line {
  height: 2rpx;
  background: #f1f1f1;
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

.date-choose-box {
  display: flex;
  padding: 8rpx;
  background: #ecedee;
  border-radius: 8rpx;

  .inside-box {
    padding: 4rpx 16rpx;
    border-radius: 8rpx;

    &.check {
      background: #fff;
      box-shadow: 0 0 0 2rpx rgb(0 0 0 / 10%);
    }
  }
}
</style>
