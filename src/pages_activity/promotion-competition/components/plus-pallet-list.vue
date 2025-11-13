<template>
  <div class="px-30 mt-30">
    <div class="rounded-24 p-30" style="background: linear-gradient(180deg, #fff 0%, #ebebeb 13.04%)">
      <img class="w-440 h-80" src="@cdn?47f029db6ee9" alt="" />
      <div class="-mt-40 text-24 c-#999">晋级赛成员专属，带单享高额补贴</div>
      <div class="mt-32 grid grid-cols-2 gap-30 w-full">
        <div
          v-for="(item, index) in palletList"
          :key="index"
          class="flex flex-col w-300 rounded-b-24 overflow-hidden"
          @click="goDetail(item)"
        >
          <img
            style="border: 2rpx solid #f3f3f3"
            class="w-300 h-300 rounded-t-24 box-border"
            :src="item.cover"
            alt=""
          />
          <div class="px-16 pt-16 pb-28 rounded-b-24 bg-#fff">
            <div class="ellipsis-2 c-#111 text-24 font-500">{{ item.title }}</div>
            <div class="mt-16 c-#999 text-20">7日销量：{{ getNumberShow(item.day7_volume) }}</div>
            <div class="flex items-center">
              <div class="text-24 c-#FF5628">到手价</div>
              <div class="c-#FF5628 num-font">
                <span class="text-24">¥</span>
                <span class="text-32">{{ Math.round(item.activity_price * 100) / 10000 }}</span>
              </div>
            </div>
            <div class="mt-32 flex justify-between items-center">
              <div
                class="px-10 py-4 rounded-8 c-#FF5628 bg-#FFF6F3 h-40"
                style="line-height: 40rpx; border: 2rpx solid #fff2ed"
              >
                <div class="inline-flex justify-center items-center">
                  <span class="text-20">高佣</span>
                  <span class="text-32 num-font"
                    >{{ item.activity_cos_ratio }} <span class="text-18 num-font">%</span>
                  </span>
                </div>
              </div>
              <div
                class="w-136 h-56 flex-center c-#fff bg-#FF5628 rounded-36 font-600 text-24"
                @click.stop="addUser(item)"
              >
                加橱窗
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { getAdditionGoods } from '@/services/module/activity'
import { getNumberShow } from '../../../utils/tools'
import { cmmRoutes } from '@/routes'
import { SOURCE_PLUS_PALLET_ADD } from '@/utils/const/add-source'
import { FROM_INDEX_PLUS_DETAIL } from '@/utils/const/from-index'

export default {
  inject: ['promotionConfig'],
  data() {
    return {
      rewardsList: [
        { door: 'GMV>=15000', reward: '300元现金/投流券' },
        { door: 'GMV>=30000', reward: '500元现金/投流券' },
        { door: 'GMV>=50000', reward: '1000元现金/投流券' }
      ],
      palletList: []
    }
  },
  computed: {},
  mounted() {
    this.getList()
  },
  methods: {
    getNumberShow,
    goPlusGame() {
      uni.navigateTo({
        url: `/pages_activity/promotion-competition/plus`
      })
    },
    async getList() {
      const {
        data: { data, errMsg, errCode }
      } = await getAdditionGoods({ period: this.promotionConfig().period })
      this.palletList = data
    },
    goDetail(item) {
      cmmRoutes.nav2_goods_detail({
        product_id: item.product_id,
        from_index: FROM_INDEX_PLUS_DETAIL
      })
    },
    addUser(item) {
      this.$emit('addUser', item)
    }
  }
}
</script>
<style scoped lang="scss"></style>
