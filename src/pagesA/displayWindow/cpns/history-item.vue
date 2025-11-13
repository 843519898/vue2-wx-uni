<template>
  <div>
    <div v-for="(item, index) in historyList" :key="index" class="mb-24 rounded-20 bg-#FFF p-30">
      <div class="flex">
        <img :src="item.avatar | cdnImgResize(40)" class="h-80 w-80 flex-shrink-0 rounded-50%" />
        <div class="ml-20 flex-1">
          <div class="text-28 text-#1D2129">{{ item.nickname }}</div>
          <div class="mt-4 flex items-center">
            <span class="text-24 text-#86909C">{{ formatTime(item.create_time * 1000) }}</span>
            <span class="ml-16 text-24 text-#4E5969"
              >{{ item.type === 1 ? '手动' : '自动' }}升佣{{ item.product_list.length }}件商品</span
            >
          </div>
          <div class="mt-20 h-1 bg-#E5E6EB"></div>
          <div v-for="(t, i) in item.goodsGroup" :key="i" class="mt-20">
            <div class="flex" @click="onClickLeft(t)">
              <div
                v-if="t.isOpenGoods"
                class="h-64 w-64 flex flex-shrink-0 cursor-pointer items-center justify-center rounded-8 bg-#F2F3F5"
              >
                <img src="@cdn?79b94ea03996" class="h-32 w-32" />
              </div>
              <div
                v-else
                class="h-64 w-64 flex flex-shrink-0 cursor-pointer items-center justify-center rounded-4 bg-#F2F3F5"
              >
                <img src="@cdn?accca4485a8a" class="h-32 w-32" />
              </div>
              <div class="flex-1">
                <div class="flex flex-1 justify-between h-64">
                  <div class="flex">
                    <div
                      v-for="(f, p) in take(2)(t.list)"
                      :key="p"
                      class="ml-16 cursor-pointer"
                      @click.stop="onGoodsDetail(f)"
                    >
                      <img :src="f.product_image | cdnImgResize(40)" class="h-64 w-64 rounded-2" />
                    </div>
                    <div v-if="t.list.length > 2" class="relative ml-16 h-64 w-64">
                      <img :src="t.list[2].product_image" class="relative z-1 h-64 w-64 rounded-4" />
                      <div
                        class="absolute bottom-0 left-0 right-0 top-0 z-10 flex items-center justify-center rounded-4 bg-slate-950/[0.65]"
                      >
                        <img src="@cdn?4ff1525f24ce" class="h-32 w-32" />
                      </div>
                    </div>
                    <div class="ml-16 flex items-center text-20 text-#86909C">共{{ t.list.length }}款</div>
                  </div>
                  <div class="flex cursor-pointer items-center" @click.stop="onCopy(t)">
                    <img src="@cdn?fcd7c9429a7a" class="h-24 w-24" />
                    <span class="ml-8 text-24 text-primary">高佣链接</span>
                  </div>
                </div>
                <div v-if="t.isOpenGoods" class="pl-16 pt-20">
                  <div
                    v-for="(a, b) in t.list"
                    :key="b"
                    class="mb-30 flex cursor-pointer"
                    @click.stop="onGoodsDetail(a)"
                  >
                    <img :src="a.product_image | cdnImgResize(50)" class="h-64 w-64 flex-shrink-0 rounded-4" />
                    <div class="ml-16 flex flex-1 flex-col">
                      <div class="ellipsis-1 text-24 text-#1D2129 line-height-none">
                        {{ a.product_title }}
                      </div>
                      <div class="flex items-center mt-8">
                        <div
                          class="flex items-center h-32 border-1 border-#FFD9CC rounded-4 border-solid from-[#FFEFEA] to-[#FFF8F5] bg-gradient-to-r pl-8 pr-8 text-20 text-primary"
                        >
                          <span>蝉选高佣</span>
                          <span class="num-font ml-4">{{ getNumberFloorShow(a.new_cos_ratio) }}%</span>
                        </div>
                        <span class="ml-16 text-20 text-#86909C"
                          >原{{ a.orginal_cos_ratio ? getNumberFloorShow(a.orginal_cos_ratio) : '-' }}%</span
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <u-loadmore
      v-if="loadStatus !== 'nomore'"
      :status="loadStatus"
      icon-color="#FF5628"
      @loadmore="loadMore"
    ></u-loadmore>
    <div v-if="historyList.length !== 0" class="flex justify-center text-#86909C text-24 pb-30 mt-10">
      {{ dateBottomText }}
    </div>
  </div>
</template>
<script>
import { formatTime, getNumberFloorShow } from '@/utils/tools'
import { join, pluck, take, map, splitEvery, concat } from 'ramda'
import { getStoreChangeList } from '../../../services/module/store'
import { cmmRoutes } from '@/routes'
import { lastNDay } from '@/utils/date'
import { INDEX_1201 } from '../../../utils/const/from-index'

export default {
  name: 'HistoryItem',
  props: {
    dyID: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      historyList: [],
      page_info: {
        page: 1,
        size: 10
      },
      splitNumber: 30,
      loadStatus: 'loading'
    }
  },
  computed: {
    dateBottomText() {
      return `仅支持查看${lastNDay(3, true, false, 'YYYY.MM.DD')[0]}-${
        lastNDay(3, true, false, 'YYYY.MM.DD')[1]
      }（近3天）的升佣记录`
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.getHistoryList()
    })
  },
  methods: {
    formatTime,
    getNumberFloorShow,
    take,
    onResetList() {
      this.historyList = []
      this.page_info = {
        page: 1,
        size: 10
      }
      this.getHistoryList()
    },
    async getHistoryList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getStoreChangeList({
          author_id: this?.dyID ?? '',
          ...this.page_info
        })
        const list =
          data?.list
          |> map((item, index) => {
            const arr = item.product_list |> splitEvery(this.splitNumber)
            item['goodsGroup'] = []
            arr.forEach((t, i) => {
              item['goodsGroup'].push({
                list: t,
                isOpenGoods: false
              })
            })
            return item
          })
        this.historyList = list |> concat(this.historyList)
        this.page_info = data?.page_info
        this.splitNumber = data?.size
        this.$emit('emitDataFunc', this.historyList)
      } catch (e) {
        console.log(e)
      } finally {
        if (this.historyList.length >= this.page_info.total_count) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.$emit('emitLoadFunc', this.loadStatus)
        this.page_info.page++
      }
    },
    onClickLeft(t) {
      t['isOpenGoods'] = !t['isOpenGoods']
      this.$forceUpdate()
    },
    onReset() {
      this.historyList = []
      this.page_info = {
        page: 1,
        size: 10
      }
      this.getHistoryList()
    },
    onGoodsDetail(item) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: INDEX_1201
        },
        {
          cover: item?.cover ?? ''
        }
      )
    },
    onCopy(t) {
      console.log(t)
      // copyToClip()
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(t.list |> pluck('cx_activity_url') |> join(',')),
          envVersion: require('@/../get-version-env')(),
          complete: () => {
            uni.hideLoading()
          }
        })
      } catch (e) {
        console.log(e)
      }
    },
    loadMore() {
      if (!this.page_info || this.loadStatus === 'loading') return
      if (this.historyList.length >= this.page_info.total_count) return
      this.getHistoryList()
    }
  }
}
</script>
<style scoped lang="scss"></style>
