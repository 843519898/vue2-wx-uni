<template>
  <div class="px-24 pt-34 bg-white">
    <div class="font-600 text-32 text-#333">直播日期</div>
    <div class="flex items-stretch mt-24">
      <div class="flex-1 flex gap-x-16 overflow-x-scroll">
        <div
          v-for="item in validDataList"
          :key="item"
          class="bg-#F5F5F5 rounded-34 text-#333 text-24 px-16 py-6 break-keep whitespace-nowrap valid-item"
          :class="{ check: fetchDataList.includes(item) }"
          @click="clickDate(item)"
        >
          {{ formatDate(item) }}
        </div>
      </div>
      <div class="font-400 text-24 text-#333 flex items-center relative">
        <div
          class="w-92 absolute pointer-events-none right-full top-0 bottom-0"
          style="background: linear-gradient(270deg, #fff 20.94%, rgb(255 255 255 / 0%) 80%)"
        ></div>
        <div class="bg-#D1D1D1 w-2 h-30" />
        <img src="@cdn?6a82cb22bf2f" class="w-32 h-32 ml-24" @click="openFilterPopup" />
        <div class="ml-8" @click="openFilterPopup">筛选</div>
      </div>
    </div>
    <div class="bg-#FFF5D6 rounded-16 py-12 px-20 text-#996734 text-24 flex mt-24">
      <img src="@cdn?f1472abd8721" class="w-42 h-42 rounded-1/2 mr-16" alt="" />
      <text>注：每天只可以下载20张图片，一张图片只能下载一次，请妥善保存</text>
    </div>

    <div class="grid grid-cols-3 gap-24 mt-28">
      <div
        v-for="item in imageDataList"
        :key="item.id"
        class="relative w-full min-h-260 overflow-hidden"
        @click="onChange(item)"
      >
        <img
          lazy-load
          class="w-full rounded-16 block"
          mode="widthFix"
          :src="item.product_pic_url | cdnImgResize(120)"
          alt=""
        />
        <!--        <div class="absolute inset-0 bg-black bg-opacity-50 pointer-events-none" />-->
        <!--        <div class="absolute top-0 left-0 w-108 h-112" />-->
        <cx-radio :value="list.includes(item)" :left="0" class="absolute top-12 right-12" />
        <div class="img-bg absolute bottom-0 left-0 right-0 h-76 flex justify-content-end align-items-center">
          <div class="cfff text-20 pr-12">{{ formatUnixTime(item.day, 'MM.DD') }}</div>
        </div>
      </div>
    </div>
    <div
      v-if="imageDataList.length == 0 && loadStatus === 'nomore'"
      class="flex flex-direction-column justify-content-center align-items-center h-300"
    >
      <img src="@cdn?9bca6c706f60" class="w-128 h-125" alt="" />
      <div class="mt-20 text-[#999] text-24">暂无图片</div>
    </div>
    <u-loadmore v-if="loadStatus !== 'nomore'" :status="loadStatus" icon-color="#FF7752"></u-loadmore>
  </div>
</template>

<script>
import CxRadio from '@/components/common/cx-radio.vue'
import { ON_MATERIAL_REACH_BOTTOM } from '@/pagesB/qiepian/material-detail/const'
import dayjs from 'dayjs'
import { showToast } from '@/utils/tools'
const MAX_DOWNLOAD_LIMIT = 10
import { clone } from 'ramda'
import { formatUnixTime } from '@/utils/tools.js'
export default {
  components: { CxRadio },
  inject: [
    'checkList',
    'getImageDataList',
    'getSelectedImageIdList',
    'getMaxSelectLimit',
    'getValidDataList',
    'fetchData',
    'getLoadStatus',
    'getUserDownloadLimit',
    'getFetchDataList'
  ],
  data() {
    return {
      // curentData: ''
    }
  },
  computed: {
    list() {
      return this.checkList()
    },
    validDataList() {
      return this.getValidDataList()
    },
    imageDataList() {
      return this.getImageDataList()
    },
    selectedImageIdList() {
      return this.getSelectedImageIdList()
    },
    loadStatus() {
      return this.getLoadStatus()
    },
    userDownloadLimit() {
      return this.getUserDownloadLimit()
    },
    fetchDataList() {
      return this.getFetchDataList()
    }
  },

  mounted() {
    uni.$on(ON_MATERIAL_REACH_BOTTOM, () => {
      this.loadMore()
    })
  },
  beforeDestroy() {
    uni.$off(ON_MATERIAL_REACH_BOTTOM)
  },
  methods: {
    formatUnixTime,
    formatDate(v) {
      try {
        return dayjs(v * 1000).format('YYYY-MM-DD')
      } catch (e) {
        console.log(e)
        return '-'
      }
    },
    onChange(v) {
      const index = this.list.findIndex((e) => e === v)
      if (index > -1) {
        this.list.splice(index, 1)
      } else {
        if (this.list.length + 1 > MAX_DOWNLOAD_LIMIT) {
          showToast(`一次最多选取${MAX_DOWNLOAD_LIMIT}张!`)
          return
        }
        if (this.list.length + 1 > this.userDownloadLimit && this.list.length == 0) {
          showToast(`已达今日最大下载次数！`)
          return
        }
        if (this.list.length + 1 > this.userDownloadLimit) {
          showToast(`勾选已达到最大下载次数！`)
          return
        }

        this.list.push(v)
      }
    },
    openFilterPopup() {
      this.$emit('openFilterPopup')
      // this.$refs.filterPopupRef.onOpen()
    },
    loadMore() {
      console.log('loadMore')
      this.fetchData(false, { nextPage: true })
    },
    onConfirm(v) {
      this.fetchData(true, v)
    },
    clickDate(v) {
      let list = clone(this.fetchDataList)
      if (this.fetchDataList.includes(v)) {
        const iIndex = this.fetchDataList.findIndex((item) => item == v)

        list.splice(iIndex, 1)
      } else {
        list.push(v)
      }
      this.fetchData(true, { dateType: list.length > 0 ? 1 : 3, dateList: list })
    }
  }
}
</script>
<style scoped lang="scss">
.valid-item {
  border: 2rpx solid #f5f5f5;
}

.check {
  color: #ff5628;
  background-color: rgb(253 239 236 / 100%);
  border: 2rpx solid rgb(255 86 40 / 100%);
}

.img-bg {
  background: linear-gradient(180deg, rgb(0 0 0 / 0%) 0%, #000 100%);
  border-radius: 16rpx;
  opacity: 0.8;
}
</style>
