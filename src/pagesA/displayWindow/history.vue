<template>
  <div class="bg-#F8F9FA min-h-100vh">
    <mescroll-body
      ref="mescrollRef"
      class="mescroll-body bg-[#F8F9FA] relative z-99"
      sticky
      form-page="/pagesA/displayWindow/history"
      :up="{ use: false, toTop: { src: '' } }"
      :down="{ auto: false, bgColor: '#F8F9FA' }"
      @down="downCallback"
    >
      <div>
        <!--        <div-->
        <!--          class="pt-22 pb-22 pl-32 pr-32 border-#FFD5CA border-1 border-solid rounded-20 flex justify-between ml-20 mt-20 mr-20"-->
        <!--          style="background: linear-gradient(70.55deg, #ffe0d7 11.3%, #fff5f4 99.84%)"-->
        <!--          @click="onJump"-->
        <!--        >-->
        <!--          <div class="text-primary text-28">如何快速同步升佣后的链接<br />到抖音直播中控台？</div>-->
        <!--          <div class="flex items-center flex-shrink-0">-->
        <!--            <span class="text-primary text-28">教程</span>-->
        <!--            <img src="@cdn?f5f2d3b5ad61" class="w-28 h-28 ml-6" />-->
        <!--          </div>-->
        <!--        </div>-->
        <div
          v-if="historyList.length === 0 && loadStatus !== 'loading'"
          class="flex flex-col items-center pt-120 text-#86909C text-28"
        >
          <img src="@cdn?2b9ecbcf05f2" class="w-200 h-200" />
          <div class="mt-24">{{ dateBottomText }}</div>
          <div>暂无升佣记录</div>
        </div>
        <div
          v-else
          class="rounded-t-40 mt-20 pl-20 pr-20 pt-30"
          style="background: linear-gradient(180deg, #fff 0%, #f8f9fa 186rpx, #f8f9fa 100%)"
        >
          <div class="flex items-center" @click="onSelectDou">
            <img
              :src="avatarComputed ? avatarComputed : require('@cdn?3ec86a10ae4f')"
              class="w-48 h-48 rounded-50%"
            />
            <span class="text-#333333 text-32 font-500 ml-14">{{ douText }}</span>
            <img src="@cdn?fdd56886375b" class="w-32 h-32 ml-14" />
          </div>
          <div class="pt-30">
            <history-item
              ref="historyItemRef"
              :dy-i-d="author_id"
              @emitDataFunc="emitDataFunc"
              @emitLoadFunc="emitLoadFunc"
            ></history-item>
          </div>
        </div>
      </div>
      <picker-com
        ref="pickerComRef"
        title="请选择抖音号"
        :data="dyList"
        :select-id="author_id"
        key-param="author_id"
        key-name="nickname"
        @select="selectItem"
      ></picker-com>
    </mescroll-body>
  </div>
</template>
<script>
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import { lastNDay } from '@/utils/date'
import HistoryItem from './cpns/history-item.vue'
import PickerCom from '../components/common/picker-com.vue'
import { getStoreAuthorList } from '@/services/module/store'
import { find, propEq, prop } from 'ramda'
import { isRelease } from '@/utils/env'

export default {
  components: { PickerCom, HistoryItem, MescrollBody },
  mixins: [MescrollMixin],
  data() {
    return {
      historyList: [],
      loadStatus: 'loading',
      dyList: [],
      author_id: '',
      isRelease
    }
  },
  computed: {
    dateBottomText() {
      return `${lastNDay(3, true, false, 'YYYY.MM.DD')[0]}-${lastNDay(3, true, false, 'YYYY.MM.DD')[1]}（近3天）`
    },
    douText() {
      const obj = this.dyList |> find(propEq('author_id', this.author_id))
      return obj?.nickname
    },
    avatarComputed() {
      const obj = (this.dyList |> find(propEq('author_id', this.author_id))) ?? {}
      return obj?.avatar ?? ''
    }
  },
  onLoad() {
    this.getDyList()
  },
  async onPullDownRefresh() {
    await this.onResetList()
    uni.stopPullDownRefresh()
  },
  onReachBottom() {
    this.$refs.historyItemRef?.loadMore()
  },
  methods: {
    onJump() {
      uni.navigateTo({
        url: `/pagesA/displayWindow/course`
      })
    },
    onResetList() {
      // this.author_id = ''
      // this.getDyList()
      // this.$refs.historyItemRef.onResetList()
    },
    downCallback() {
      this.mescroll.endSuccess()
    },
    onSelectDou() {
      this.$refs.pickerComRef.onOpen()
    },
    async getDyList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getStoreAuthorList()
        this.dyList = [
          {
            author_id: '',
            avatar: '',
            nickname: isRelease ? '全部抖音号' : ''
          },
          ...data?.list
        ]
      } catch (e) {
        console.log(e)
      }
    },
    selectItem(author_id) {
      this.author_id = author_id
      this.$nextTick(() => {
        this.$refs.historyItemRef?.onReset()
      })
    },
    emitDataFunc(historyList) {
      this.historyList = historyList ?? []
    },
    emitLoadFunc(loadStatus) {
      this.loadStatus = loadStatus
    }
  }
}
</script>

<style scoped lang="scss"></style>
