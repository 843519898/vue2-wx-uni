<template>
  <view
    v-if="item"
    :id="domId"
    :class="['homeGoodsListRef' + index, 'demo-warter', 'relative']"
    @click="onClickDetail(item)"
  >
    <div class="h-339 relative">
      <div class="custom-image-container-item">
        <div v-if="imageLoading" class="image-loading-item">
          <div class="css-loading-item"></div>
        </div>
        <img
          :src="item.cover | cdnImgResize(300)"
          :class="['custom-image-item', { 'image-loaded': !imageLoading }]"
          @load="onImageLoad"
          @error="onImageError"
        />
      </div>
    </div>
    <div
      v-if="showEdit && isEditStatus"
      class="w-72 h-72 absolute left-0 top-0 flex-center"
      @click.stop="selectChangeItem"
    >
      <img v-if="item.is_select" class="w-36 h-36" src="@cdn?d096184e5e25" alt="" />
      <img v-else class="w-36 h-36" src="@cdn?113b26cc9b7e" alt="" />
    </div>
    <div v-if="item.stock_num === 0" class="absolute top-0 left-0 w-full h-339 rounded-t-16 bg-[rgba(0,0,0,0.2)]">
      <image :src="require('@cdn?d43213267893')" class="w-188 h-166 absolute bottom-0 right-0" />
    </div>
    <view class="pt16 pl12 pb16 pr12">
      <view class="ellipsis-1 text-24 leading-40 font-500" :class="item.stock_num === 0 ? 'caaa' : 'c333'">
        <span>{{ item.title }}</span>
      </view>
      <div class="flex">
        <rich-text :nodes="nodesImgList"></rich-text>
        <!--        <img-->
        <!--          v-for="(label, idx) in take(3)(item.tag_list)"-->
        <!--          :key="idx"-->
        <!--          :src="label.img"-->
        <!--          class="h-24 w-a in-block mr-4"-->
        <!--        />-->
      </div>
      <div class="flex justify-between text-24 nowrap">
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
          class="absolute w-156 h-36 top-2 right-2 bottom-2 flex justify-center items-center text-#FF5628 text-20"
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
          <img src="@cdn?8e9c48bb8100" class="absolute h-36 w-156 top-0 right-0 bottom-0" />
        </div>
      </div>
      <div
        v-else
        class="mt-16 h-40 rounded-4 relative flex items-center pl-6"
        :class="item.jx_status === 2 ? 'bg-#FF5628' : 'bg-#F2F3F5'"
      >
        <div class="text-20" :class="item.jx_status === 2 ? 'text-#fff' : 'text-#4E5969'">
          <span class="relative -top-2">{{ item.jx_status === 2 ? '带货佣金' : '公开佣金' }}</span>
          <span class="num-font text-24 font-600 ml-2">{{ isActivityRatio(item) }}%</span>
        </div>
        <div
          class="absolute w-145 h-36 top-2 right-2 bottom-2 flex justify-center items-center text-20"
          :class="item.jx_status === 2 ? 'text-#FF5628' : 'text-#4E5969'"
        >
          <div class="z-10 relative pl-6 whitespace-nowrap">
            佣金
            <span class="font-600 ml-4 mr-4">¥</span>
            <span
              v-if="item.jx_status === 2"
              class="num-font font-600"
              :class="(item.activity_cos_fee + '').length > 4 ? 'text-20' : 'text-24'"
              >{{ hasPath(['activity_cos_fee'], item) ? isActivityFee(item) : '--' }}</span
            >
            <span v-else class="text-24 num-font font-600">{{
              hasPath(['cos_fee'], item) ? isActivityCosFee(item) : '--'
            }}</span>
          </div>
          <img src="@cdn?8e9c48bb8100" class="absolute h-36 w-145 top-0 right-0 bottom-0" />
        </div>
      </div>
    </view>
  </view>
</template>

<script>
import { hasPath, take } from 'ramda'
import { getImageInfo, getNumberFloorShow, getNumberShow } from '@/utils/tools'
import { isRelease } from '@/utils/env'
import { TrackExposure } from '@/utils/trackExposure'
import { mapGetters } from 'vuex'

export default {
  name: 'Item',
  inject: ['selectChange'],
  props: {
    item: { type: Object },
    idPrefix: { type: String },
    index: { type: Number },
    showEdit: {
      type: Boolean,
      default: () => false
    },
    isEditStatus: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      isRelease,
      trackExposureInstance: null,
      nodesImgList: [],
      imageLoading: true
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
    onImageLoad() {
      this.imageLoading = false
    },
    onImageError() {
      this.imageLoading = false
    },
    isActivityRatio(item) {
      return item.is_demo === 1
        ? '??'
        : item.jx_status === 2
        ? item.score_status === 1
          ? item.score_cos_ratio
          : item.activity_cos_ratio
        : item.cos_ratio
    },
    isActivityFee(item) {
      return item.is_demo === 1 ? '?' : getNumberFloorShow(item?.activity_cos_fee / 100)
    },
    isActivityCosFee(item) {
      return item.is_demo === 1 ? '?' : getNumberFloorShow(item.cos_fee / 100)
    },
    selectChangeItem() {
      this.selectChange(this.item)
      // this.$emit('selectChange', this.item)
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
      if (!this.item) {
        return []
      }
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

.custom-image-container-item {
  position: relative;
  width: 100%;
  height: 339rpx;
  overflow: hidden;
  background-color: #f5f5f5;
  border-radius: 16rpx 16rpx 0 0;
}

.image-loading-item {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: flex;
  width: 100%;
  height: 100%;
  background-color: #f5f5f5;
  align-items: center;
  justify-content: center;
}

.custom-image-item {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16rpx 16rpx 0 0;
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.custom-image-item.image-loaded {
  opacity: 1;
}

.css-loading-item {
  width: 40rpx;
  height: 40rpx;
  border: 4rpx solid rgb(255 86 40 / 20%);
  border-top: 4rpx solid #ff5628;
  border-radius: 50%;
  animation: spin-item 1s linear infinite;
}

@keyframes spin-item {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
