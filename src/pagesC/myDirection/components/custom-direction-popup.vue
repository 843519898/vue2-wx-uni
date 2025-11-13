<template>
  <u-popup
    :show="show"
    mode="bottom"
    :safe-area-inset-bottom="true"
    :round="16"
    width="100%"
    height="90%"
    @open="onOpen"
    @close="onClose"
  >
    <div class="pt32 pl24 pr24 flex flex-direction-column" style="height: 100%">
      <div class="flex align-items-center justify-content-space-between">
        <div class="flex align-items-center">
          <div class="c333 fs40 font-weight-600 mr16">自定义</div>
          <!--          <div class="c999 fs24">输入后自动匹配二级类目</div>-->
        </div>
        <img src="@cdn?3b0e50b4d556" style="width: 48rpx; height: 48rpx" @click="onClose" />
      </div>
      <div class="mt32">
        <u-search
          v-model="search_str"
          :show-action="true"
          action-text="搜索"
          :animation="true"
          :height="40"
          maxlength="10"
          placeholder="输入你的选品偏好，例如零食、辣口"
          style="width: 100%"
          @search="search"
          @custom="search"
          @clear="search"
        />
      </div>
      <div class="mt32 flex-1">
        <template v-if="!showList && recommendList.length > 0">
          <div class="c333 fs32 font-weight-600">为你推荐</div>
          <div class="flex flex-flow-row-wrap">
            <div
              v-for="(item, index) in recommendList"
              :key="index"
              class="tab-item mt32 mr16"
              @click="chooseWord(item)"
            >
              {{ item }}
            </div>
          </div>
        </template>
        <template v-else-if="showList">
          <scroll-view scroll-y style="height: 100%">
            <div
              v-for="item in list"
              :key="item.id"
              class="search-item w100p flex align-items-center justify-content-space-between"
              @click="addCategory(item)"
            >
              <div class="c333 fs32 font-weight-600">{{ clone_search_str }}</div>
              <div class="c666 fs24">{{ item.cat_name }}</div>
            </div>
            <div
              class="search-item w100p flex align-items-center justify-content-space-between"
              @click="addCategory([])"
            >
              <div class="c333 fs32 font-weight-600">{{ clone_search_str }}</div>
              <div class="cff5628 fs24" @click.stop="chooseCategory">选择类目</div>
            </div>
          </scroll-view>
        </template>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { getSubQcl7 } from '@/services/module/column'
import { showToast } from '@/utils/tools'
import { cmmRoutes } from '@/routes'

export default {
  name: 'CustomDirectionPopup',
  props: {
    recommendList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      showList: false,
      show: false,
      search_str: '',
      clone_search_str: '',
      list: []
    }
  },
  methods: {
    chooseWord(word) {
      this.search_str = word
      this.search()
    },
    onOpen() {
      this.showList = false
      this.list = []
      this.search_str = ''
      this.clone_search_str = ''
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async getSubQcl() {
      this.showList = true
      this.clone_search_str = this.search_str
      // try {
      //   const {
      //     data: { data, errCode, errMsg }
      //   } = await getSubQcl7({
      //     search_str: this.search_str
      //   })
      //   if (errCode !== 0) {
      //     showToast(errMsg)
      //     return
      //   }
      //   this.showList = true
      //   this.clone_search_str = this.search_str
      //   this.list = data
      // } catch (e) {
      //   showToast('网络错误')
      //   throw e
      // }
    },
    search() {
      if (this.search_str === '') {
        this.list = []
        this.showList = false
        return
      }
      this.getSubQcl()
    },
    addCategory(item) {
      this.$emit(
        'addCategory',
        [
          {
            ...item
          }
        ],
        this.clone_search_str
      )
      this.onClose()
    },
    chooseCategory() {
      console.log(this.clone_search_str)
      uni.navigateTo({
        url: `/pagesA/myDirection/addDirection?search_str=${encodeURIComponent(
          JSON.stringify(this.clone_search_str)
        )}`
      })
      // cmmRoutes.nav2_addDirections(this.clone_search_str)
      this.onClose()
    }
  }
}
</script>

<style scoped lang="scss">
.search-bar {
  height: 100rpx;
  background: #f9f9f9;
  border-radius: 68rpx;
}

.tab-item {
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  font-weight: 600;
  color: #666;
  background: #f5f5f5;
  border-radius: 72rpx;
}

.search-item {
  height: 100rpx;
  box-shadow: 0 1px 0 #f5f5f5;
}
</style>
