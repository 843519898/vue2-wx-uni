<template>
  <div class="box mb24" @click="onClickDetail(shopItem)">
    <div>
      <div class="flex pb24 border-b-2 border-b-solid border-b-#f1f1f1">
        <u--image
          :src="shopItem.cover | cdnImgResize(200)"
          width="180rpx"
          height="180rpx"
          :radius="10"
          class="flex-shrink-0"
        ></u--image>
        <div class="ml24 flex flex-direction-column justify-between flex-1">
          <div>
            <div class="ellipsis-1 fs32 font-weight-600 c333">{{ shopItem.title }}</div>
            <div class="c333 mt8">
              <span class="fs24 font-700">¥</span>
              <span class="ml4 font-600 fs28 num-font">{{ shopItem.activity_price / 100 }}</span>
            </div>
          </div>
          <div class="flex">
            <div class="item-label flex align-items-baseline fs24 pt4 pl12 pr12 pb4">
              {{ shopItem.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}
              <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs24']">
                {{ shopItem.jx_status === 2 ? shopItem.activity_cos_ratio : shopItem.cos_ratio }}%
              </span>
            </div>
            <div class="item-label flex align-items-baseline fs24 pt4 pl12 pr12 pb4 ml8">
              赚
              <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs24']">
                ¥{{ (shopItem.jx_status === 2 ? shopItem.activity_cos_fee : shopItem.cos_fee) / 100 }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="pt-24 flex items-center justify-between">
        <div class="flex-1">
          <div class="fs24 c666">30日销量</div>
          <div class="font-weight-600 c333 fs32 mt4">
            {{ shopItem.day30_volume > 0 ? getNumberShow(shopItem.day30_volume) : '-' }}
          </div>
          <div class="w-full h-66">
            <uni-ec-canvas
              v-if="hasPath(['info30_list'], shopItem)"
              ref="uni-ec-canvas"
              :force-use-old-canvas="forceUseOldCanvas"
              class="uni-ec-canvas"
              :canvas-id="'uni-ec-canvas'"
              :ec="setData(shopItem)"
              style="width: 100%; height: 66rpx"
            />
          </div>
        </div>
        <div class="flex-1 ml-20">
          <div class="fs24 c666">30日浏览量</div>
          <div class="font-weight-600 c333 fs32 mt4">
            {{ shopItem.day30_view > 0 ? getNumberShow(shopItem.day30_view) : '-' }}
          </div>
          <div class="w-full h-66">
            <uni-ec-canvas
              v-if="hasPath(['view30_list'], shopItem)"
              ref="uni-ec-canvas"
              :force-use-old-canvas="forceUseOldCanvas"
              class="uni-ec-canvas"
              :canvas-id="'uni-ec-canvas'"
              :ec="setDataView(shopItem)"
              style="width: 100%; height: 66rpx"
            />
          </div>
        </div>
        <div class="flex-1 ml-20">
          <div class="fs24 c666">30日日均达人</div>
          <div class="font-weight-600 c333 fs32 mt4">
            {{ shopItem.day30_kol > 0 ? getNumberShow(shopItem.day30_kol) : '-' }}
          </div>
          <div class="w-full h-66">
            <uni-ec-canvas
              v-if="hasPath(['kol30_list'], shopItem)"
              ref="uni-ec-canvas"
              :force-use-old-canvas="forceUseOldCanvas"
              class="uni-ec-canvas"
              :canvas-id="'uni-ec-canvas'"
              :ec="setDataKol(shopItem)"
              style="width: 100%; height: 66rpx"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="shopItem.recommend_tags && shopItem.recommend_tags.length"
      class="flex pt12 pb12"
      style="min-height: 50rpx"
      @click.stop="moreFlag = !moreFlag"
    >
      <div
        class="flex flex-1 fs20 cff5110 flex-flow-row-wrap overflow-hidden"
        :style="{
          minHeight: '50rpx',
          height: moreFlag ? 'auto' : '50rpx'
        }"
      >
        <div
          v-for="(item, index) in shopItem.recommend_tags"
          :key="index"
          class="br4 pt2 pb2 pl8 pr8 mt8 mr16 bgfff brand-box"
        >
          <div class="ellipsis-1">{{ item.tag_name }}</div>
        </div>
      </div>
      <image
        v-if="shopItem.recommend_tags.length > 2"
        :src="require('@cdn?dafb18bc34f1')"
        class="ml2 mt12 mr24"
        style="width: 20rpx; height: 20rpx; transition: 500ms ease"
        :style="{ transform: moreFlag ? 'rotate(180deg)' : '' }"
      />
    </div>
    <div class="c666 fs20 flex align-items-center">
      <span>所属招商：{{ shopItem.business_name || '无' }}</span>
      <span v-if="shopItem.recom_date_tag" class="ml16 c333 font-600">{{ shopItem.recom_date_tag }}</span>
    </div>
    <div class="flex justify-content-space-between align-items-center">
      <div v-if="shopItem.second_level" class="second_shop_box fs24">{{ shopItem.second_level }}</div>
      <div v-else></div>
      <div class="flex justify-content-space-between align-items-center">
        <div class="c333 lh60 add_box flex align-items-center justify-content-center" @click.stop="addPallet">
          添加货盘
        </div>
        <!--        <div-->
        <!--          v-else-->
        <!--          style="width: 166rpx; height: 72rpx; border: 2rpx solid rgb(189 189 189 / 50%)"-->
        <!--          class="br36 flex align-items-center justify-content-center opacity-40 font-weight-500 fs28 ccc"-->
        <!--          @click.stop="() => {}"-->
        <!--        >-->
        <!--          已添加-->
        <!--        </div>-->
        <div
          class="share_box"
          :loading="loading"
          :custom-style="{
            width: '166rpx',
            height: '72rpx',
            borderRadius: '43rpx',
            border: '1rpx solid #FF5110'
          }"
          @click.stop="onShare"
        >
          <div v-show="loading" class="flex justify-content-center align-items-center" style="height: 72rpx">
            <u-loading-icon color="#ff5110" size="20"></u-loading-icon>
          </div>
          <div v-show="!loading" class="flex justify-content-center align-items-center" style="height: 72rpx">
            <img src="@cdn?1737ffc9a030" style="width: 36rpx; height: 36rpx" />
            <div class="ml6 cff5110 fs24 relative" style="top: -1rpx">分享</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatPenny, getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { followupRecord, getProductChain, getProductLinkV2 } from '@/services/module/instool/goods'
import { addPalletCart } from '@/services/module/instool/pallet'
import { recordProductRecommend } from '@/services/module/data'
import { mapActions, mapMutations } from 'vuex'
import { hasPath, map } from 'ramda'
import echartOption from '@/pages_instool/components/line-chart-option'
import Vue from 'vue'
import { SOURCE_POSITION_WX_CARD_TO_DETAIL } from '@/utils/source-point/const'

const judgeEnv = require('../../../../get-version-env')

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'InstoolGoodsItem',
  components: {
    uniEcCanvas
  },
  props: {
    shopItem: {
      type: Object,
      default: () => ({})
    },
    from_index: {
      type: String,
      required: true
    },
    issuing_position: {
      type: String,
      required: true
    },
    author_id: {
      type: [String, null],
      default: null
    },
    amount_7_stat: {
      type: [String, null],
      default: null
    }
  },
  data() {
    return {
      moreFlag: false,
      loading: false,
      env_version: judgeEnv(),
      link: '',
      chain: ''
    }
  },
  onLoad() {
    console.log(this.confirmAddPallet)
  },
  computed: {
    product_id() {
      return this.shopItem.product_id
    },
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    }
  },
  methods: {
    ...mapActions('share', ['changeShareFlag', 'setShopItem']),
    ...mapMutations('pallet', ['ADD_PALLET_COUNT']),
    formatPenny,
    getNumberShow,
    hasPath,
    echartOption,
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    setDataView({ view30_list } = {}) {
      return echartOption(view30_list, undefined, 'view_num')
    },
    setDataKol({ kol30_list } = {}) {
      return echartOption(kol30_list, undefined, 'kol_num')
    },
    recommend_reason(shopItem) {
      if (!shopItem.recommend_tags) return '-'
      let str = ''
      shopItem.recommend_tags
        |> map((item) => {
          str += item.tag_name + ';'
        })
      if (!str.length) return '-'
      return str
    },
    addPallet() {
      this.$emit('addPallet', this.shopItem.product_id, this.shopItem)
    },
    async confirmAddPallet(pallet_id) {
      console.log('pallet_id', pallet_id)
      try {
        const {
          data: { data, code, message }
        } = await addPalletCart({
          product_id: this.product_id,
          pallet_fav_id: pallet_id + ''
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        if (pallet_id === 0) {
          this.ADD_PALLET_COUNT()
        }
        uni.showToast({ title: '添加成功', icon: 'success' })
        this.$emit('changePallet', true)
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '添加货盘失败',
          icon: 'error'
        })
      }
    },
    async followUpRecord() {
      if (!this.author_id) return
      try {
        const {
          data: { data, code, message }
        } = await followupRecord({
          product_id: this.product_id,
          author_id: this.author_id,
          reason: this.amount_7_stat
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
    onClickDetail({ product_id, cover }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: this.from_index,
          from_instool: true,
          issuing_position: this.issuing_position
        },
        {
          cover: cover ?? '',
          share_from_index: this.from_index
        }
      )
      this.followUpRecord()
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
    async onShare() {
      // this.loading = true
      // await Promise.all([
      //   this.followUpRecord(),
      //   this.getProductLink(),
      //   this.getProductChain(),
      //   this.getRecordProductRecommend()
      // ])
      // this.loading = false
      // this.$emit('onShare', this.shopItem, this.link, this.chain)
      /*
      *
      * product_id: this.product_id,
          author_id: this.author_id,
          reason: this.amount_7_stat
      * */
      this.setShopItem(this.shopItem)
      uni.navigateTo({
        url: `/pages_instool/instool/goods/recommendGood?product_id=${this.product_id}&author_id=${JSON.stringify(
          this.author_id
        )}&reason=${JSON.stringify(this.amount_7_stat)}&source_position=${SOURCE_POSITION_WX_CARD_TO_DETAIL}`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  padding: 24rpx;
  padding-bottom: 36rpx !important;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
  box-sizing: border-box;

  .type-top {
    background: rgb(254 182 125 / 10%);
    border-radius: 12rpx;
  }

  .item-label {
    color: #ff5628;
    background: rgb(255 95 95 / 8%);
    border-radius: 8rpx;
  }

  .item-no-label {
    color: #666;
    background: rgb(255 95 95 / 8%);
    border-radius: 8rpx;
  }

  .brand-box {
    display: flex;
    height: 30rpx;
    background: #fff;
    border: 1rpx solid #ff5110;
    justify-content: center;
    align-content: center;
  }

  .second_shop_box {
    padding: 6rpx 10rpx;
    color: #4e84ff;
    background: #ecf5ff;
    border-radius: 8rpx;
  }

  .share_box {
    display: flex;
    width: 166rpx;
    height: 72rpx;
    margin-left: 20rpx;
    background: #fff !important;
    border: 1rpx solid #ff5110;
    border-radius: 43rpx;
    align-items: center;
    justify-content: center;
  }

  .add_box {
    width: 166rpx;
    height: 72rpx;
    font-size: 24rpx;
    border: 2rpx solid #d1d1d1;
    border-radius: 43rpx;
  }
}
</style>
