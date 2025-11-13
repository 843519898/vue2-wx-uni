<template>
  <div v-if="showKeyword" class="keyword-container mt20">
    <div class="title mb24 flex align-items-center justify-content-space-between">
      <div class="c333 fs28 font-weight-500">大家都在搜</div>
      <view
        v-if="isNeedOpenBtn"
        class="flex align-items-center justify-content-center fs24 c999"
        @click="isShowAll = !isShowAll"
      >
        <view class="mr4">{{ isShowAll ? '收起' : '展开' }}</view>
        <view class="collapse-icon" :class="{ 'collapse-icon-open': !isShowAll }">
          <u-icon name="arrow-up" color="#999" size="12"></u-icon>
        </view>
      </view>
    </div>
    <div class="keyword-box" :class="{ 'collapse-box': isNeedOpenBtn, isOpen: isNeedOpenBtn && isShowAll }">
      <div
        v-for="(item, index) in keywordList"
        :key="index"
        class="keyword-item flex-center"
        :style="{ color: getColor(item) }"
        @click="onClickItem(item, index)"
      >
        <span class="mr8">{{ item.keyword }}</span>
        <u-image
          v-if="item.keyword_img"
          width="20"
          height="20"
          shape="circle"
          class="br50p"
          :src="item.keyword_img"
          alt=""
          :show-error="false"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { getKeywordList } from '@/services/module/column'
import { showToast, getQueryVariable } from '@/utils/tools'
import { trackEvent } from '@/common/event'
import { FROM_INDEX_EVERYONE_SEARCH } from '@/utils/const/from-index'
import { cmmRoutes } from '@/routes'

export default {
  name: 'SearchRecommendKeyword',
  data() {
    return {
      showKeyword: false,
      keywordList: [],
      isShowAll: false,
      isNeedOpenBtn: false
    }
  },
  mounted() {
    this.getData()
  },
  methods: {
    async getData() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getKeywordList()
        if (errCode != 0) {
          showToast(errMsg)
          this.showKeyword = false
          return
        } else {
          this.showKeyword = true
          this.keywordList = data
          const promiseArr = []
          data.forEach((item) => {
            if (item.keyword_img) {
              promiseArr.push(this.getImageInfo(item.keyword_img))
            }
          })
          const res = await Promise.all(promiseArr)

          if (res) {
            this.$nextTick(() => {
              uni
                .createSelectorQuery()
                .in(this)
                .select('.keyword-box')
                .boundingClientRect((data) => {
                  this.isNeedOpenBtn = data?.height > 80
                })
                .exec()
            })
          }
        }
      } catch (e) {
        console.log(e)
        this.showKeyword = false
      }
    },
    getImageInfo(url) {
      return new Promise((resolve, reject) => {
        uni.getImageInfo({
          src: url,
          success: (res) => {
            resolve(true)
          },
          fail: (err) => {
            console.log('失败的图片', url)
            reject(err)
          }
        })
      })
    },
    getColor(item) {
      return item.keyword_color || '#666666'
    },
    onClickItem(item, index) {
      trackEvent('Search', 'Click', 'EveryoneSearching', item.keyword)
      const jump_link_mini = item.jump_link
      if (jump_link_mini.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(jump_link_mini, 'WxappId'),
          path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
            this.$emit('onClickSearchItem', item.keyword)
          }
        })
      } else if (jump_link_mini.includes('#小程序')) {
        wx.navigateToMiniProgram({
          shortLink: jump_link_mini,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
            this.$emit('onClickSearchItem', item.keyword)
          }
        })
      } else if (/^https?.+/.test(jump_link_mini)) {
        cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
      } else if (jump_link_mini.includes('switchTab')) {
        uni.reLaunch({
          url: jump_link_mini,
          fail: (res) => {
            this.$emit('onClickSearchItem', item.keyword)
          }
        })
      } else if (jump_link_mini.includes('directSearch')) {
        const strIndex = jump_link_mini.indexOf('directSearch=') + 13
        const tempStr = jump_link_mini.slice(strIndex)
        this.$emit('onClickSearchItem', tempStr)
      } else {
        const join = jump_link_mini.includes('?') ? '&' : '?'
        const isNeedFromIndex = item.from_index ? `${join}from_index=${FROM_INDEX_EVERYONE_SEARCH}` : ''
        const link_url = `${jump_link_mini}${isNeedFromIndex}`
        uni.navigateTo({
          url: link_url,
          fail: (res) => {
            this.$emit('onClickSearchItem', item.keyword)
          }
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.keyword-container {
  .keyword-box {
    //display: grid;
    //grid-template-rows: repeat(2, 1fr);
    //grid-gap: 16rpx;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16rpx;

    .keyword-item {
      height: 60rpx;
      padding: 0 24rpx;
      background: #ebebeb;
      border-radius: 30rpx;
    }
  }
}

.collapse-box {
  max-height: 136rpx;
  overflow: hidden;
  transition: max-height 0.3s;
}

.isOpen {
  max-height: 288rpx;
}

.collapse-icon {
  transition: all 0.3s;
}

.collapse-icon-open {
  transform: rotate(180deg);
}
</style>
