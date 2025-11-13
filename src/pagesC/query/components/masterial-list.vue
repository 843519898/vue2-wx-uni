<template>
  <div>
    <div
      class="ui-dropdown"
      style="position: sticky; z-index: 9999; background: linear-gradient(180deg, #fcfcfc 0%, #f5f5f5 100%)"
      :style="{ top: topHeight }"
    >
      <div class="flex pt32 pb32">
        <div class="flex-1 flex justify-content-center align-items-center" @click="onClickItem(1)">
          <div class="fs24 c333 mr8">{{ value1 }}</div>
          <img v-if="!open1" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
          <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
        </div>
        <div class="flex-1 flex justify-content-center align-items-center" @click="onClickItem(2)">
          <div class="fs24 c333 mr8">{{ value2 }}</div>
          <img v-if="!open2" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
          <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
        </div>
      </div>
    </div>
    <no-data-com
      v-if="loadStatus !== 'loading' && list.length === 0 && likeList.length === 0"
      title="暂无素材"
    ></no-data-com>
    <template v-else>
      <div v-for="(item, index) in list" :key="index">
        <div
          v-if="item.type === 'likeMasterial'"
          class="br24 ml24 mr24 mb24"
          style="background: #ff5628"
          @click.stop="onClickLike"
        >
          <img src="@cdn?cbb4f4fe6692" style="width: 656rpx; height: 200rpx" />
        </div>
        <masterial-item v-else :item="item"></masterial-item>
      </div>
      <u-loadmore
        v-if="!showLike"
        :margin-top="24"
        :status="loadStatus"
        icon-color="#FF7752"
        @loadmore="onMoreList"
      ></u-loadmore>
      <div v-if="showLike">
        <div v-if="likeList.length !== 0" class="pl24 c333 pb24 fs28 font-weight-600">相似素材</div>
        <masterial-item v-for="(item, index) in likeList" :key="index" :item="item"></masterial-item>
        <u-loadmore
          :margin-top="24"
          :status="loadLikeStatus"
          icon-color="#FF7752"
          @loadmore="onMoreList"
        ></u-loadmore>
      </div>
    </template>
    <masterial-like-popup ref="masterialLikePopupRef"></masterial-like-popup>
    <type-popup
      ref="typePopupRef1"
      v-model="value1"
      :options="options1"
      :z-index="999"
      :dropdown-bottom="dropdownBottom"
      @ok="onChange"
      @open="onClickOpen"
      @close="onClickClose"
    ></type-popup>
    <type-popup
      ref="typePopupRef2"
      v-model="value2"
      :options="options2"
      :z-index="999"
      :dropdown-bottom="dropdownBottom"
      @ok="onChange"
      @open="onClickOpen"
      @close="onClickClose"
    ></type-popup>
  </div>
</template>

<script>
import { getQueryList, getSimilarList } from '@/services/module/material'
import { concat, find, prop, propEq } from 'ramda'
import { lastNDay, yesterday } from '@/utils/date'
import MasterialLikePopup from './masterial-like-popup'
import MasterialItem from './masterial-item'
import TypePopup from './type-popup'

export default {
  name: 'MasterialList',
  components: { TypePopup, MasterialItem, MasterialLikePopup },
  props: {
    keyword: {
      type: String,
      default: () => ''
    },
    topHeight: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      showLike: false,
      loadLikeStatus: 'loading',
      pageLikeInfo: {
        page: 1,
        size: 5,
        total_count: 0
      },
      list: [],
      likeList: [],
      loadStatus: 'loading',
      pageInfo: {
        page: 1,
        size: 5,
        total_count: 0
      },
      showLikePopup: true,
      open1: false,
      open2: false,
      value1: '销量',
      value2: '近30天',
      options1: [
        {
          label: '销量',
          value: '销量',
          key: 'product_volume'
        },
        {
          label: '点赞',
          value: '点赞',
          key: 'digg_count'
        },
        {
          label: '评论',
          value: '评论',
          key: 'comment_count'
        },
        {
          label: '销量/点赞/评论数据由高到低排序',
          value: '销量/点赞/评论数据由高到低排序',
          key: '',
          disabled: true
        }
      ],
      options2: [
        {
          label: '全部',
          value: '全部',
          desc: '',
          start_date: '',
          end_date: ''
        },
        {
          label: '昨天',
          value: '昨天',
          desc: '每日6时和16时更新，具备当前热点流量话题潜质',
          start_date: yesterday()[0],
          end_date: yesterday()[1]
        },
        {
          label: '近7天',
          value: '近7天',
          desc: '每日6时和16时更新，具备短期热点流量话题风向',
          start_date: lastNDay(7, true)[0],
          end_date: lastNDay(7, true)[1]
        },
        {
          label: '近30天',
          value: '近30天',
          desc: '每日6时和16时更新，具备持续流量话题且长期热点',
          start_date: lastNDay(30, true)[0],
          end_date: lastNDay(30, true)[1]
        }
      ],
      dropdownBottom: '0px'
    }
  },
  mounted() {
    this.getDomBottom()
  },
  methods: {
    getDomBottom(className = '.ui-dropdown', key = 'dropdownBottom') {
      this.$nextTick(() => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(className)
          .boundingClientRect((data) => {
            if (data) {
              this[key] = data.bottom + 'px'
            }
          })
          .exec()
      })
    },
    async getMaterialList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getQueryList({
          ...this.pageInfo,
          search_str: this.keyword,
          sort: this.options1 |> find(propEq('value', this.value1)) |> prop('key'),
          order_by: 'desc',
          start_date: this.options2 |> find(propEq('value', this.value2)) |> prop('start_date'),
          end_date: this.options2 |> find(propEq('value', this.value2)) |> prop('end_date')
        })
        if (errCode === 0) {
          this.list = data?.list |> concat(this.list)
          this.pageInfo = data?.page_info
          if (this.list.length === 15 && this.showLikePopup) {
            // 当15条数据时插入相似素材模块
            this.pushLikeMasterial()
          }
        }
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
          if (this.pageInfo.total_count < 15) {
            this.showLike = true
            await this.getLikeList()
          }
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    async getLikeList() {
      try {
        this.loadLikeStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarList({
          ...this.pageLikeInfo,
          search_str: this.keyword
        })
        if (errCode === 0) {
          this.likeList = data?.list |> concat(this.likeList)
          this.pageLikeInfo = data?.page_info
        }
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageLikeInfo.page >= this.pageLikeInfo.total_page) {
          this.loadLikeStatus = 'nomore'
        } else {
          this.loadLikeStatus = 'loadmore'
        }
        this.pageLikeInfo.page++
      }
    },
    pushLikeMasterial() {
      this.list.push({
        type: 'likeMasterial'
      })
    },
    // 判断是否要显示相似素材
    async getIsShowLikeList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSimilarList({
          ...this.pageInfo,
          search_str: this.keyword
        })
        if (errCode === 0) {
          this.showLikePopup = data?.list.length > 0
        }
      } catch (e) {
        console.log(e)
      }
    },
    onMoreList() {
      if (this.showLike) {
        if (this.loadLikeStatus === 'loading') return
        if (this.pageLikeInfo.page > this.pageLikeInfo.total_page) {
          return
        }
        this.getLikeList()
      } else {
        if (this.loadStatus === 'loading') return
        if (this.pageInfo.page > this.pageInfo.total_page) {
          return
        }
        this.getMaterialList()
      }
    },
    initPage() {
      this.list = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0
      }
      this.likeList = []
      this.showLike = false
      this.pageLikeInfo = {
        page: 1,
        size: 5,
        total_count: 0
      }
    },
    onChange() {
      this.initPage()
      this.getMaterialList()
      this.getIsShowLikeList()
    },
    onClickLike() {
      this.$refs.masterialLikePopupRef.onOpen(this.keyword)
    },
    onClickItem(number) {
      if (number === 1) {
        if (!this.open1) {
          this.$refs.typePopupRef1.open()
          if (this.open2) {
            this.$refs.typePopupRef2.onClickClose()
          }
        } else {
          this.$refs.typePopupRef1.onClickClose()
        }
      } else {
        if (!this.open2) {
          this.$refs.typePopupRef2.open()
          if (this.open1) {
            this.$refs.typePopupRef1.onClickClose()
          }
        } else {
          this.$refs.typePopupRef2.onClickClose()
        }
      }
    },
    onClickOpen(value) {
      if (value === this.value1) {
        this.open1 = true
      } else {
        this.open2 = true
      }
    },
    onClickClose(value) {
      if (value === this.value1) {
        this.open1 = false
      } else {
        this.open2 = false
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
