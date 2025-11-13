<template>
  <view>
    <view class="box">
      <view class="fs28 c333 mb24">
        <view>{{ dataInfo.title }}</view>
        <view>【售价】{{ formatPenny(dataInfo.activity_price) }}元</view>
      </view>
      <template v-if="false">
        <u-line color="#EBEBEB" />
        <view class="fs28 c333 mt24 mb24">{{ linkInfo.dk_password }}</view>
        <u-line color="#EBEBEB" />
      </template>
      <view class="h-2 w-full bg-[#ebebeb] mt-24 mb-24"></view>
      <!--      <view class="text-[#333] text-[28px]">复制口令打开抖音APP下单</view>-->
      <!--      <view v-if="isRelease" class="fs28 c333 mt24 mb24">【下单方法】复制这条消息，打开抖音app下单</view>-->
      <view class="flex mt50 align-items-end">
        <u--image
          :src="dataInfo.cover | cdnImgResize(240)"
          radius="12rpx"
          width="240rpx"
          height="240rpx"
        ></u--image>
        <view class="save-image ml20 fs20 cfff flex align-items-center justify-content-center" @click="onSaveImage"
          >保存图片</view
        >
      </view>
    </view>
    <view v-if="false" class="box pl24 pt24 pb24 pr24">
      <view>
        <image
          :src="require('@cdn?de880ee96314')"
          style="position: relative; top: 5rpx; width: 30rpx; height: 30rpx"
        ></image>
        <text class="fs28 font-weight-500 c333 lh100p ml16">温馨提示</text>
      </view>
      <view class="fs24 c666 mt24">
        <view
          >1. 商品链接分享到自己的私域(微信、QQ等)
          <text v-if="isRelease">，用户可以复制链接并打开抖音App购买，但不支持橱窗售卖和和直播售卖</text>
        </view>
        <view class="mt24">2. 分享后赚取的费用和订单明细，可以在【个人中心-商品分销】查看</view>
      </view>
    </view>
    <view style="height: 124rpx"></view>
    <view class="bottom-button flex flex-col pl24 pr24 pt18 pb18 safe-area-inset-bottom">
      <!-- <div v-if="!token" class="self-center mb-10">您当前是游客，请先登录</div> -->
      <button v-if="token" class="bottom-button-2 mb18 w-full" @click="onSave">
        一键复制
        <!--      <text v-if="isRelease">抖口令</text>-->
      </button>
      <button v-else class="bottom-button-2 mb18 w-full" open-type="share">
        一键复制
        <!--      <text v-if="isRelease">抖口令</text>-->
      </button>
    </view>
  </view>
</template>

<script>
import { formatPenny } from '@/utils/tools'
import { recordVisited } from '@/common/behavior'
import { isRelease } from '@/utils/env'
import { mapGetters } from 'vuex'
import { exitLogin } from '@/common/login'

export default {
  name: 'TextCopy',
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
      dataInfo: {}
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  methods: {
    onSetDataInfo(dataInfo) {
      this.dataInfo = dataInfo
    },
    async onSave() {
      //     uni.setClipboardData({
      //       data: `${this.dataInfo.title}
      // 【售价】 ${ this.dataInfo.activity_price }元
      // ${this.linkInfo.dk_password}
      // 【下单方法】复制这条消息，打开抖音app下单`,
      //       showToast: false,
      //       success: function () {
      //         uni.showToast({
      //           title: '复制成功',
      //           icon: 'none'
      //         })
      //       },
      //       fail: function () {
      //         uni.showToast({
      //           title: '复制失败',
      //           icon: 'none'
      //         })
      //       }
      //     })
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(this.linkInfo.dk_password),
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
    },
    async onSaveImage() {
      uni.downloadFile({
        url: this.dataInfo.cover,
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
              },
              complete() {}
            })
          }
        },
        fail: function (err) {
          console.log(err)
          uni.showToast({
            title: '保存失败',
            icon: 'none'
          })
        }
      })
    },
    formatPenny
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding: 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.save-image {
  padding: 10rpx 35rpx;
  background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  border-radius: 30rpx;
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
