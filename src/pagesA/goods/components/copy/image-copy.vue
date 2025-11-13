<template>
  <view>
    <view class="relative bg-[#fff]" style="padding-top: 108rpx">
      <view class="absolute top-0 left-0 right-0 w-full">
        <view class="pt-32 ml-66 mr-66">
          <img src="@cdn?374dc1ed8d20" class="w-626 h-344" />
        </view>
      </view>
      <view class="flex justify-content-center">
        <view class="rounded-[24px] overflow-hidden" style="border: 2rpx solid #e1e1e1">
          <u--image
            :src="dataInfo.cover | cdnImgResize(340)"
            width="340rpx"
            height="340rpx"
            radius="16rpx"
          ></u--image>
        </view>
      </view>
      <view class="flex mt6 pl-24 pr-24">
        <view class="mr-40 flex flex-direction-column justify-content-center">
          <view class="fs32 c333 font-weight-500 mb16">{{ dataInfo.title }}</view>
          <view style="color: #ff002e">
            <text class="font-weight-bold fs22 mr5">¥</text>
            <text class="num-font fs36">{{ formatPenny(dataInfo.activity_price) }}</text>
          </view>
        </view>
        <view>
          <u--image
            :src="safariWebpCompatible(linkInfo.dk_code_img)"
            width="270rpx"
            height="270rpx"
            radius="50%"
            class="block"
          ></u--image>
        </view>
      </view>
      <view class="mt-32">
        <img src="@cdn?53adb9fa259a" class="h-150 w-full block" />
      </view>
    </view>
    <view v-if="false" class="box-text pl24 pt24 pb24 pr24">
      <view>
        <image
          :src="require('@cdn?de880ee96314')"
          style="position: relative; top: 5rpx; width: 30rpx; height: 30rpx"
        ></image>
        <text class="fs28 font-weight-500 c333 lh100p ml16">温馨提示</text>
      </view>
      <view class="fs24 c666 mt24">
        <view>
          1. 商品链接分享到自己的私域(微信、QQ等)
          <text v-if="isRelease">，用户可以复制链接并打开抖音App购买，但不支持橱窗售卖和和直播售卖</text>
        </view>
        <view class="mt24">2. 分享后赚取的费用和订单明细，可以在【个人中心-商品分销】查看</view>
      </view>
    </view>
    <view style="height: 124rpx"></view>
    <view class="bottom-button flex flex-col pl24 pr24 pt18 pb18 safe-area-inset-bottom">
      <!-- <div v-if="!token" class="self-center mb-10">您当前是游客，请先登录</div> -->
      <button v-if="token" :loading="loadingSubmit" class="bottom-button-2 w-full mb18" @click="copyImg">
        保存图片
      </button>
      <button v-else :loading="loadingSubmit" open-type="share" class="bottom-button-2 w-full mb18">
        保存图片
      </button>
    </view>
  </view>
</template>

<script>
import { formatPenny, safariWebpCompatible, showToast } from '@/utils/tools'
import { recordVisited } from '@/common/behavior'
import { isRelease } from '@/utils/env'
import { generatePoster } from '@/services/module/instool/invite'
import { mapGetters } from 'vuex'

export default {
  name: 'ImageCopy',
  props: {
    linkInfo: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      isRelease,
      loadingSubmit: false,
      fullPath: '',
      dataInfo: {}
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  methods: {
    safariWebpCompatible,
    onSetDataInfo(dataInfo) {
      this.dataInfo = dataInfo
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
        if (this.dataInfo.isRequestVisted) {
          recordVisited({
            related_type: 1,
            action: 6,
            author_id: '',
            related_id: this.dataInfo.product_id.toString(),
            related_help_id: this.dataInfo.pallet_id.toString(),
            media_user_id: Number(this.dataInfo.media_user_id)
          })
        }
        uni.hideLoading()
        await this.onSave()
      } catch (e) {
        console.log(e)
      }
    },
    async onSave() {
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
    formatPenny
  }
}
</script>

<style lang="scss" scoped>
.box-text {
  padding: 24rpx;
  margin: 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-2 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border: none;
    border-radius: 50rpx;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
