<template>
  <div class="border-bottom-1">
    <div class="flex pt40 pb40 align-items-center">
      <u--image
        :src="item.avatar"
        :width="38"
        :height="38"
        radius="50%"
        class="flex-shrink-0 cx-border-0 br-50"
      ></u--image>
      <div class="flex-1 ml20">
        <div class="flex align-items-center justify-content-space-between">
          <div class="font-weight-500 c333 fs30 ellipsis-1">{{ item.nickname }}</div>
          <div class="flex-shrink-0">
            <div
              v-if="!isLike"
              class="br24 pt6 pb6 font-weight-600 fs24 cff5628 flex justify-content-center"
              style="width: 100rpx; background: #f7f7f7"
              @click="onAddAuthor"
            >
              关注
            </div>
            <div
              v-else
              class="br24 pt6 pb6 font-weight-600 fs24 cff5628 bg-f flex justify-content-center"
              style="width: 100rpx; border: 1px solid #ff9274"
              @click="onAddAuthor"
            >
              已关注
            </div>
          </div>
        </div>
        <div class="fs24 c999 flex mt4">
          <div style="width: 266rpx" class="flex-shrink-0">粉丝数</div>
          <div>30日销量</div>
        </div>
        <div class="fs24 c999 flex">
          <div style="width: 266rpx" class="flex-shrink-0">{{ item.follower_count_range }}</div>
          <div>{{ item.total_volume_30_range }}</div>
        </div>
      </div>
    </div>
    <div v-if="showLike" class="flex justify-content-space-between align-items-center mb24">
      <span class="fs24 c666">相似达人</span>
      <img
        src="@cdn?28c637eb487c"
        style="width: 48rpx; height: 48rpx"
        class="flex-shrink-0"
        @click="onCloseLike"
      />
    </div>
    <scroll-view v-if="showLike" scroll-x>
      <div class="flex pb32">
        <div
          v-for="(item1, index1) in similarList"
          :key="index1"
          style="max-width: 160rpx; min-width: 160rpx; background: #f5f5f5"
          class="br24 mr16 flex flex-direction-column align-items-center p24"
        >
          <u--image :src="item1.avatar" :width="38" :height="38" radius="50%" class="cx-border-0 br-50"></u--image>
          <div style="width: 100%">
            <div class="mt16 fs24 c000 ellipsis-1 text-align-center">{{ item1.nickname }}</div>
          </div>
          <div class="fs22 c666">{{ getNumberShow(item1.follower_count) }}</div>
          <div
            v-if="!item1.showSimlilar"
            style="width: 80rpx; height: 40rpx"
            class="br24 flex align-items-center justify-content-center font-weight-600 fs20 cff5628 bg-f mt8"
            @click="onAddSimilarAuthor(item1, index1)"
          >
            关注
          </div>
          <div
            v-else
            style="width: 80rpx; height: 40rpx; background: #ff5628"
            class="br24 flex align-items-center justify-content-center font-weight-600 fs20 cfff mt8"
            @click="onAddSimilarAuthor(item1, index1)"
          >
            已关注
          </div>
        </div>
      </div>
    </scroll-view>
    <u-modal
      :show="modalShow"
      :content-style="{
        color: '#333333'
      }"
      :show-title="false"
      confirm-text="关闭"
      cancel-text="前往调整"
      cancel-color="#ff7752"
      confirm-color="#666666"
      show-cancel-button
      @confirm="modalConfirm"
      @cancel="modalCancel"
    >
      <div slot="default" class="text-align-center fs30 c666">关注人数已满额</div>
    </u-modal>
  </div>
</template>

<script>
import { getNumberShow } from '../../../utils/tools'
import { deleteAuthor, similarAuthor, subscribeAuthor } from '../../../services/module/see-hot-goods'
import { clone } from 'ramda'
import { sls } from '@/utils/storage'

export default {
  name: 'TalentItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: () => 0
    }
  },
  data() {
    return {
      showLike: false,
      isLike: false,
      similarList: [],
      modalShow: false
    }
  },
  watch: {
    item: {
      deep: true,
      immediate: true,
      handler(val) {
        this.isLike = clone(val.is_subscribe)
      }
    }
  },
  methods: {
    getNumberShow,
    modalConfirm() {
      this.modalShow = false
    },
    modalCancel() {
      const pages = getCurrentPages() //当前页
      const beforePage = pages[pages.length - 2] //上个页面
      if (beforePage.route === 'pagesA/seeHotGoods/talent-new-manage') {
        uni.navigateBack({
          delta: 1
        })
      } else {
        uni.redirectTo({
          url: '/pagesA/seeHotGoods/talent-new-manage'
        })
      }
    },
    async onAddAuthor() {
      if (this.isLike) {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await deleteAuthor({
            author_id: this.item?.author_id
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: '取消关注成功',
            icon: 'none'
          })
          this.isLike = false
        } catch (e) {
          console.log(e)
        }
      } else {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await subscribeAuthor({
            author_id: this.item?.author_id
          })
          if (errCode !== 0) {
            if (errCode === 90003) {
              this.modalShow = true
            } else {
              if (errCode !== 0) {
                uni.showToast({
                  title: errMsg,
                  icon: 'none'
                })
                return
              }
            }
            return
          }
          uni.showToast({
            title: '关注成功',
            icon: 'none'
          })
          if (data?.is_first_use) {
            sls('is_first_use', data.is_first_use)
          }
          this.isLike = true
          await this.getSimilarAuthor()
        } catch (e) {
          console.log(e)
        }
      }
      this.$emit('ok')
    },
    async getSimilarAuthor() {
      if (this.showLike) return
      try {
        const {
          data: { data, errCode, errMsg }
        } = await similarAuthor({
          author_id: this.item?.author_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.similarList = data
        if (this.similarList.length > 0) {
          this.showLike = true
        }
      } catch (e) {
        console.log(e)
      }
    },
    async onAddSimilarAuthor({ author_id }, index1) {
      if (this.similarList[index1]?.showSimlilar) {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await deleteAuthor({
            author_id: author_id
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: '取消关注成功',
            icon: 'none'
          })
          this.similarList[index1].showSimlilar = false
          this.$forceUpdate()
        } catch (e) {
          console.log(e)
        }
        return
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await subscribeAuthor({
          author_id: author_id
        })
        if (errCode !== 0) {
          if (errCode === 90003) {
            this.modalShow = true
          } else {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
          }
          return
        }
        uni.showToast({
          title: '关注成功',
          icon: 'none'
        })
        this.similarList[index1].showSimlilar = true
        this.$forceUpdate()
      } catch (e) {
        console.log(e)
      }
      this.$emit('ok')
    },
    onCloseLike() {
      this.showLike = false
    }
  }
}
</script>

<style scoped></style>
