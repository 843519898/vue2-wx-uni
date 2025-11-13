<template>
  <div>
    <div class="bg-f pt16 pb16 pl24 pr24">
      <u-search
        v-model="keyword"
        placeholder="搜索您想要的商品类目"
        action-text="取消"
        :search-icon-size="16"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
        :animation="!showSearch"
        @focus="onFocusSearch"
        @change="onSearch"
        @custom="onCustomSearch"
      ></u-search>
    </div>
    <div v-if="showSearch && !keyword" style="min-height: 900rpx">
      <div v-if="historyList.length > 0" class="flex-between pt18 pl24 pr24">
        <div class="fs28 font-weight-500 c333">搜索历史</div>
        <div class="fs28 c999" @click="onClear">清除</div>
      </div>
      <div class="flex flex-flow-row-wrap pl24 pr8 pt24">
        <div
          v-for="(item, index) in historyList"
          :key="index"
          class="box c666 fs28 pt10 pb10 pl24 pr24 br30 mr16 mb16"
          @click="onHistroy(item)"
        >
          {{ getHistoryTake(item) }}
        </div>
      </div>
    </div>
    <div v-if="keyword && showSearch">
      <scroll-view :scroll-y="true" style="height: 900rpx">
        <div style="height: 24rpx; background: #f5f5f5"></div>
        <no-data-com v-if="categoryList.length === 0" title="暂无匹配类目"></no-data-com>
        <div
          v-for="(item, index) in categoryList"
          :key="index"
          class="fs28 c333 flex align-items-center pl24"
          style="height: 88rpx"
          @click="onClickList(item)"
        >
          <rich-text :nodes="getNodes(item)"></rich-text>
        </div>
      </scroll-view>
    </div>
  </div>
</template>

<script>
import { gls, rls, sls } from '@/utils/storage'
import { debounce } from '@/utils/tools'
import { searchFuzzyCategory } from '@/services/module/column'
import { take } from 'ramda'

export default {
  name: 'FiveCategorySearch',
  props: {
    showSearch: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      keyword: '',
      historyList: [],
      categoryList: []
    }
  },
  mounted() {
    this.historyList = gls('historyCategoryList') ?? []
  },
  methods: {
    onHistroy(item) {
      this.keyword = item
    },
    onClear() {
      this.historyList = []
      rls('historyCategoryList', this.historyList)
    },
    onFocusSearch() {
      this.$emit('onFocusSearch')
    },
    onCustomSearch() {
      this.$emit('onCustomSearch')
    },
    onSearch: debounce(async function () {
      if (!this.keyword) return
      try {
        this.historyList.unshift(this.keyword)
        this.historyList = [...new Set(this.historyList)]
        this.historyList = this.historyList |> take(10)
        sls('historyCategoryList', this.historyList)
        const {
          data: { data, errCode }
        } = await searchFuzzyCategory({
          keyword: this.keyword || '食品',
          deep: 2
        })
        this.categoryList = data
      } catch (e) {
        console.log(e)
      }
    }, 500),
    getNodes({ label_path }) {
      return label_path.replace(
        new RegExp(this.keyword || '食品', 'g'),
        `<span class="cff5628">${this.keyword || '食品'}</span>`
      )
    },
    onClickList(item) {
      console.log(item)
      this.keyword = ''
      this.categoryList = []
      this.$emit('onSearchCategory', item)
    },
    getHistoryTake(str) {
      return `${str.substring(0, 20)}${str.length > 20 ? '...' : ''}`
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  background: #ebebeb;
}
</style>
