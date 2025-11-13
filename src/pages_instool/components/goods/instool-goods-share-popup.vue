<template>
  <div class="u-popup-zindex-10099">
    <u-popup :show="show" mode="bottom" round="16rpx" z-index="10099" @close="show = false">
      <div>
        <div class="pt24 pr24 pl32">
          <div class="flex align-items-center justify-content-space-between mb32">
            <div class="c333 font-weight-500 fs36">推荐商品</div>
            <img src="@cdn?557d8e9e0d83" alt="" style="width: 32rpx; height: 32rpx" @click="close" />
          </div>
          <div class="c333 fs28 mb32">
            <div class="mb16">{{ shopItem.title }}</div>
            <div class="mb16">到手价：￥{{ formatPenny(shopItem.activity_price) }}</div>
            <div class="mb16">佣金：{{ shopItem.activity_cos_ratio }}%</div>
            <div class="mb16">店铺分：{{ shopItem.shop_score }}</div>
            <div class="w100p word-wrap-break-all">商品链接：{{ chain }}</div>
            <div>（复制以上链接至抖音选品广场添加）</div>
            <div class="mt16">戳{{ link || '---' }}一键添加橱窗</div>
          </div>
          <div class="line w100p mb32"></div>
          <div class="flex align-items-end">
            <img :src="shopItem.cover" class="br12" style="width: 240rpx; height: 240rpx" />
            <div
              class="save-btn flex justify-content-center align-items-center cfff fs20 ml20"
              @click="onSaveImage"
            >
              保存图片
            </div>
          </div>
          <div style="height: 150rpx"></div>
        </div>
        <div class="bottom-view flex align-items-center">
          <button class="flex align-items-center clear-btn" open-type="share">
            <img src="@cdn?1d66fb282daf" style="width: 38rpx; height: 38rpx" />
            <div class="c666 fs24 ml8">分享小程序</div>
          </button>
          <div class="flex align-items-center ml40">
            <img src="@cdn?d7406ae2a449" style="width: 38rpx; height: 38rpx" />
            <div class="c666 fs24 ml8" @click="copyInfo(chain)">仅复制专属链接</div>
          </div>
          <div
            class="copy-btn flex justify-content-center align-items-center cfff fs28 ml74"
            @click="copyInfo(oneClickCopyInfo)"
          >
            一键复制
          </div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { formatPenny } from '@/utils/tools'
import { gls } from '@/utils/storage'
import { mapActions } from 'vuex'
import { FROM_INDEX_TUIPIN_PRODUCT_RECOMMENDED } from '@/utils/const/from-index.js'
export default {
  name: 'InstoolGoodsSharePopup',
  data() {
    return {
      show: false,
      shopItem: {},
      link: '',
      chain: ''
    }
  },
  computed: {
    oneClickCopyInfo() {
      return `【产品名称】${this.shopItem.title}
【到手价】￥${this.formatPenny(this.shopItem.activity_price)}
【佣金】${this.shopItem.activity_cos_ratio}%
【店铺分】${this.shopItem.shop_score}
【商品链接】${this.chain}
（复制以上链接至抖音选品广场添加）

戳${this.link || '---'} 一键添加橱窗`
    }
  },
  watch: {
    show(n, o) {
      this.setShopItem(this.shopItem)
      this.changeShareFlag(n ? 'shopShare' : 'normal')
    }
  },
  methods: {
    ...mapActions('share', ['changeShareFlag', 'setShopItem']),
    open(shopItem, link, chain) {
      if (!shopItem || !link || !chain) {
        uni.showToast({
          title: `${shopItem ? '' : 'shopItem为空'} ${link ? '' : 'link为空'} ${chain ? '' : 'chain为空'}`,
          icon: 'error'
        })
        throw new Error('open传参错误')
      }
      this.shopItem = shopItem
      this.link = link
      this.chain = chain
      this.show = true
    },
    close() {
      this.show = false
    },
    async onSaveImage() {
      uni.showLoading({ title: '保存图片中' })
      uni.downloadFile({
        url: this.shopItem.cover,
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
              complete() {
                uni.hideLoading()
              }
            })
          }
        },
        fail: function (err) {
          console.log(err)
          uni.hideLoading()
          uni.showToast({
            title: '保存失败',
            icon: 'none'
          })
        }
      })
    },
    copyInfo(str) {
      uni.setClipboardData({
        data: str,
        success: function () {
          uni.showToast({ title: '已带您的专属信息，放心去分享吧', icon: 'none' })
        },
        fail: function () {
          uni.showToast({ title: '复制失败', icon: 'none' })
        }
      })
    },
    onShareAppMessageFunction(res) {
      // if (res.from === 'button') {// 来自页面内分享按钮
      //
      // }
      const money = formatPenny(this.shopItem.activity_cos_fee)
      const shareObj = {
        title: `赚${money}元｜${this.shopItem.title}-蝉选`,
        path: `pagesA/goods/detail?product_id=${
          this.shopItem.product_id
        }&from_index=${FROM_INDEX_TUIPIN_PRODUCT_RECOMMENDED}&user_id=${gls('info')?.id ?? ''}&isFlag=${
          gls('isFlag') ? 1 : 0
        }`,
        imageUrl: this.shopItem.cover
      }
      return shareObj
    },
    formatPenny
  }
}
</script>

<style scoped lang="scss">
.line {
  height: 2rpx;
  background: #ebebeb;
}

.save-btn {
  width: 130rpx;
  height: 48rpx;
  background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  border-radius: 30rpx;
}

.copy-btn {
  width: 200rpx;
  height: 86rpx;
  background: linear-gradient(90deg, #ff855a 0%, #ff5110 100%);
  border-radius: 43rpx;
}

.bottom-view {
  height: 120rpx;
  padding: 18rpx 24rpx 16rpx 32rpx;
  background: #fff;
  box-shadow: 0rpx -6rpx 22rpx -10rpx rgb(147 147 147 / 15%);
}
</style>
