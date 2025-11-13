<template>
  <div class="min-h-100vh bg-#F5F5F5 p-24">
    <div class="bg-#fff p-30 flex rounded-24">
      <div class="w-128 h-128 rounded-20 flex-shrink-0">
        <img :src="pointsGoodsInfo.prize_cover" class="w-128 h-128 rounded-20" />
      </div>
      <div class="flex flex-direction-column justify-between ml-30">
        <div class="text-1A1A1A text-28 font-500">{{ pointsGoodsInfo.prize_title }}</div>
        <div class="flex items-center">
          <img src="@cdn?ac7015f8cd95" class="w-42 h-42" />
          <span class="text-#ff5628 text-28 font-500 ml-8">{{ pointsGoodsInfo.deduct_score }}</span>
        </div>
      </div>
    </div>
    <div class="bg-#fff pl-30 pr-30 rounded-24 mt-24">
      <div class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">兑奖日期</div>
        <div class="text-#333 text-28">{{ pointsGoodsInfo.created_at }}</div>
      </div>
      <div class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">商品类型</div>
        <div class="text-#333 text-28">{{ getTypeText }}</div>
      </div>
      <div v-if="pointsGoodsInfo.prize_type === 1" class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">会员有效期</div>
        <div class="text-#333 text-28">{{ pointsGoodsInfo.present_period }}</div>
      </div>
      <div v-if="pointsGoodsInfo.prize_type === 3" class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">素材地址</div>
        <div class="text-#FF5628 text-28" @click="openCopy(pointsGoodsInfo.link)">复制素材地址</div>
      </div>
      <div v-if="pointsGoodsInfo.prize_type === 4" class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">课程地址</div>
        <div class="text-#FF5628 text-28" @click="onCopyOpen()">打开课程</div>
      </div>
      <div v-if="pointsGoodsInfo.prize_type === 2" class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">物流状态</div>
        <div class="text-#333 text-28" :class="[pointsGoodsInfo.receive_status === 3 ? 'text-#00B42A' : '']">
          {{ getAddressText }}
        </div>
      </div>
      <div v-if="pointsGoodsInfo.prize_type === 2" class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">收货信息</div>
        <div class="text-#333 text-28 flex justify-between flex-1">
          {{ pointsGoodsInfo.receive_address || '暂无' }}
          <span v-if="!pointsGoodsInfo.receive_address" class="text-#FF5628" @click="onCode()"
            >联系客服完善收货信息</span
          >
        </div>
      </div>
      <div v-if="pointsGoodsInfo.prize_type === 2" class="flex items-center border-bottom-1 h-100">
        <div class="text-#999 text-28 w-200 flex-shrink-0">物流单号</div>
        <div class="text-#333 text-28">{{ pointsGoodsInfo.receive_order || '暂无' }}</div>
      </div>
    </div>
    <customer-service-popup ref="customerServicePopupRef"></customer-service-popup>
    <copy-Link-popup ref="copyLinkPopupRef"></copy-Link-popup>
  </div>
</template>
<script>
import { prizeOrderDetail } from '../services/module/points'
import { copyToClipboard } from '../utils/tools'
import CustomerServicePopup from '../components/common/customer-service-popup.vue'
import CopyLinkPopup from '@/components/dy-link/copy-link-popup.vue'

export default {
  components: { CopyLinkPopup, CustomerServicePopup },
  data() {
    return {
      uuid: '',
      pointsGoodsInfo: {}
    }
  },
  computed: {
    getTypeText() {
      const j = {
        1: '会员商品',
        2: '福利商品',
        3: '素材商品',
        4: '课程商品',
        5: '现金商品'
      }
      return j[this.pointsGoodsInfo?.prize_type]
    },
    getAddressText() {
      const j = {
        1: '未发货',
        2: '已发货',
        3: '已完成'
      }
      return j[this.pointsGoodsInfo?.receive_status]
    }
  },
  onLoad(options) {
    this.uuid = options?.uuid ?? ''
    this.getExchangeDetail()
  },
  methods: {
    async getExchangeDetail() {
      try {
        const {
          data: { data }
        } = await prizeOrderDetail({
          uuid: this.uuid
        })
        this.pointsGoodsInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    onCopyOpen() {
      this.$refs.copyLinkPopupRef.onOpen('https://nzxar.xetslk.com/s/4bypBa')
      // copyToClipboard(this.pointsGoodsInfo.link)
      // uni.navigateTo({
      //   url: '/pages/goods/commont-more',
      //   success: (msg) => {
      //     // 通过eventChannel向被打开页面传送数据
      //     msg.eventChannel.emit('acceptDataFromOpenerPage', {
      //       url: `${this.pointsGoodsInfo.link}`
      //     })
      //   }
      // })
    },
    onCode() {
      this.$refs.customerServicePopupRef.onOpen({
        title: '',
        img: require('@cdn?734e1239a6b0'),
        desc: '长按二维码联系专属微信客服'
      })
    },
    openCopy(e) {
      this.$refs.copyLinkPopupRef.onOpen(e)
    },
    copyToClipboard
  }
}
</script>

<style scoped lang="scss"></style>
