<template>
  <div class="bg-black min-h-screen flex-center-col bg-box">
    <div class="h-58" />
    <div v-if="picUrl.length > 0" class="flex flex-col items-stretch z-3">
      <img mode="heightFix" :src="picUrl" class="h-60vh object-contain rounded-40" />
      <div class="mt-42 flex items-center">
        <div
          class="flex-1 bg-white rounded-50 h-100 flex-center text-primary text-28 font-600"
          @click="savePicToAlbum"
        >
          保存海报
        </div>
        <div class="w-20" />
        <button
          open-type="share"
          class="flex-1 p-0 m-0 bg-#FF3600 rounded-50 fill-#FF3600"
          style="box-shadow: 0 0 7.6px 0 #fff inset"
          @click="shareMaidian"
        >
          <div class="rounded-50 h-100 flex-center text-white text-28 font-600">
            <!--            <img src="@cdn?5b129e9396aa" mode="heightFix" class="h-100 absolute top-0 left-0" />-->
            <div class=" ">分享好友</div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
<script>
import { generatePoster, preLoadImage } from '@/utils/tools'
import mixin from './mixin'
import { trackEvent } from '@/common/event'

export default {
  mixins: [mixin],
  data() {
    return {
      reportData: null,
      picUrl: ''
    }
  },
  onLoad(e) {
    // const v =
    //   '{"sales_data_page":{"mark":0,"order_count":"","exceeding_percentage":"","avg_order_count":"4756"},"selection_data_page":{"mark":1,"show_case_product_count":32,"commerce_product_count":0},"create_data_page":{"mark":3,"video_count":5,"live_count":0,"avg_video_count":0,"avg_live_count":0},"behavior_data_page":{"mark":4,"tag":"","create_type":1,"specific_date":"2023年11月29日","behavior_time":"17:15","avg_store_product_count":0},"achieve_data_page":{"mark":1,"tag":"小有成就","popular_product_id":"3501834611212859650","popular_product_name":"【粉丝专享】浴室香氛400ml 空气清新香氛 净化除臭60天持久留香","popular_product_cover":"https://cdn-images.chanmama.com/douyin/product/b19dc326f512ddf74c466e2b6ee689fb.jpeg?source=https%3A%2F%2Fp3-aio.ecombdimg.com%2Flarge%2Fecom-shop-material%2FllkpKC_m_07d4cbb717ceb87ed8ef56e157ed68ad_sx_313896_www800-800","popular_product_price":"14.90","most_sale_category":"室内除臭/芳香用品","most_intimate_shop_id":"llkpKC","most_intimate_shop_name":"网易严选官方旗舰店","most_intimate_shop_cover":"https://cdn-images.chanmama.com/douyin/aweme/6cc8b4c8b199f530715919b2c8a0dd59.jpeg?source=https%3A%2F%2Fp3-item.ecombdimg.com%2Fimg%2Ftos-cn-i-6vegkygxbk%2F8b7986fe3ef94bb4861153b23845de43~tplv-5mmsx3fupr-resize%3A74%3A74.png","most_intimate_shop_score":"5.00","track":"","track_count":0},"authentication_data_page":{"title":"新锐选品师"},"author_name":"老胡不胡","author_cover":"https://cdn-images.chanmama.com/douyin/aweme/6b762189ec0aa116f28913ef08929cbc.jpeg?source=https%3A%2F%2Fp3.douyinpic.com%2Faweme-avatar%2Ftos-cn-avt-0015_c1d3c4196c6320d8f1d267a77efdfb4c~tplv-dy-shrink%3A188%3A188.jpeg%3Ffrom%3D2956013662","carrying_level":0,"fans_count":177}'
    console.log(decodeURIComponent(e.reportData))
    this.reportData = JSON.parse(decodeURIComponent(e.reportData))
    this.getPic()
  },
  methods: {
    savePicToAlbum() {
      trackEvent('CertificationPoster', 'Click', 'SavePoster')
      return new Promise((resolve, reject) => {
        if (this.picUrl.length > 0) {
          uni.downloadFile({
            url: this.picUrl,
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
    shareMaidian() {
      trackEvent('CertificationPoster', 'Click', 'ShareFriends')
    },
    async getPic() {
      uni.showLoading({ title: '加载中' })
      const {
        data: { data, errCode, errMsg }
      } = await generatePoster({
        path: `annual-report/certification?reportData=${encodeURIComponent(
          JSON.stringify(this.reportData)
        )}&needCode=1`,
        disableCache: true,
        viewport: {
          width: 339,
          height: 538,
          deviceScaleFactor: 2
        }
      })
      await preLoadImage(data?.fullPath)
      this.picUrl = data?.fullPath ?? ''
      uni.hideLoading()
    }
  }
}
</script>

<style scoped lang="scss">
.bg-box {
  background-color: rgb(0 0 0 / 50%);
  background-image: url('~@cdn?a3057565b8d5');
  background-position: left 0 top 0;
  background-repeat: no-repeat;
  background-size: 100vw auto;

  &::after {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    background-color: rgb(0 0 0 / 50%); /* 0.5 是透明度，你可以根据需要调整 */
    content: '';
  }
}
</style>
