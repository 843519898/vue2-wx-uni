<template>
  <div class="h-screen w-screen bg-#F8F9FA flex flex-col">
    <scroll-view scroll-y class="flex-1 h-0">
      <u-checkbox-group ref="checkboxGroup" shape="circle">
        <div class="grid grid-cols-2 gap-24 pl-24 py-30">
          <div
            v-for="(item, index) in picList"
            :key="index"
            class="relative h-400 w-339 rounded-10 flex-center bg-white overflow-hidden gap-24"
            @click.stop="toggle(item)"
          >
            <div class="absolute top-20 left-20 z-2">
              <div
                v-if="!item.isShow"
                class="w-36 h-36 rounded-full border-1 border-solid border-#999 box-border"
              ></div>

              <img v-else src="@cdn?fc0a3d27c415" class="w-36 h-36" />
            </div>
            <div class="w-full h-full img-box" :style="{ backgroundImage: `url(${item.imgUrl})` }" />
            <!--            <img :src="item.imgUrl" mode="top" class="w-full" />-->
            <!--            <img v-else :src="item.imgUrl" class="h-full w-252" />-->
          </div>
        </div>
      </u-checkbox-group>
    </scroll-view>
    <div class="safe-area-padding bg-#fff">
      <div class="w-full flex items-center justify-between px-24 py-22 box-border">
        <div class="flex items-center" @click="toggleAll">
          <div
            v-if="!checkAll"
            class="w-36 h-36 rounded-full border-1 border-solid border-#d9d9d9 box-border"
          ></div>

          <img v-else src="@cdn?fc0a3d27c415" class="w-36 h-36" />
          <div class="ml-16 text-28 text-#999">全选({{ checkedNum }}/{{ picNum }})</div>
        </div>

        <div class="h-80 w-300 flex-center rounded-40 bg-#ff5628 text-#fff" @click="savePicToAlbum">
          保存到相册
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { generatePoster, showToast } from '@/utils/tools'
import mixin from '@/pages_activity/annual-report-2023/mixin'
import { trackEvent } from '@/common/event'
import background from '@dcloudio/uni-h5/src/core/view/components/editor/formats/background'

export default {
  name: 'SavePic',
  mixins: [mixin],
  data() {
    return {
      picList: [],
      reportData: null,
      coverList: null
    }
  },
  onLoad(e) {
    trackEvent('ReportDownload', 'View')
    this.reportData = JSON.parse(decodeURIComponent(e.reportData))
    this.coverList = JSON.parse(decodeURIComponent(e.coverList))
    this.fetchData()
  },
  computed: {
    checkAll() {
      return this.picList.every((item) => item.isShow)
    },
    picNum() {
      return this.picList.length
    },
    checkedNum() {
      return this.picList.filter((item) => item.isShow).length
    },
    showShowCaseDataPage() {
      return (this.reportData?.selection_data_page?.mark ?? 0) != 0
    }
  },
  methods: {
    background,
    async fetchData() {
      uni.showLoading({
        title: '报告生成中',
        mask: true
      })
      const fetchList = []
      ;[
        'start-page',
        'animate-card-page',
        'sales-data-page',
        'showcase-data-page',
        'creative-data-page',
        'work-hard-page',
        'annual-achievement-page',
        'thanks-letter-transition-page',
        'thanks-letter-page',
        'certification'
      ]
        .reverse()
        .map((item) => {
          if (item === 'certification') {
            fetchList.push(this.getImg(item, 339, 538))
          } else if (item === 'showcase-data-page') {
            if (this.showShowCaseDataPage) {
              fetchList.push(this.getImg(item))
            }
          } else {
            fetchList.push(this.getImg(item))
          }
        })
      const res = await Promise.all(fetchList)
      console.log('res', res)
      const pList = []
      res.map((item, index) => {
        pList.push({
          id: index,
          isShow: false,
          imgUrl: item
        })
      })
      this.picList = pList
      this.toggleAll()

      this.$forceUpdate()
      uni.hideLoading()
    },
    async getImg(posterName, width = 375, height = 812) {
      const {
        data: { data, errCode, errMsg }
      } = await generatePoster({
        path: `annual-report/${posterName}?reportData=${encodeURIComponent(JSON.stringify(this.reportData))}${
          posterName == 'animate-card-page'
            ? '&coverList=' + encodeURIComponent(JSON.stringify(this.coverList))
            : ''
        }`,
        disableCache: false,
        viewport: {
          width,
          height,
          deviceScaleFactor: 2
        }
      })
      return data?.fullPath ?? ''
    },
    savePicToAlbum() {
      trackEvent('ReportDownload', 'Click', 'SavePicturesToAlbum')
      if (this.checkedNum === 0) {
        showToast('请选择图片')
        return
      }
      Promise.all(
        this.picList.map((pic) => {
          return new Promise((resolve, reject) => {
            if (pic.isShow) {
              uni.downloadFile({
                url: pic.imgUrl,
                success: (downloadResult) => {
                  if (downloadResult.statusCode === 200) {
                    uni.saveImageToPhotosAlbum({
                      filePath: downloadResult.tempFilePath,
                      success: () => resolve(),
                      fail: (err) => reject(err)
                    })
                  } else {
                    reject(new Error('Download failed'))
                  }
                },
                fail: (err) => reject(err)
              })
            } else {
              // 如果 isShow 为 false，我们直接 resolve 这个 Promise
              resolve()
            }
          })
        })
      )
        .then(() => {
          uni.showToast({
            title: '所有图片已保存',
            icon: 'success'
          })
        })
        .catch((err) => {
          uni.showToast({
            title: '保存图片失败',
            icon: 'none'
          })
          console.error(err)
        })
    },
    toggle(item) {
      item.isShow = !item.isShow
    },
    toggleAll() {
      if (this.picList.every((item) => item.isShow)) {
        this.picList.map((item) => (item.isShow = false))
      } else {
        this.picList.map((item) => (item.isShow = true))
      }
    }
  }
}
</script>

<style scoped lang="scss">
.safe-area-padding {
  padding-bottom: constant(safe-area-inset-bottom); // 底部安全区
  padding-bottom: env(safe-area-inset-bottom); // 底部安全区
}

.img-box {
  background-image: url('https://cdn-static.chanmama.com/screenshots/2023-12-20/292f3fe4-5db4-42ff-9fab-fba72a17b975.jpeg');
  background-position: left 0 top 0;
  background-repeat: no-repeat;
  background-size: 100% auto;
}
</style>
