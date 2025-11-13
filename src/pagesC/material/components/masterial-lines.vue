<template>
  <div class="bg-f br24 overflow-hidden">
    <u-tabs
      :list="list"
      :scrollable="false"
      :current="current"
      :active-style="{ color: '#333333' }"
      :inactive-style="{ color: '#666666' }"
      line-height="10rpx"
      line-color="#FF5628"
      @change="change"
    ></u-tabs>
    <!--    评论热词-->
    <div v-if="current === 1" class="p20">
      <div
        v-if="hasPath(['hot_words_info'], videoInfo) ? videoInfo.hot_words_info.length === 0 : false"
        class="flex justify-content-center align-items-center flex-direction-column pt50"
      >
        <img src="@cdn?c27dc0fa4781" style="width: 200rpx; height: 200rpx" />
        <span class="mt32 fs32 font-weight-600 c333">暂无数据</span>
      </div>
      <div v-else class="grid grid-gap-20 grid-template-columns-3">
        <div
          v-for="(item, index) in videoInfo.hot_words_info"
          :key="index"
          class="br18 overflow-hidden flex align-items-center justify-content-center flex-direction-column"
          style="height: 112rpx; background: #fafafa"
          @click="onClickHotWord(item)"
        >
          <div class="c333 fs24">{{ item.keyword }}</div>
          <div class="c333 fs24">占比{{ item.ratio }}%</div>
        </div>
      </div>
      <div
        v-if="hasPath(['hot_words_info'], videoInfo) ? videoInfo.hot_words_info.length !== 0 : false"
        class="c999 fs24 mt40 mb20"
      >
        占比越多，越是流量话题，可作为选题方向
      </div>
    </div>
    <!--    用户评论-->
    <div v-if="current === 0">
      <div style="width: 100%; height: 2rpx; background: #f1f1f1"></div>
      <div class="flex justify-content-center mt20">
        <div class="all-button flex align-items-center justify-content-center" @click="onOpenAll">
          <span class="mr16 font-weight-600 c333 fs24">{{ hot_word ? hot_word : '全部' }}</span>
          <u-icon name="arrow-right" size="14rpx" color="#333333"></u-icon>
        </div>
      </div>
      <scroll-view style="height: 808rpx" scroll-y @scrolltolower="onLinesMore">
        <no-data-com v-if="commentList.length === 0" title="暂无评论"></no-data-com>
        <div v-for="(item, index) in commentList" v-else :key="index" class="pl24 pr24">
          <div class="flex justify-content-space-between">
            <div class="flex-1" style="width: 0">
              <text-more :text="hotWordText(item.text)" :index="index" />
            </div>
            <div class="flex pt36 pb36 justify-content-end" style="max-width: 120rpx; min-width: 120rpx">
              <img src="@cdn?b7a19838d19d" style="width: 32rpx; height: 32rpx" class="mt4" />
              <span class="ml16 fs28 c333">{{ item.digg_count }}</span>
            </div>
          </div>
          <div style="height: 2rpx; background: #f1f1f1"></div>
        </div>
      </scroll-view>
    </div>
    <picker-com
      ref="pickerComRef"
      title="请选择热词"
      :data="pickData"
      key-name="keyword"
      key-param="keyword"
      :select-id="hot_word"
      reset-on-open
      @select="selectItem"
    ></picker-com>
  </div>
</template>

<script>
import PickerCom from '../../components/common/picker-com.vue'
import { getVideoDetailBanner } from '../../../services/module/video'
import { concat, hasPath } from 'ramda'
import TextMore from './text-more'

export default {
  name: 'MasterialLines',
  components: { TextMore, PickerCom },
  props: {
    videoInfo: {
      type: Object,
      default: () => {}
    },
    aweme_id: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      current: 0,
      list: [
        {
          name: `用户评论`
        },
        {
          name: '评论热词'
        }
      ],
      commentList: [],
      page_info: {
        page: 1,
        size: 10,
        total: 0
      },
      commentAllList: [],
      hot_word: '',
      pickData: []
    }
  },
  watch: {
    videoInfo(newVal, oldVal) {
      this.getCommentApi()
      this.pickData = [
        {
          keyword: '全部'
        },
        ...newVal.hot_words_info
      ]
    }
  },
  methods: {
    hasPath,
    change({ index }) {
      this.current = index
    },
    async getCommentApi() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getVideoDetailBanner({
          aweme_id: this.aweme_id,
          hot_word: this.hot_word
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.commentAllList = data
        this.page_info.total = data.length
        this.commentList = this.commentAllList.splice(0, 10)
      } catch (e) {
        console.log(e)
      }
    },
    onLinesMore() {
      if (this.page_info.page * this.page_info.size >= this.page_info.total) {
        return
      }
      this.page_info.page++
      this.commentList = this.commentAllList.splice(0, this.page_info.size) |> concat(this.commentList)
    },
    onOpenAll() {
      this.$refs.pickerComRef.onOpen()
    },
    selectItem(id) {
      this.hot_word = id == '全部' ? '' : id
      this.onReset()
      this.getCommentApi()
    },
    onReset() {
      this.commentList = []
      this.commentAllList = []
      this.page_info = {
        page: 1,
        size: 10,
        total: 0
      }
    },
    hotWordText(text) {
      if (!this.hot_word) {
        return `<span class="ellipsis-1">${text}</span>`
      }
      return `<span class="ellipsis-1">${text.replace(
        new RegExp(this.hot_word),
        `<span class="cff5628">${this.hot_word}</span>`
      )}</span>`
    },
    onClickHotWord(item) {
      this.current = 0
      this.hot_word = item.keyword
      this.onReset()
      this.getCommentApi()
    }
  }
}
</script>

<style lang="scss" scoped>
.all-button {
  width: 140rpx;
  height: 60rpx;
  border: 2rpx solid rgb(189 189 189 / 40%);
  border-radius: 36rpx;
}
</style>
