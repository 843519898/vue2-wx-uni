<template>
  <div class="min-h-screen bg-#F8F9FA">
    <div class="box-sizing-border-box overflow-hidden px-44 py-28 box-border bg-#fff relative rounded-b-26">
      <img src="@cdn?d919db4a0fe5" class="w-200 h-176 absolute top-0 -right-20" />
      <div class="flex items-center bg-#fff5d6 py-12 px-20 rounded-16 w-274">
        <img src="@cdn?6af8f3c1b53e" class="w-42 h-42" />
        <div class="c996734 fs24 ml-16">{{ dataInfo.title }}</div>
      </div>
      <div class="flex mt-24">
        <div class="fs24 c999 mr-20">类型</div>
        <div class="flex-1 fs24 c666 ellipsis">{{ msgTypeTitle }}</div>
      </div>
      <div class="flex mt-20">
        <div class="fs24 c999 mr-20">时间</div>
        <div class="fs24 c666">{{ dataInfo.push_time }}</div>
      </div>
      <div class="flex mt-20">
        <div class="fs24 c999 mr-20">详情</div>
        <div class="flex-1 fs24 c666 whitespace-pre-line">{{ dataInfo.content }}</div>
      </div>
    </div>
    <div class="px-20 box-border">
      <div class="px-4 py-20 flex-between">
        <div class="font-500 fs28">关联商品（{{ dataInfo.product_count }}）</div>
        <div v-if="!selectAuthorInfo.author_id" class="fs28 c666 flex items-center" @click="onOpenDYPopup">
          全部抖音号<img src="@cdn?10a6c340f23e" class="w-14 h-8 ml-4" />
        </div>
        <div v-else class="fs28 c666 max-w-[50%] flex ml-24 flex items-center" @click="onOpenDYPopup">
          <span v-if="dataInfo.author_list.length === 1">抖音号</span>
          <span class="c333 ml-10 flex-1 ellipsis-1">{{ selectAuthorInfo.nickname }}</span>
          <img v-if="dataInfo.author_list.length > 1" src="@cdn?10a6c340f23e" class="w-14 h-8 ml-4" />
        </div>
      </div>
      <div v-if="productList.length === 0">
        <div v-if="loadStatus === 'loading'" class="flex justify-content-center pt50">
          <img src="@cdn?d4fd17f38179" style="width: 300rpx; height: 300rpx" />
        </div>
        <div v-else>
          <no-data-com title="暂无数据" />
        </div>
      </div>
      <div>
        <div v-for="(item, index) in productList" :key="index">
          <goods-cell
            :item="item"
            :index="index"
            :msg-type="dataInfo.msg_type"
            :is-goods-type="isGoodsType"
            :list-length="productList.length"
            @onCopyLive="onCopyLive"
          />
        </div>
      </div>
    </div>
    <div v-if="productList.length && loadStatus === 'nomore'" class="w-full py-60 box-border flex-center">
      <div class="w-100 h-1 bg-#999"></div>
      <div class="px-22 c999 fs24">到底了</div>
      <div class="w-100 h-1 bg-#999"></div>
    </div>
    <div class="h-144"></div>
    <div class="bottom-button safe-area-padding">
      <div class="w-full py-10 px-30 box-border flex-between">
        <div class="flex items-center">
          <u-button open-type="share" :custom-style="linkStyle">
            <img src="@cdn?2092e81c172b" class="w-38 h-38" />
            <div class="fs20 c333 mt-4">分享</div>
          </u-button>
          <div class="flex flex-col ml-64" @click="copyGoodsInfo">
            <img src="@cdn?590ff8aeb21f" class="w-38 h-38" />
            <div class="fs20 c333 mt-4">复制</div>
          </div>
        </div>
        <!--        <div v-if="isGoodsType" class="flex flex-col" @click="openService">-->
        <!--          <img src="@cdn?1a49be50cc8f" class="w-38 h-38" />-->
        <!--          <div class="fs20 c333 mt-4">客服</div>-->
        <!--        </div>-->
        <div class="flex items-center">
          <div
            v-if="isGoodsType"
            class="w-252 h-80 bg-#ff5628 flex-center font-500 fs28 cfff rounded-40 ml-16"
            @click="goGoodsPage"
          >
            找更多高佣
          </div>
          <div
            v-else
            class="w-252 h-80 bg-#ff5628 flex-center font-500 fs28 cfff rounded-40 ml-16"
            @click="openService"
          >
            联系客服
          </div>
        </div>
      </div>
    </div>
    <dy-account-popup ref="dyAccountPopupRef" :dy-list="dataInfo.author_list" @select="selectSuccess" />
    <service-popup ref="servicePopupRef" />
    <copy-Link-popup ref="copyLinkPopupRef"></copy-Link-popup>
    <submit-showcase-popup ref="submitShowcasePopupRef"></submit-showcase-popup>
    <copy-live-popup ref="copyLivePopupRef"></copy-live-popup>
  </div>
</template>

<script>
import GoodsCell from './components/goods-cell.vue'
import DyAccountPopup from './components/dy-account-popup.vue'
import ServicePopup from './components/service-popup.vue'
import { monitorDetail } from '@/services/module/product'
import { copyToClipboard } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '@/common/event'
import CopyLinkPopup from '../../components/dy-link/copy-link-popup.vue'
import SubmitShowcasePopup from './components/submit-showcase-popup.vue'
import CopyLivePopup from './components/copy-live-popup.vue'

export default {
  components: { CopyLivePopup, SubmitShowcasePopup, CopyLinkPopup, GoodsCell, DyAccountPopup, ServicePopup },
  data() {
    return {
      noticeId: '',
      dataInfo: {
        product_list: [],
        author_list: [],
        product_count: 0
      },
      productList: [],
      msgTypeTitle: '',
      isGoodsType: false,
      selectAuthorInfo: {
        author_id: '',
        nickname: ''
      },
      pageInfo: {
        page: 1,
        size: 10
      },
      loadStatus: 'loadmore',
      msgList: [
        { type: 1, msg: '商品佣金下调', isGood: false },
        { type: 2, msg: '商品佣金上调', isGood: true },
        { type: 3, msg: '商品已被下架', isGood: false },
        { type: 4, msg: '活动到期', isGood: false },
        { type: 5, msg: '商品推广关闭', isGood: false },
        { type: 6, msg: '百应审核失败', isGood: false },
        { type: 7, msg: '商品恢复上架', isGood: true },
        { type: 8, msg: '商品推广恢复', isGood: true },
        { type: 9, msg: '推广活动已续期', isGood: true }
      ],
      linkStyle: {
        border: 'none',
        dsiplay: 'flex',
        'flex-direction': 'column',
        padding: '0',
        margin: '0',
        width: 'fit-content'
      },
      title_type: 0
    }
  },
  onShareAppMessage() {
    reportWxEvent('notificationdetails_click_share')
    trackEvent('Notificationdetails', 'Click', 'share')
    return {
      title: '通知详情',
      path: `pagesB/notice/index?id=${this.noticeId}`
    }
  },
  onReachBottom() {
    if (this.loadStatus === 'loading' || this.loadStatus === 'nomore') return
    if (this.pageInfo.page * this.pageInfo.size >= this.dataInfo.product_count) {
      return
    }
    this.pageInfo.page++
    this.getMonitorDetail()
  },
  onLoad(option) {
    reportWxEvent('notificationdetails_view_')
    trackEvent('Notificationdetails', 'View')
    this.noticeId = option?.id || ''
    this.title_type = option?.title_type - 0 || 0
    this.getMonitorDetail()
  },
  onShow() {
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.backSuccessInfo) {
      this.getMonitorDetail()
      prePage.data.backSuccessInfo = false
    }
  },
  onUnload() {
    reportWxEvent('notificationdetails_click_returntohomepage')
    trackEvent('Notificationdetails', 'Click', 'Returntohomepage')
  },
  methods: {
    onCopyLive(item) {
      this.$refs.copyLivePopupRef.onOpen(item?.title)
    },
    async getMonitorDetail() {
      this.loadStatus = 'loading'
      const {
        data: { data, code, errMsg }
      } = await monitorDetail({
        id: this.noticeId,
        author_id: this.selectAuthorInfo.author_id,
        title_type: this.title_type,
        ...this.pageInfo
      })
      if (code !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      this.dataInfo = data ?? {}
      this.productList = [...this.productList, ...this.dataInfo.product_list]
      // this.dataInfo.author_list = [{ author_id: '1', nickname: '全部' }, ...this.dataInfo.author_list]
      // this.dataInfo.product_list = [...this.dataInfo.product_list, ...this.dataInfo.product_list]
      // this.dataInfo.msg_type = 2
      const tempObj = this.msgList.filter((item) => item.type === data.msg_type)[0]
      this.msgTypeTitle = tempObj.msg
      this.isGoodsType = tempObj.isGood
      if (this.dataInfo.author_list.length === 1) {
        this.selectAuthorInfo = this.dataInfo.author_list[0]
      }
      if (this.pageInfo.page * this.pageInfo.size >= data.product_count) {
        this.loadStatus = 'nomore'
      } else {
        this.loadStatus = 'loadmore'
      }
    },
    onReset() {
      this.pageInfo = {
        page: 1,
        size: 10
      }
      this.productList = []
      this.getMonitorDetail()
    },
    onOpenDYPopup() {
      if (this.dataInfo.author_list.length === 1) return
      this.$refs.dyAccountPopupRef.onOpen(this.selectAuthorInfo)
    },
    selectSuccess(info) {
      this.selectAuthorInfo = info
      this.onReset()
    },
    openService() {
      reportWxEvent('notificationdetails_click_contactcustomerservice')
      trackEvent('Notificationdetails', 'Click', 'Contactcustomerservice')
      this.$refs.servicePopupRef.onOpen()
    },
    goGoodsPage() {
      reportWxEvent('notificationdetails_click_findmorehighservants')
      trackEvent('Notificationdetails', 'Click', 'Findmorehighservants')
      uni.navigateTo({
        url: `/pagesC/selectGoods/index`
      })
    },
    copyGoodsInfo() {
      reportWxEvent('notificationdetails_click_copyproductinformation')
      trackEvent('Notificationdetails', 'Click', 'Copyproductinformation')
      const textHead = `异常类型：${this.msgTypeTitle}\n异常时间：${this.dataInfo.push_time}`
      const onlyObj = this.productList[0]
      let textFoot = ''
      if (this.dataInfo.msg_type === 1) {
        textFoot = `\n\n异常商品ID：${onlyObj.product_id_string}\n当前蝉选高佣${onlyObj.new_cos_ratio}%(原佣金${
          onlyObj.original_cos_ratio
        }%，下调${onlyObj.original_cos_ratio - onlyObj.new_cos_ratio}%)`
      } else if (this.dataInfo.msg_type === 2) {
        this.productList.forEach((item, index) => {
          textFoot =
            textFoot +
            `\n\n异常商品ID${index + 1}:${item.product_id_string}\n当前蝉选高佣${item.new_cos_ratio}%(原佣金${
              item.original_cos_ratio
            }%，上调${item.new_cos_ratio - item.original_cos_ratio}%)`
        })
      } else if ([3, 5].includes(this.dataInfo.msg_type)) {
        textFoot = `\n\n异常商品ID：${onlyObj.product_id_string}`
      } else if ([4, 6].includes(this.dataInfo.msg_type)) {
        textFoot = `\n\n异常商品ID：${onlyObj.product_id_string}\n当前公开佣金${onlyObj.new_cos_ratio}%(原佣金${
          onlyObj.original_cos_ratio
        }%，下调${onlyObj.original_cos_ratio - onlyObj.new_cos_ratio}%)`
      } else if ([7, 8, 9].includes(this.dataInfo.msg_type)) {
        this.productList.forEach((item, index) => {
          textFoot =
            textFoot +
            `\n\n商品ID_${index + 1}：${item.product_id_string}\n当前蝉选高佣/公开佣金${item.new_cos_ratio}%`
        })
      }
      // copyToClipboard(textHead + textFoot)
      this.$refs.copyLinkPopupRef.onOpen(textHead + textFoot)
    }
  }
}
</script>

<style scoped lang="scss">
.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);
}
</style>
