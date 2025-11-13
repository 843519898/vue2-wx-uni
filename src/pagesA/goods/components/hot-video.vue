<template>
  <div>
    <template v-if="materialInfoCoversLength > 0 || isShowModule">
      <div class="bg-#fff p-24 mb-20 box-border mx-20 rounded-24">
        <div class="flex justify-between w-full items-center w-full box-border c-#000 text-32 font-600">
          <div>创作工具</div>
          <div class="flex items-center" @click="goToolPage">
            <div class="c-#333 text-24">更多</div>
            <img class="w-24 h-24" src="@cdn?303e9ddec270" alt="" />
          </div>
        </div>
        <div class="flex items-center justify-between w-full box-border mt-20">
          <div class="w-324 h-216" @click="goTextGenerate">
            <img src="@cdn?297047cad338" class="w-324 h-216" />
          </div>
          <div class="w-324 h-216" @click="goGolden">
            <img src="@cdn?1b74ec55d0f8" class="w-324 h-216" />
          </div>
        </div>
      </div>
    </template>
    <div v-if="materialInfoCoversLength > 0 || isShowModule" class="details-card">
      <div v-if="materialInfoCoversLength > 0" @click="onClickNoMoneyMaterial">
        <div class="details-title flex align-items-center">
          视频图文素材
          <div class="flex-1" />
          <div class="flex-center">
            <span class="fs24 c333 mr12">更多</span>
            <img src="@cdn?4073d6643bf6" style="width: 12rpx; height: 20rpx" />
          </div>
        </div>
        <img src="@cdn?d5e561cb62cd" class="mt-15 w-full -mb-15 m-auto" style="height: 120rpx" />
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
      <div v-if="isShowModule">
        <div v-if="!!hotTabList.length" class="pb-24 flex justify-between">
          <div class="flex items-center">
            <div
              v-for="(item, index) in hotTabList"
              :key="index"
              :class="[hotActive === index ? 'c-primary text-32 font-500 active-hot relative' : 'c-#333 text-28']"
              class="mr-32"
              @click="changeHot(index)"
            >
              {{ item.title }}
            </div>
          </div>
          <div v-if="!isFromClipVideoGoods()" class="flex-center" @click="onClickMoreMaterial">
            <span class="fs24 font-600 c333 mr12">更多</span>
            <img src="@cdn?4073d6643bf6" style="width: 12rpx; height: 20rpx" />
          </div>
        </div>
        <img
          src="@cdn?d5e561cb62cd"
          class="mt-16 w-full -mb-4 m-auto"
          style="height: 120rpx"
          @click="goKjWechat"
        />
        <template v-if="hotTabTitle === '30天热门视频'">
          <template v-if="!!hotVideoList.length">
            <!--            <div class="details-title flex align-items-center">-->
            <!--              30天热门视频-->
            <!--              <div class="flex-1" />-->
            <!--              <div v-if="!isFromClipVideoGoods()" class="flex-center" @click="onClickMoreMaterial">-->
            <!--                <span class="fs24 c333 mr12">更多</span>-->
            <!--                <img src="@cdn?4073d6643bf6" style="width: 12rpx; height: 20rpx" />-->
            <!--              </div>-->
            <!--            </div>-->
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
            <!--            <div v-if="isShowHotVideo" class="details-title flex align-items-center">-->
            <!--              30天热门视频-->
            <!--              <div class="flex-1" />-->
            <!--              <div v-if="!isFromClipVideoGoods()" class="flex-center" @click="onClickMoreMaterial">-->
            <!--                <span class="fs24 c333 mr12">更多</span>-->
            <!--                <img src="@cdn?4073d6643bf6" style="width: 12rpx; height: 20rpx" />-->
            <!--              </div>-->
            <!--            </div>-->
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
              <!--
            <div class="video-item flex" v-if="hotVideoObj.aweme_info.create_time" @click="onMasterial(hotVideoObj.aweme_info.aweme_id, '已复制链接，请打开浏览器查看视频')">
              <cmm-image :src="hotVideoObj.aweme_info.aweme_cover" width="150rpx" height="200rpx" class="flex-shrink-0 overflow-hidden" border-radius="8" />
              <div style="margin-left: 18rpx;" class="flex-1">
                <div class="flex">
                  <div class="must-icon-box hot flex-shrink-0">最热</div>
                  <div class="ml8 fs26 font-weight-400 c333 ellipsis-1" style="line-height: 38rpx">{{ hotVideoObj.aweme_info.aweme_title }}</div>
                </div>
                <div class="flex align-items-center justify-content-space-between mt15">
                  <div class="flex align-items-center">
                    <img :src="hotVideoObj.author_info.avatar" style="width: 40rpx;height: 40rpx;border: 2px solid #f2f2f2;" class="br50p" alt="">
                    <div class="fs24 font-weight-400 c999 ml10 ellipsis-1" style="width: 182rpx;">{{ hotVideoObj.author_info.nickname }}</div>
                  </div>
                  <div class="fs24 font-weight-400 c999">{{ formatUnixTime(hotVideoObj.aweme_info.create_time, 'YYYY/MM/DD') }} 发布</div>
                </div>
                <div class="flex justify-content-space-between align-items-center mt30">
                  <div class="flex">
                    <div style="width: 130rpx;">
                    <div class="fs22 font-weight-400 c999" >总销量</div>
                      <div class="c333 fs28 num-font mt5">{{ getNumberShow(hotVideoObj.product_info.volume) }}</div>
                    </div>
                    <div style="width: 130rpx;">
                      <div class="fs22 font-weight-400 c999" >总点赞</div>
                      <div class="c333 fs28 num-font mt5">{{ getNumberShow(hotVideoObj.aweme_info.digg_count) }}</div>
                    </div>
                  </div>
                  <div class="hot-video-copy">提取素材</div>
                </div>
              </div>
            </div>
            <div class="split-line mt40 mb40" v-if="hotVideoObj.aweme_info.create_time && newVideoObj.aweme_info.create_time"></div>
              <hotVideoItem :videoObj ='newVideoObj' @onMasterial='onMasterial' tagType='new' key='newVedio'/>

             <div class="video-item flex" v-if="newVideoObj.aweme_info.create_time" @click="onMasterial(newVideoObj.aweme_info.aweme_id, '已复制链接，请打开浏览器查看视频')">
              <cmm-image :src="newVideoObj.aweme_info.aweme_cover" width="150rpx" height="200rpx" class="flex-shrink-0 overflow-hidden" border-radius="8" />
              <div style="margin-left: 18rpx;" class="flex-1">
                <div class="flex">
                  <div class="must-icon-box new flex-shrink-0">最新</div>
                  <div class="ml8 fs26 font-weight-400 c333 ellipsis-1" style="line-height: 38rpx">{{ newVideoObj.aweme_info.aweme_title }}</div>
                </div>
                <div class="flex align-items-center justify-content-space-between mt15">
                  <div class="flex align-items-center">
                    <img :src="newVideoObj.author_info.avatar" style="width: 40rpx;height: 40rpx;border: 2px solid #f2f2f2;" class="br50p" alt="">
                    <div class="fs24 font-weight-400 c999 ml10">{{ newVideoObj.author_info.nickname }}</div>
                  </div>
                  <div class="fs24 font-weight-400 c999">{{ formatUnixTime(newVideoObj.aweme_info.create_time, 'YYYY/MM/DD') }} 发布</div>
                </div>
                <div class="flex justify-content-space-between align-items-center mt30">
                  <div class="flex">
                    <div style="width: 130rpx;">
                    <div class="fs22 font-weight-400 c999" >总销量</div>
                      <div class="c333 fs28 num-font mt5">{{ getNumberShow(newVideoObj.product_info.volume) }}</div>
                    </div>
                    <div style="width: 130rpx;">
                      <div class="fs22 font-weight-400 c999" >总点赞</div>
                      <div class="c333 fs28 num-font mt5">{{ getNumberShow(newVideoObj.aweme_info.digg_count) }}</div>
                    </div>
                  </div>
                  <div class="hot-video-copy">提取素材</div>
                </div>
              </div>
            </div> -->
            </div>
          </template>
        </template>

        <template v-else-if="hotTabTitle === '30天热门直播'">
          <!--          <div-->
          <!--            v-if="liveList.length > 0"-->
          <!--            class="details-title"-->
          <!--            :class="isShowHotVideo || hasSeventDayHotVideo ? 'mt36' : ''"-->
          <!--          >-->
          <!--            30天热门直播-->
          <!--          </div>-->
          <div v-if="liveList.length > 0" class="mt40">
            <template v-for="(item, index) in liveList">
              <div :key="index">
                <div class="video-item flex">
                  <cmm-image
                    :src="item.live_cover"
                    width="150rpx"
                    height="200rpx"
                    class="flex-shrink-0 overflow-hidden"
                    border-radius="8"
                  />
                  <div style="margin-left: 18rpx" class="flex-1">
                    <div class="flex">
                      <div class="ml8 fs26 font-weight-400 c333 ellipsis-1">{{ item.room_title }}</div>
                    </div>
                    <div class="flex align-items-center justify-content-space-between mt15">
                      <div class="flex align-items-center" @click.stop="onOpenTalent(item)">
                        <img
                          :src="item.avatar"
                          style="width: 40rpx; height: 40rpx; border: 2px solid #f2f2f2"
                          class="br50p"
                          alt=""
                        />
                        <div class="fs24 font-400 c999 ml-10 flex items-center" style="width: 182rpx">
                          <div class="in-block ellipsis-1 mr-6">{{ item.nickname }}</div>
                          <u-icon name="arrow-right"></u-icon>
                        </div>
                      </div>
                      <div class="fs24 font-weight-400 c999 flex-shrink-0">
                        {{ formatUnixTime(item.begin_time, 'YYYY/MM/DD') }} 开播
                      </div>
                    </div>
                    <div class="flex mt30">
                      <div style="width: 150rpx">
                        <div class="fs22 font-weight-400 c999">总讲解场次</div>
                        <div class="c333 fs28 num-font mt5">{{ getNumberShow(item.total) }}</div>
                      </div>
                      <div style="width: 170rpx">
                        <div class="fs22 font-weight-400 c999">讲解时长</div>
                        <div class="flex align-items-end mt5">
                          <!-- <div class="c333 fs28 num-font" v-if="item.liveH">{{ item.liveH }}</div>
                        <div class="fs20 c333" v-if="item.liveH">时</div> -->
                          <div v-if="item.liveM" class="c333 fs28 num-font">{{ item.liveM }}</div>
                          <div v-if="item.liveM" class="fs20 c333 mb12 ml2 mr2">分</div>
                          <div class="c333 fs28 num-font">{{ item.liveS }}</div>
                          <div class="fs20 c333 mb12 ml2">秒</div>
                          <!-- <div class="c333 fs28 num-font" v-if="item.liveM == 0 && item.liveS == 0">-</div> -->
                        </div>
                      </div>
                      <div>
                        <div class="fs22 font-weight-400 c999">总销量</div>
                        <div class="c333 fs28 num-font mt5">
                          {{ isWhiteUser ? getNumberShow(item.volume) : item.volume_value }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="index != liveList.length - 1" class="split-line mt40 mb40"></div>
              </div>
            </template>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { copyToClipboard, formatUnixTime, getNumberShow } from '@/utils/tools.js'
import { secondToHourMinuteSecond } from '@/utils/date.js'
import { reportWxEvent, trackEvent } from '@/common/event'
import hotVideoItem from './hot-video-item'
import { cmmRoutes } from '@/routes'
import { getProductMaterialBrief } from '../../../services/module/material'
import { take } from 'ramda'
import { lastNDay } from '@/utils/date'
import { mapGetters } from 'vuex'

export default {
  name: 'HotVideo',
  components: { hotVideoItem },
  inject: ['isFromClipVideoGoods'],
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
      },
      hotActive: 0
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser']),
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
    },
    materialInfoCoversLength() {
      return this.materialInfo?.covers?.length ?? 0
    },
    hotTabList() {
      const menuList = []
      if (!!this.hotVideoList.length || this.isShowHotVideo) {
        menuList.push({ title: '30天热门视频' })
      }
      if (this.liveList.length > 0) {
        menuList.push({ title: '30天热门直播' })
      }
      return menuList
    },
    hotTabTitle() {
      const tabItem = this.hotTabList[this.hotActive]
      if (tabItem) {
        return tabItem.title
      }
      return ''
    }
  },
  methods: {
    getNumberShow,
    formatUnixTime,
    copyToClipboard,
    take,
    changeHot(index) {
      if (this.hotActive === index) {
        return
      }
      this.hotActive = index
    },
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
    onClickMoreMaterial() {
      reportWxEvent('goodsdetail_click_30 Days of Popular Videos  More Entries')
      trackEvent('GoodsDetail', 'Click', '30DaysPopularVideosMoreEntries')
      cmmRoutes.nav2_query(2, this.dataInfo.title)
    },
    onMasterial(aweme_id, str) {
      if (this.isFromClipVideoGoods()) {
        trackEvent('SectionCommodityDetails', 'Click', 'ExtractMaterial')
      }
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

      // if (list.length == 0) return false
      // // 计算最热视频
      // const sortList = list.sort((a, b) => a?.aweme_info?.digg_count > b?.aweme_info?.digg_count)
      // if (sortList.length > 0) {
      //   this.hotVideoObj = sortList[0]
      // }
      // // 计算最新视频
      // const sortNewtList = list.sort((a, b) => a?.aweme_info?.create_time > b?.aweme_info?.create_time)
      // if (sortNewtList.length > 0) {
      //   if (sortNewtList[0].aweme_info.aweme_url !== this.newVideoObj.aweme_info.aweme_url) {
      //     this.newVideoObj = sortNewtList[0]
      //   } else {
      //     if (sortNewtList.length >= 2) {
      //       this.newVideoObj = sortNewtList[1]
      //     }
      //   }
      // }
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
    goToolPage() {
      uni.navigateTo({
        url: `/pages_video_tools/tools/index`
      })
    },
    onClickNoMoneyMaterial() {
      uni.navigateTo({
        url: `/pagesC/query/index?searchType=1&keyword=${encodeURIComponent(this.dataInfo.product_id_ori)}`
      })
    },
    goTextGenerate() {
      trackEvent('GoodsDetail', 'Click', 'CopywritingBanner', this.dataInfo.product_id_ori)
      reportWxEvent('goodsdetail_click_copywritingbanner')
      const text = this.dataInfo.title + '\n' + this.introInfo.sell_point
      uni.navigateToMiniProgram({
        appId: 'wx0de94807fae25a30',
        path: `package-tools/text-generate/index?text=${encodeURIComponent(text)}`,
        envVersion: 'trial'
      })
    },
    goGolden() {
      uni.navigateToMiniProgram({
        appId: 'wx0de94807fae25a30',
        path: `package-tools/golden/index?keyword=${encodeURIComponent(this.dataInfo?.detail_url)}`,
        envVersion: 'trial'
      })
    },
    onOpenTalent(item) {
      uni.navigateTo({
        url: `/pagesC/talent/briefReport?source_position=${1}&author_id=${
          item.author_id
        }&currentTabs=0&start_date=${lastNDay(7)[0]}&end_date=${lastNDay(7)[1]}`
      })
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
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

.active-hot {
  &::after {
    position: absolute;
    bottom: -20rpx;
    left: 50%;
    width: 40rpx;
    height: 8rpx;
    background: #ff5628;
    border-radius: 10rpx;
    content: '';
    transform: translateX(-50%);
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
