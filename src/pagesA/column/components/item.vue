<template>
  <view :id="domId" :class="['homeGoodsListRef' + index, 'demo-warter', 'relative']">
    <div class="h-339" @click="onClickDetail(item)">
      <u--image
        width="100%"
        height="339rpx"
        :src="item.cover | cdnImgResize(300)"
        radius="16rpx 16rpx 0 0"
      ></u--image>
    </div>
    <div
      v-if="item.stock_num === 0"
      class="absolute top-0 left-0 w-full h-339 rounded-t-16 bg-[rgba(0,0,0,0.2)]"
      @click="onClickDetail(item)"
    >
      <image :src="require('@cdn?d43213267893')" class="w-188 h-166 absolute bottom-0 right-0" />
    </div>
    <view class="pt16 pl16 pb16 pr16">
      <view
        class="ellipsis-1 text-24 leading-40 font-500"
        :class="item.stock_num === 0 ? 'caaa' : 'c333'"
        @click="onClickDetail(item)"
      >
        <span>{{ item.title }}</span>
      </view>
      <div class="flex" @click="onClickDetail(item)">
        <rich-text :nodes="nodesImgList"></rich-text>
      </div>
      <div class="flex justify-between text-24 nowrap" @click="onClickDetail(item)">
        <div class="flex items-center" :class="item.stock_num === 0 ? 'caaa' : 'text-#333'">
          <span class="text-#727A8F">到手价</span>
          <span class="text-22 ml-6 mr-4">¥</span>
          <span class="num-font font-500">
            {{
              hasPath(['activity_price'], item)
                ? isShowSensitivePrice
                  ? getNumberFloorShow(item.activity_price / 100)
                  : '??.?'
                : '--'
            }}
          </span>
        </div>
        <div class="flex items-center text-20" :class="item.stock_num === 0 ? 'caaa' : 'text-#AAAABA'">
          7日销量:{{
            hasPath(['day7_volume'], item)
              ? isWhiteUser
                ? getNumberShow(item.day7_volume)
                : item.day7_volume_value
              : '--'
          }}
        </div>
      </div>
      <div class="bg-#F1F1F5 h-1 mt-12"></div>
      <div
        v-if="
          hasPath(['high_ratio_group_info', 'original_ratio'], item)
            ? item.high_ratio_group_info.original_ratio
            : false
        "
        class="mt-16 h-40 rounded-4 bg-#FF5628 relative flex items-center pl-12"
        @click="onClickDetail(item)"
      >
        <img src="@cdn?cecf1ab3fea0" class="h-40 w-48 absolute left-100" />
        <div class="text-20 text-#fff relative z-10">
          <span class="relative -top-2">参团高佣</span>
          <span class="num-font text-24 font-600 ml-6"
            >{{
              hasPath(['high_ratio_group_info', 'target_ratio'], item)
                ? item.high_ratio_group_info.target_ratio
                : '--'
            }}%</span
          >
        </div>
        <div
          class="absolute w-152 h-36 top-2 right-2 bottom-2 flex justify-center items-center text-#FF5628 text-20"
        >
          <div class="z-10 relative">
            <span class="text-decoration-line-through"
              >原佣金{{
                hasPath(['high_ratio_group_info', 'original_ratio'], item)
                  ? item.high_ratio_group_info.original_ratio
                  : '--'
              }}%</span
            >
          </div>
          <img src="@cdn?8e9c48bb8100" class="absolute h-36 w-152 top-0 right-0 bottom-0" />
        </div>
      </div>
      <div
        v-else
        class="mt-16 h-32 rounded-4 bg-#FFEDE8 relative flex items-center pl-12 line-height-none"
        @click="onClickDetail(item)"
      >
        <div class="text-20 text-#fff line-height-none">
          <span class="text-primary">{{ item.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}</span>
          <span class="num-font text-20 font-600 ml-6 text-primary"
            >{{ item.jx_status === 2 ? item.activity_cos_ratio : item.cos_ratio }}%</span
          >
        </div>
        <div
          v-if="isRelease"
          class="absolute w-152 h-24 top-2 right-2 bottom-2 flex justify-center items-center text-#FF5628 text-20"
        >
          <div class="z-10 relative line-height-none">
            <span class="font-600">¥</span>
            <span v-if="item.jx_status === 2" class="text-20 num-font font-600">{{
              hasPath(['activity_cos_fee'], item) ? getNumberFloorShow(item.activity_cos_fee / 100) : '--'
            }}</span>
            <span v-else class="text-20 num-font font-600">{{
              hasPath(['cos_fee'], item) ? getNumberFloorShow(item.cos_fee / 100) : '--'
            }}</span>
          </div>
          <img src="@cdn?8e9c48bb8100" class="absolute h-28 w-152 top-0 right-0 bottom-0" />
        </div>
      </div>
      <div class="flex mt-15 pb-12">
        <u-button
          id="shareBtn"
          open-type="share"
          hover-stop-propagation
          :custom-style="{
            width: '120rpx',
            height: '56rpx',
            fontWeight: '600',
            background: 'transparent',
            color: '#FF5628',
            fontSize: '26rpx',
            borderRadius: '56rpx',
            border: '1.2px solid #FF5628'
          }"
          @click.stop="onShare"
        >
          分享
        </u-button>
        <div
          class="w-170 h-56 flex items-center justify-center text-26 text-#FFF rounded-40 flex-shrink-0 ml-12"
          style="background: linear-gradient(132.89deg, #ff5628 52.72%, #ffa340 99.92%)"
          @click.stop="takeSample"
        >
          免费领样
        </div>
      </div>
    </view>
  </view>
</template>

<script>
import { hasPath, take } from 'ramda'
import { getNumberFloorShow, getNumberShow, getImageInfo } from '@/utils/tools'
import { isRelease } from '@/utils/env'
import { TrackExposure } from '@/utils/trackExposure'
import { trackEvent, reportWxEvent } from '@/common/event'
import { mapGetters } from 'vuex'

export default {
  name: 'Item',
  props: {
    item: { type: Object },
    idPrefix: { type: String },
    index: { type: Number }
  },
  data() {
    return {
      isRelease,
      trackExposureInstance: null,
      nodesImgList: []
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice']),
    domId() {
      return this.idPrefix + this.index
    }
  },
  mounted() {
    setTimeout(this.trackExposure, 200)
    this.nodesImg()
  },
  beforeDestroy() {
    this?.trackExposureInstance?.dispose?.()
  },
  methods: {
    hasPath,
    take,
    onShare() {
      this.$emit('onShare', this.item)
      reportWxEvent('freesample_click_share')
      trackEvent(
        'FreeSample',
        'Click',
        'Share',
        JSON.stringify({
          product_id: this.item?.product_id,
          activity_id: this.item?.activity_id
        })
      )
    },
    takeSample() {
      this.$emit('takeSample', this.item)
      reportWxEvent('freesample_click_freesample')
      trackEvent(
        'FreeSample',
        'Click',
        'FreeSample',
        JSON.stringify({
          product_id: this.item?.product_id,
          activity_id: this.item?.activity_id
        })
      )
    },
    onClickDetail() {
      this.$emit('onClickDetail', this.item)
    },
    getNumberFloorShow,
    getNumberShow,
    isShowAssured(item) {
      return item.is_assured && (item.presell_type != 1 || !item.has_douyin_goods_tag)
    },
    isShowBrandTag(item) {
      const tempList = [item.presell_type === 1, item.has_douyin_goods_tag, item.is_assured]
      return item.has_shop_brand_tag && tempList.filter((item) => item).length <= 1
    },
    trackExposure() {
      const observerInstance = this.createIntersectionObserver()
      const opt = {
        observerInstance: observerInstance,
        observerTarget: `#${this.domId}`,
        keyItem: this.item,
        trackEvent: (list) => {
          // TODO list 合并上报
          this.$emit('goodsExposure', { item: this.item, index: this.index })
          this.trackExposureInstance?.disconnect()
        },
        visibleRatio: 0.7,
        stayTime: 1500,
        debugOption: {
          onlySuccess: true
        }
      }

      this.trackExposureInstance = new TrackExposure(opt)
      this.trackExposureInstance.track()
    },
    async nodesImg() {
      const list = this.item.tag_list |> take(3)
      for (const item of list) {
        const link = item.is_link ? item.link_img : item.img
        const { width, height } = await getImageInfo(link)
        const x = (width * 14) / height
        this.nodesImgList.push({
          name: 'img',
          attrs: {
            src: item.img,
            style: `width: ${x}px;height: 14px;margin-right: 4px`
          }
        })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.demo-warter {
  //margin-bottom: 24rpx;
  overflow: hidden;
  background-color: #fff;
  border-radius: 16rpx;
  //width: 339rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.similar-line {
  width: 100rpx;
  height: 1rpx;
  background: #e9e9e9;
}
</style>
