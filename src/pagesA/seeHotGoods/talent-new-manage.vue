<template>
  <div>
    <div style="height: 100vh" class="flex flex-direction-column">
      <div
        class="pt32 pl24 pr24 pb32"
        style="border-bottom: 2rpx solid #f1f1f1; box-shadow: 0 3px 11px -5px rgb(147 147 147 / 15%)"
      >
        <div
          v-if="direction !== 'edit'"
          class="flex justify-content-space-between align-items-center"
          @click="goNotice"
        >
          <div class="fs36 font-weight-600">盯爆品通知</div>
          <div class="flex align-items-center">
            <span class="fs24 mr4 c999">设置</span>
            <u-icon name="arrow-right" color="#999" size="24rpx"></u-icon>
          </div>
        </div>
        <div v-else class="c333">拖动可调整达人位置</div>
      </div>
      <div class="flex-1" style="height: 0">
        <view
          v-if="loading"
          style="height: 513rpx; border-radius: 16rpx"
          class="flex align-items-center justify-content-center bg-f"
        >
          <u-loading-icon mode="circle" color="#FF7752" />
        </view>

        <scroll-view
          v-else
          scroll-y
          style="height: 100%"
          :refresher-triggered="refresherTriggered"
          :refresher-enabled="!isDragging && direction !== 'edit'"
          @refresherrefresh="onRefresherRefresh"
        >
          <div v-if="direction === 'edit'">
            <drag-sort :list="list" is-touch :checked-id-list="checkedIdList" @change="sortEnd">
              <template #default="{ item, radioVal }">
                <div class="item-box pl24 pr24">
                  <div class="mr24">
                    <CxRadio :value="radioVal" @change="(val) => itemCheck(val, item)" />
                  </div>
                  <div class="flex align-items-center flex-1">
                    <img
                      :src="item.avatar"
                      style="width: 76rpx; height: 76rpx"
                      class="br50p flex-shrink-0 cx-border-1"
                      alt=""
                    />
                    <div class="ml20 fs32 c333 font-weight-500 ellipsis-2 mr60">{{ item.author_name }}</div>
                  </div>
                </div>
              </template>
            </drag-sort>
          </div>
          <div v-else>
            <div v-for="item in list" :key="item.author_id" class="item-not-edit pl24 pr24">
              <div class="item-box item-not-edit" style="border-bottom: 2rpx solid #efefef">
                <div class="flex align-items-center flex-1">
                  <img
                    :src="item.avatar"
                    style="width: 76rpx; height: 76rpx"
                    class="br50p flex-shrink-0 cx-border-1"
                    alt=""
                  />
                  <div class="ml20 fs32 c333 font-weight-500 ellipsis-2 mr20">{{ item.author_name }}</div>
                </div>
                <div class="fs24" style="color: #ff2856" @click="delSingleItem(item.author_id, item.isFollow)">
                  {{ item.isFollow ? '取消关注' : '关注' }}
                </div>
                <div class="boom-btn ml30" @click="boomGoodsSetting(item)">爆品设置</div>
              </div>
            </div>
            <div v-if="isShowRecommend" class="bg-f pt40 pr24 pl24" style="border-top: 32rpx solid #f0f0f0">
              <div class="flex-between mb40">
                <div class="c333 fs32 font-weight-500">为你推荐</div>
                <u-icon name="close" color="#ccc" size="14" @click="isShowRecommend = false"></u-icon>
              </div>
              <no-data-com v-if="recommendList.length === 0" title="暂无推荐达人"></no-data-com>
              <div
                v-for="item in recommendList"
                v-else
                :key="item.author_id"
                class="flex justify-content-space-between align-items-center"
                style="height: 140rpx; border-bottom: 2rpx solid #efefef"
              >
                <div class="flex-1 flex align-items-center">
                  <img :src="item.avatar" style="width: 80rpx; height: 80rpx" class="br50p mr20" />
                  <div>
                    <div class="font-weight-500 fs28 c333">{{ item.nickname }}</div>
                    <div class="font-weight-400 fs24 c999 mt10">
                      <span>粉丝数 {{ item.follower_count_range }}</span>
                      <span class="ml30">30日销量 {{ item.total_volume_30_range }}</span>
                    </div>
                  </div>
                </div>
                <div class="font-weight-600 fs24 ding-box" @click="subscribeTA(item.author_id, true)">关注</div>
              </div>
            </div>
            <div class="flex justify-content-center align-items-center" style="height: 200rpx">
              <div class="c999 fs24">没发现感兴趣的达人？</div>
              <div class="fs24 font-weight-600 cff5628" @click="addTalent(1)">前往达人库添加</div>
              <div class="mt4"><u-icon name="arrow-right" color="#ff5628" size="12"></u-icon></div>
            </div>
          </div>
        </scroll-view>
      </div>

      <div class="safe-area-inset-bottom footer-box bg-f">
        <div v-if="direction == 'none'" class="flex justify-content-center pt24 pb24">
          <div class="footer-btn edit-btn" @click="editStatus">编辑</div>
          <div class="footer-btn add-talent-btn" @click="addTalent(2)">添加达人</div>
        </div>
        <div
          v-if="direction == 'edit'"
          class="safe-area-inset-bottom flex justify-content-space-between align-items-center pt24 pb24 pl24 pr24"
        >
          <div class="flex align-items-center">
            <cx-radio :value="isAllAll" @change="allCheckChange">
              <div class="c333 fs28 font-weight-600">全选</div>
            </cx-radio>
          </div>
          <div class="flex">
            <div class="footer-btn small edit-btn move-1-rpx" @click="delBtn">取消关注</div>
            <div class="footer-btn small add-talent-btn move-1-rpx" @click="editSave">完成</div>
          </div>
        </div>
      </div>
    </div>
    <BoomSettingPopup ref="BoomSettingPopup" @ok="getList" />
    <u-modal
      :show="delModelShow"
      confirm-color="#ff7752"
      :show-cancel-button="true"
      :async-close="true"
      @confirm="delForm"
      @cancel="delModelShow = false"
    >
      <div slot="default" class="text-align-center fs30 c666">确认取消关注选中达人？</div>
    </u-modal>
  </div>
</template>

<script>
import CxRadio from '@/components/common/cx-radio'
import {
  deleteAuthor,
  getAuthorList,
  recommendAuthor,
  subscribeAuthor,
  updateAuthorSort
} from '@/services/module/see-hot-goods.js'
import { exitLogin } from '@/common/login'
import { mapActions } from 'vuex'
import BoomSettingPopup from '@/pagesA/components/home/boom-setting-popup'
import dragSort from '@/pagesA/components/dragSort/dragSort.vue'
import { trackEvent } from '../../common/event'

export default {
  components: {
    CxRadio,
    BoomSettingPopup,
    dragSort
  },
  data() {
    return {
      direction: 'none',
      refresherTriggered: true,
      isDragging: false,
      loading: false,
      delModelShow: false,
      popupSettingBooleam: false,
      isShowRecommend: true,
      list: [],
      sales_num: 1000,
      sortList: [],
      checkedIdList: [],
      recommendList: [],
      isSubscribe: false
    }
  },
  onLoad() {
    this.getList()
    this.getRecommendAuthor()
    this.changePage()
  },
  async onShow() {
    this.direction = 'none'
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.needRefresh) {
      await this.getList()
      await this.getRecommendAuthor()
      prePage.data.needRefresh = false
    }
  },
  async onPullDownRefresh() {
    await this.getList()
    await this.getRecommendAuthor()
    uni.stopPullDownRefresh()
  },
  computed: {
    isAllAll() {
      if (this.list.length === 0) return false
      return this.checkedIdList.length === this.list.length
    }
  },
  methods: {
    ...mapActions('share', ['setHomeShareInfo']),
    async subscribeTA(author_id, isRefresh = false) {
      if (this.isSubscribe) return
      try {
        this.isSubscribe = true
        const {
          data: { data, errCode, errMsg }
        } = await subscribeAuthor({
          author_id
        })
        if (errCode !== 0) {
          uni.showToast({ title: errMsg, icon: 'none' })
          return
        }
        uni.showToast({ title: '关注成功', icon: 'none' })
        let obj = this.list.find((item) => item.author_id == author_id)
        if (obj) obj.isFollow = true
        if (isRefresh) {
          this.getList()
          this.getRecommendAuthor()
        }
      } catch (e) {
        console.log(e)
        trackEvent('FocusExplosiveProductsTalents', 'Click', 'RecommendFollow')
      } finally {
        this.isSubscribe = false
      }
    },
    async getRecommendAuthor() {
      const {
        data: { data, errCode }
      } = await recommendAuthor()
      if (!errCode) {
        this.recommendList = data.slice(0, 5)
      }
    },
    sortEnd(e) {
      console.log('sortEnd', e)
      this.sortList = e
    },
    async onRefresherRefresh() {
      this.refresherTriggered = true
      await this.getList()
      this.refresherTriggered = false
    },
    async confirmOut() {
      await exitLogin('?notShowSmsLogin=true')
    },
    async getList() {
      this.list = []
      this.loading = true
      try {
        const {
          data: {
            data: { list = [] },
            errCode
          }
        } = await getAuthorList()
        if (!errCode) {
          let author_list = list.map((item) => {
            return {
              ...item,
              check: false,
              isFollow: true
            }
          })
          this.list = author_list
          console.log({ list })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    addTalent(n) {
      if (n === 1) {
        trackEvent('FocusExplosiveProductsTalents', 'Click', 'GoTalentLibrary')
      } else {
        trackEvent('FocusExplosiveProductsTalents', 'Click', 'AddTalents')
      }
      uni.navigateTo({
        url: '/pagesA/seeHotGoods/add-talent'
      })
    },
    itemCheck(val, item) {
      console.log(val)
      console.log(item)
      console.log(this.checkedIdList)
      // const index = this.list.findIndex(its => its.author_id === item.author_id)
      // this.list[index].check = val
      if (!this.checkedIdList.includes(item.author_id)) {
        this.checkedIdList.push(item.author_id)
      } else {
        const idx = this.checkedIdList.findIndex((x) => x === item.author_id)
        console.log('idx', idx)
        this.checkedIdList.splice(idx, 1)
      }
    },
    async editSave() {
      try {
        this.direction = 'none'
        const data = this.sortList.map((e, i) => {
          return { id: e.id, sort: this.sortList.length - 1 - i }
        })
        console.log('data', data)
        const {
          data: { errCode, errMsg }
        } = await updateAuthorSort(data)
        if (!errCode) {
          this.checkedIdList = []
          await this.getList()
          await this.getRecommendAuthor()
        } else {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
      } catch (e) {
        console.log(e)
      }
    },
    onDragOver(list) {
      this.list = list
    },
    delSingleItem(author_id, isFollow) {
      if (isFollow) {
        this.checkedIdList = [author_id]
        this.delModelShow = true
        trackEvent('FocusExplosiveProductsTalents', 'Click', 'Unfollow')
      } else {
        this.subscribeTA(author_id, false)
      }
    },
    async delBtn() {
      if (this.checkedIdList.length == 0) {
        uni.showToast({
          title: '请选择想要删除的达人',
          icon: 'none'
        })
        return false
      }
      this.delModelShow = true
    },
    async delForm() {
      // let filterIdList = this.list.filter(item => !!item.check)
      // let author_id_str = filterIdList.map(item => item.author_id)
      // console.log(this.checkedIdList)
      let delIdStr = this.checkedIdList.join(',')
      // console.log(delIdStr)
      try {
        const {
          data: { errCode, errMsg }
        } = await deleteAuthor({ author_id: delIdStr })
        if (!errCode) {
          uni.showToast({ title: '取消关注成功！', icon: 'none' })
          this.direction = 'none'
          this.getList()
          // this.checkedIdList.forEach((val) => {
          //   this.list.forEach((item) => {
          //     if (item.author_id == val) {
          //       item.isFollow = false
          //     }
          //   })
          // })
        } else {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.delModelShow = false
      }
    },
    editStatus() {
      this.checkedIdList = []
      this.sortList = this.list
      this.direction = 'edit'
      trackEvent('FocusExplosiveProductsTalents', 'Click', 'Edit')
    },
    allCheckChange(val) {
      if (this.isAllAll) {
        this.checkedIdList = []
        return
      }
      const l = []
      this.list.forEach((item) => {
        l.push(item.author_id)
      })
      this.checkedIdList = l
    },
    boomGoodsSetting(setObj) {
      trackEvent('FocusExplosiveProductsTalents', 'Click', 'ExplosiveSet')
      this.$refs.BoomSettingPopup.open({
        author_id: setObj.author_id,
        sales_num: setObj.sales_num,
        author_name: setObj.author_name
      })
    },
    changePage() {
      let pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      // #ifdef MP-WEIXIN
      prevPage?.setData({
        needRefresh: true
      })
      // #endif
    },
    goNotice() {
      trackEvent('FocusExplosiveProductsTalents', 'Click', 'Inform')
      uni.navigateTo({
        url: '/pagesA/singleBlasting/index'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.visibility-hidden {
  width: 0;
  height: 0;
}

.notice-box {
  position: relative;
}

.item-box {
  display: flex;
  width: 702rpx;
  justify-content: space-between;
  align-items: center;
}

.item-not-edit {
  height: 140rpx;
}

.ding-box {
  display: flex;
  width: 94rpx;
  height: 40rpx;
  color: #ff5628;
  background: #f5f5f5;
  border-radius: 40rpx;
  justify-content: center;
  align-items: center;
}

.boom-btn {
  display: flex;
  width: 112rpx;
  height: 48rpx;
  font-size: 20rpx;
  font-weight: 500;
  color: #333;
  border: 2rpx solid #d1d1d1;
  border-radius: 72rpx;
  justify-content: center;
  align-items: center;
}

.footer-box {
  width: 100%;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 2rpx solid #f1f1f1;
}

.footer-btn {
  width: 252rpx;
  height: 82rpx;
  font-size: 28rpx;
  font-weight: 600;
  line-height: 82rpx;
  text-align: center;
  border-style: solid;
  border-width: 2rpx;
  border-radius: 44rpx;

  &.small {
    width: 200rpx;
  }

  &:not(:last-child) {
    margin-right: 30rpx;
  }

  &.edit-btn {
    color: #333;
    border-color: #999;
  }

  &.add-talent-btn {
    color: #ff5628;
    border-color: #ff5628;
  }
}

.popup-btn-box {
  border-top: 1px solid #f1f1f1;
}
</style>
