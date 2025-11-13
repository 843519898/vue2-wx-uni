<template>
<!--  <div class="page-share flex flex-direction-column align-items-center">-->
<!--    <div class="card bg-f br16 mt24 pt24 pl24 pr24 pb32">-->
<!--      <div class="flex">-->
<!--        <img :src="dataInfo.cover || dataInfo.images" class="br16" style="width: 160rpx; height: 160rpx" />-->
<!--        <div class="flex-1 flex flex-direction-column mt4 ml24">-->
<!--          <div class="ellipsis-2 c333 font-weight-500" style="height: 80rpx; line-height: 44rpx">-->
<!--            {{ dataInfo.title }}-->
<!--          </div>-->
<!--          <div class="mt44 c333 fs24 num-font font-weight-600">-->
<!--            ¥{{-->
<!--              hasPath(['activity_price'], dataInfo)-->
<!--                ? isWhiteUser-->
<!--                  ? formatPenny(dataInfo.activity_price)-->
<!--                  : '??.?'-->
<!--                : '&#45;&#45;'-->
<!--            }}-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--      <div class="flex mt40 align-items-center justify-content-space-between">-->
<!--        <div class="flex align-items-center">-->
<!--          <span class="c333 fs24">预估返还金额</span>-->
<!--          <div class="cf03924 fs24 font-weight-600 ml16">¥{{ formatPenny(shareProductInfo.cos_fee) }}</div>-->
<!--        </div>-->
<!--        &lt;!&ndash;        <div class="flex align-items-center">&ndash;&gt;-->
<!--        &lt;!&ndash;          <div class="c333 fs24 mr14">我的钱包</div>&ndash;&gt;-->
<!--        &lt;!&ndash;          <img :src="require('@cdn?3c77938079f7')"  style="width: 14rpx;height: 24rpx;"/>&ndash;&gt;-->
<!--        &lt;!&ndash;        </div>&ndash;&gt;-->
<!--      </div>-->
<!--      <div class="line mt27"></div>-->
<!--      <div class="flex mt24">-->
<!--        <img :src="require('@cdn?bfbe269d8c02')" style="width: 30rpx; height: 30rpx" />-->
<!--        <span class="c333 fs22 ml16">样品订单结算后，自动返回到账号零钱，可申请提现</span>-->
<!--      </div>-->
<!--    </div>-->
<!--    <div class="card bg-f br16 mt24 pt30 pl24 pr24 pb32">-->
<!--      <div class="c333 font-weight-500 fs28">购买方式一</div>-->
<!--      <div class="c333 fs28 mt34">复制链接打开抖音APP下单</div>-->
<!--      <div class="c666 fs28 mt24">{{ linkInfo.dk_password }}</div>-->
<!--      <div-->
<!--        class="mt32 btn flex justify-content-center align-items-center cff7752 fs24"-->
<!--        style="float: right"-->
<!--        @click="copyText"-->
<!--      >-->
<!--        复制链接-->
<!--      </div>-->
<!--    </div>-->
<!--    <div class="card bg-f br16 mt24 pt30 pl24 pr24 pb32 mb100">-->
<!--      <div class="c333 font-weight-500 fs28">购买方式二</div>-->
<!--      <div class="c333 fs28 mt34">抖音APP扫码下单</div>-->
<!--      <div class="flex mt34 align-items-center">-->
<!--        <img-->
<!--          :src="safariWebpCompatible(linkInfo.dk_code_img)"-->
<!--          class="br50p"-->
<!--          style="width: 270rpx; height: 270rpx"-->
<!--        />-->
<!--        <div class="line-column ml80 mr80"></div>-->
<!--        <img :src="require('@cdn?54eee487217e')" style="width: 210rpx; height: 248rpx" />-->
<!--      </div>-->
<!--      <div-->
<!--        class="mt32 btn flex justify-content-center align-items-center cff7752 fs24"-->
<!--        style="float: right"-->
<!--        @click="copyImg"-->
<!--      >-->
<!--        保存图片-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
</template>

<script>
import { hasPath } from 'ramda'
import { formatPenny, getBaseDoukeUrl, safariWebpCompatible } from '@/utils/tools'
import { productCommissionInfo } from '@/services/module/douke'
import { recordVisited } from '@/common/behavior'
import { generatePoster } from '@/services/module/instool/invite'
import { mapGetters } from 'vuex'

export default {
  name: 'ShareEarn',
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      console.log('data', data)
      this.dataInfo = data.dataInfo
      this.linkInfo = data.linkInfo
      this.pallet_id = data.pallet_id
      this.media_user_id = data.media_user_id
      this.isRequestVisted = data.isRequestVisted ?? true
      this.getShareMoney()
    })
  },
  data() {
    return {
      dataInfo: {},
      linkInfo: {},
      pallet_id: '',
      media_user_id: '',
      isRequestVisted: true,
      shareProductInfo: {
        cos_fee: '',
        cos_ratio: ''
      }
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isWhiteUser'])
  },
  methods: {
    async getShareMoney() {
      const {
        data: { data, errCode }
      } = await productCommissionInfo({ product_id: this.dataInfo.product_id })
      if (!errCode) {
        this.shareProductInfo = data
      }
    },
    copyText() {
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(this.linkInfo?.dk_password),
          envVersion: require('@/../get-version-env')()
        })
      } catch (e) {
        console.log(e)
      }
      // uni.setClipboardData({
      //   data: this.linkInfo.dk_password,
      //   showToast: false,
      //   success: function () {
      //     uni.showToast({
      //       title: '复制成功',
      //       icon: 'none'
      //     })
      //   },
      //   fail: function () {
      //     uni.showToast({
      //       title: '复制失败',
      //       icon: 'none'
      //     })
      //   }
      // })
      this.postRecord()
    },
    async copyImg() {
      try {
        uni.showLoading({ title: '保存图片中' })
        let {
          data: { data, errCode, errMsg }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/product-dy-code?dkImg=${
            this.linkInfo.dk_code_img
          }&title=${this.dataInfo.title}&cover=${this.dataInfo.cover}&price=${formatPenny(
            this.dataInfo.activity_price
          )}`,
          viewport: {
            width: 375,
            height: 300,
            deviceScaleFactor: 2
          }
        })
        if (errCode != 0) {
          this.$nextTick(() => {
            showToast(errMsg)
          })
          return
        }

        this.fullPath = data.fullPath
        this.postRecord()
        await this.onSavePic()
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    postRecord() {
      if (this.isRequestVisted) {
        recordVisited({
          related_type: 1,
          action: 7,
          author_id: '',
          related_id: this.dataInfo?.product_id.toString(),
          related_help_id: this.pallet_id.toString(),
          media_user_id: Number(this.media_user_id)
        })
      }
    },
    async onSavePic() {
      uni.downloadFile({
        url: this.fullPath,
        success: (res) => {
          if (res.statusCode === 200) {
            let file = res.tempFilePath
            uni.saveImageToPhotosAlbum({
              filePath: file,
              success: function () {
                uni.showToast({
                  title: '保存成功',
                  icon: 'none'
                })
              },
              fail: function () {
                wx.showModal({
                  title: '提示',
                  content: '用户拒绝授权访问本地相册将导致图片无法保存！如需继续操作，请点击确定前往开启授权。',
                  success: function (res) {
                    if (res.confirm) {
                      //点击确定后前往授权设置页面
                      wx.openSetting()
                    }
                  }
                })
              }
            })
          }
        }
      })
    },
    hasPath,
    formatPenny,
    safariWebpCompatible,
    getBaseDoukeUrl
  }
}
</script>

<style scoped lang="scss">
.page-share {
  min-height: 100vh;
  background: #f5f5f5;

  .card {
    width: 702rpx;
    box-shadow: 0 6px 22px -10px rgb(147 147 147 / 10%);

    .line {
      width: 654rpx;
      height: 1rpx;
      background: #ebebeb;
    }

    .line-column {
      width: 1rpx;
      height: 234rpx;
      background: #ebebeb;
    }

    .btn {
      width: 160rpx;
      height: 60rpx;
      border: 2rpx solid #ff7752;
      border-radius: 43rpx;
    }
  }
}
</style>
