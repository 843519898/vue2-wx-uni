<template>
  <view class="page-background-F5F5F5">
    <view class="pt24 pl24 pr24">
      <talent-detail :item="talentInfo" :contact-info="contactInfo" />
    </view>
    <view class="pt24 pl24 pr24 pb24">
      <carrying-preference ref="carryingPreference" :carry-info="carryInfo" :author_id="author_id" />
    </view>
    <view class="bg-f flex align-items-center" style="position: sticky; top: 0; z-index: 9999; height: 100rpx">
      <u-tabs
        :list="list"
        :scrollable="false"
        :current="current"
        :active-style="{ color: '#FF5110' }"
        :item-style="{ fontSize: '24rpx', height: '44px' }"
        line-color="#FF5110"
        @change="change"
      >
      </u-tabs>
    </view>
    <goods-recommend
      v-if="current === 0"
      ref="goodsRecommend"
      :author_id="author_id"
      :amount_7_stat="talentInfo.amount_7_stat"
    />
    <showcase v-if="current === 1" ref="showCase" :author_id="author_id" />
    <follow-info v-if="current === 2" ref="followInfo" :author_id="author_id" />
    <cart></cart>
  </view>
</template>

<script>
import { getAuthorCellGoodsPreferInfo, getAuthorList, getTalentContact } from '@/services/module/instool/talent'
import TalentDetail from '@/pages_instool/components/talent/talent-detail'
import CarryingPreference from '@/pages_instool/components/talent/carrying-preference'
import GoodsRecommend from '@/pages_instool/components/talent/goods-recommend'
import Showcase from '@/pages_instool/components/talent/showcase'
import FollowInfo from '@/pages_instool/components/talent/follow-info'
import Cart from '@/pages_instool/components/goods/instool-goods-cart'
import { mapState } from 'vuex'
import { FROMINDEX_INSTOOL } from '@/utils/const/from-index'

export default {
  name: 'Detail',
  components: { FollowInfo, Showcase, GoodsRecommend, CarryingPreference, TalentDetail, Cart },
  data() {
    return {
      author_id: '',
      talentInfo: {},
      contactInfo: {},
      carryInfo: {},
      current: 0,
      list: [
        {
          name: '推荐'
        },
        {
          name: '橱窗'
        },
        {
          name: '跟进'
        }
      ]
    }
  },
  computed: {
    ...mapState('share', ['shareFlag', 'shopShareFunction', 'normalShareFunction', 'shopItem'])
  },
  async onLoad(option) {
    this.author_id = option?.author_id
    await this.getApiList()
    await this.getContact()
    await this.getCarryInfo()
    this.$nextTick(() => {
      this.$refs?.goodsRecommend.getGoods()
    })
  },
  async onShow() {
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.isRefresh) {
      this.$refs?.goodsRecommend?.onReset()
      await this.getCarryInfo()
      prePage.data.isRefresh = false
    }
  },
  onReachBottom() {
    const { current } = this
    this.$refs[
      do {
        if (current === 0) {
          ;('goodsRecommend')
        } else if (current === 1) {
          ;('showCase')
        }
      }
    ]?.loadMore()
  },
  onShareAppMessage(res) {
    if (this.shareFlag === 'normal') {
      return this.normalShareFunction()
    } else if (this.shareFlag === 'shopShare') {
      console.log('shopItem', this.shopItem)
      return this.shopShareFunction(this.shopItem, FROMINDEX_INSTOOL)
    }
  },
  methods: {
    async getApiList() {
      try {
        const {
          data: {
            data: { list, page_info }
          }
        } = await getAuthorList({
          author_id: this.author_id
        })
        this.talentInfo = list[0]
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    },
    async getContact() {
      try {
        const {
          data: { data }
        } = await getTalentContact({
          author_id: this.talentInfo.author_id
        })
        this.contactInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    async getCarryInfo() {
      try {
        const {
          data: { data }
        } = await getAuthorCellGoodsPreferInfo({
          author_id: this.talentInfo.author_id
        })
        this.carryInfo = data
      } catch (e) {
        console.log(e)
      }
    },
    change({ index }) {
      this.current = index
      this.$nextTick(() => {
        if (index === 0) {
          this.$refs?.goodsRecommend.getGoods()
        } else if (index === 1) {
          this.$refs?.showCase.getShowCase()
        } else if (index === 2) {
          this.$refs?.followInfo.getFollowInfo()
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
