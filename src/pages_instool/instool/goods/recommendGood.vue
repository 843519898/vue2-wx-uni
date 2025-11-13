<template>
  <div class="page">
    <div class="goods-info">
      <div class="c333 fs28">{{ shopItem.title || '-' }}</div>
      <div class="c333 fs28 mt16">到手价：￥{{ formatPenny(shopItem.activity_price) }}</div>
      <div class="c333 fs28 mt16">佣金：{{ shopItem.activity_cos_ratio || '-' }}%</div>
      <div class="c333 fs28 mt16">店铺分：{{ shopItem.shop_score || '-' }}</div>
      <div class="line mt16"></div>
      <div class="flex justify-content-space-between mt24">
        <div>商品链接</div>
        <img
          v-show="!chainOpen"
          src="@cdn?81f0491eb953"
          style="width: 36rpx; height: 36rpx"
          @click="chainOpen = !chainOpen"
        />
        <img
          v-show="chainOpen"
          src="@cdn?54e8c4413438"
          style="width: 36rpx; height: 36rpx"
          @click="chainOpen = !chainOpen"
        />
      </div>
      <div class="mt16 link-box fs28 word-wrap-break-all" :class="chainOpen ? 'c333' : 'ccc'">{{ chain }}</div>
      <div class="flex justify-content-space-between mt24">
        <div>商品卖点</div>
        <img src="@cdn?9729cd0f8d76" style="width: 36rpx; height: 36rpx" @click="onClickSellPoint" />
      </div>
      <textarea
        v-model="sell_point"
        :disabled="!editSellPoint"
        class="mt16 link-box c666 fs28 word-wrap-break-all lh40"
        :focus="sell_point_focus"
        style="height: 156rpx"
        @foucs="sell_point_focus = true"
        @blur="sell_point_focus = false"
      />
      <div class="mt24 c333 fs28">戳{{ link }}一键添加橱窗</div>
      <div class="mt24 flex align-items-end">
        <img :src="shopItem.cover" class="br16" style="width: 240rpx; height: 240rpx" />
        <div
          class="save-pic-btn ml20 flex justify-content-center align-items-center cfff fs20"
          @click="onSaveImage"
        >
          保存图片
        </div>
      </div>
    </div>
    <div class="fixed bottom-view flex align-items-center safe-area-padding z999">
      <button class="flex align-items-center ml32 clear-btn" open-type="share">
        <img src="@cdn?72f3aeb15eb3" style="width: 38rpx; height: 38rpx" />
        <div class="c666 fs24 ml8">分享小程序</div>
      </button>
      <div class="flex align-items-center ml26" @click="copyInfo(chain)">
        <img src="@cdn?a31b6158d083" style="width: 38rpx; height: 38rpx" />
        <div class="c666 fs24 ml8">仅复制专属链接</div>
      </div>
      <div
        class="copy-btn flex justify-content-center align-items-center fs28 font-weight-500 ml74 mr24 cfff"
        @click="copyInfo(oneClickCopyInfo)"
      >
        一键复制
      </div>
    </div>
    <copy-instool-link-popup ref="copyInstoolLinkPopupRef"></copy-instool-link-popup>
  </div>
</template>

<script>
import { formatPenny, showToast } from '@/utils/tools'
import { followupRecord, getProductChain, getProductLinkV2 } from '@/services/module/instool/goods'
import { recordProductRecommend } from '@/services/module/data'
import {
  FROM_INDEX_TUIPIN_PRODUCT_RECOMMENDED,
  FROMINDEX_MINIPROGRAM_INSTOOL_GOOD_LIST
} from '@/utils/const/from-index'
import { SOURCE_MINIPROGRAM_INSTOOL_GOOD } from '@/utils/const/add-source'
import judgeEnv from '../../../../get-version-env'
import { mapActions, mapState } from 'vuex'
import { productIntro } from '@/services/module/product'
import { instool_channel } from '@/utils/const/channel_id'
import CopyInstoolLinkPopup from '../../components/copy-link-popup.vue'

export default {
  name: 'RecommendGood',
  components: { CopyInstoolLinkPopup },
  onLoad(e) {
    this.product_id = e.product_id
    this.author_id = JSON.parse(e.author_id)
    this.reason = JSON.parse(e.reason)
    this.source_position = e.source_position || ''
    this.shareFromIndex = e.from_index ?? FROM_INDEX_TUIPIN_PRODUCT_RECOMMENDED
    console.log('product_id', this.product_id, 'author_id', this.author_id, 'reason', this.reason)
    uni.$on('receiveParamsFromInstoolGoodsItem', (data) => {
      console.log('receiveParamsFromInstoolGoodsItem', data)
    })
    this.followUpRecord()
    this.getProductLink()
    this.getProductChain()
    this.getSellPoint()
  },
  data() {
    return {
      from_index: FROMINDEX_MINIPROGRAM_INSTOOL_GOOD_LIST,
      shareFromIndex: FROM_INDEX_TUIPIN_PRODUCT_RECOMMENDED,
      issuing_position: SOURCE_MINIPROGRAM_INSTOOL_GOOD,
      env_version: judgeEnv(),
      product_id: '',
      author_id: null,
      reason: null,
      chainOpen: false,
      chain:
        'https://haohuo.jinritemai.com/views/product/detail?id=3436872420043165863&ins_activity_param=LoJBL9Y&pick_source=2DNjsFK',
      editSellPoint: false,
      sell_point: '',
      link: '戳https://wxaurl.cn/dj7qCBQu7Bj 一键添加橱窗',
      sell_point_focus: false,
      source_position: ''
    }
  },
  computed: {
    ...mapState('share', ['shopItem', 'shopShareFunction']),
    oneClickCopyInfo() {
      return `【产品名称】${this.shopItem.title}
【到手价】￥${this.formatPenny(this.shopItem.activity_price)}
【佣金】${this.shopItem.activity_cos_ratio}%
【店铺分】${this.shopItem.shop_score}${
        this.chainOpen ? '\n【商品链接】' + this.chain + '\n（复制以上链接至抖音选品广场添加）' : ''
      }${this.sell_point ? '\n【商品卖点】' + this.sell_point : ''}
戳${this.link || '---'} 一键添加橱窗`
    }
  },
  watch: {
    sell_point_focus(n) {
      console.log('sell_point_focus', n)
    }
  },
  onShareAppMessage(res) {
    console.log('onShareAppMessage')

    console.log('shopItem', this.shopItem)
    this.getRecordProductRecommend()
    return this.shopShareFunction(this.shopItem, this.shareFromIndex, this.source_position, {
      channel_id: instool_channel
    })
  },
  methods: {
    formatPenny,
    ...mapActions('share', ['changeShareFlag', 'setShopItem']),
    onClickSellPoint() {
      this.editSellPoint = true
      this.sell_point_focus = true
    },
    copyInfo(str) {
      this.$refs.copyInstoolLinkPopupRef.onOpen(str)
      // uni.setClipboardData({
      //   data: str,
      //   success: function () {
      //     uni.showToast({ title: '已带您的专属信息，放心去分享吧', icon: 'none' })
      //   },
      //   fail: function () {
      //     uni.showToast({ title: '复制失败', icon: 'none' })
      //   }
      // })
    },
    async getSellPoint() {
      const {
        data: { data, errCode, errMsg }
      } = await productIntro({
        product_id: this.product_id
      })
      if (errCode !== 0) {
        showToast(errMsg)
        return
      }
      this.sell_point = data?.sell_point ?? ''
      console.log('getSellPoint', data)
    },
    async followUpRecord() {
      if (!this.author_id) return
      try {
        const {
          data: { data, code, message }
        } = await followupRecord({
          product_id: this.product_id,
          author_id: this.author_id,
          reason: this.reason
        })
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'error'
          })
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '达人跟进记录失败',
          icon: 'error'
        })
      }
    },
    async getProductLink() {
      try {
        const {
          data: { data, code, message }
        } = await getProductLinkV2({
          query: `product_id=${this.product_id}&from_index=${this.from_index}&issuing_position=${this.issuing_position}&channel_id=10042`,
          path: 'pagesA/goods/detail',
          // product_id: this.product_id,
          // from_index: this.from_index,
          // issuing_position: this.issuing_position,
          env_version: this.env_version
        })
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'error'
          })
          return
        }
        this.link = data
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      }
    },
    async getProductChain() {
      try {
        const {
          data: { data, code, message }
        } = await getProductChain({
          product_id: this.product_id,
          from_index: this.from_index,
          issuing_position: this.issuing_position
        })
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'error'
          })
          return
        }
        this.chain = data
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      }
    },
    async getRecordProductRecommend() {
      try {
        const {
          data: { data, code, message }
        } = await recordProductRecommend({
          product_id: this.product_id ?? '',
          author_id: this.author_id ?? ''
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
      } catch (e) {
        console.log(e)
        uni.showToast({ title: e, icon: 'error' })
      }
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
    }
  }
}
</script>

<style scoped lang="scss">
.page {
  .goods-info {
    min-height: 100vh;
    padding: 32rpx;

    .line {
      width: 686rpx;
      height: 1rpx;
      background: #ebebeb;
    }

    .link-box {
      width: 686rpx;
      padding: 20rpx;
      background: #f5f5f5;
      border-radius: 16rpx;
      box-sizing: border-box;
    }

    .save-pic-btn {
      width: 130rpx;
      height: 48rpx;
      background: #ff5110;
      border-radius: 36rpx;
    }
  }

  .bottom-view {
    bottom: 0;
    width: 750rpx;
    height: 122rpx;
    background: #fff;
    box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%);

    .copy-btn {
      width: 200rpx;
      height: 72rpx;
      background: #ff5110;
      border-radius: 36rpx;
    }
  }
}
</style>
