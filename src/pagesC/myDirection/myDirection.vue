<template>
  <div>
    <u-navbar
      :is-back="true"
      :border-bottom="false"
      :background="{ backgroundColor: '#FFF' }"
      title="商品推荐管理"
      title-color="#333333"
      title-size="34"
      title-bold
      placeholder
      auto-back
    >
    </u-navbar>
    <div class="myDirectionC pl24 pr24">
      <div class="avatar-container flex align-items-center justify-content-space-between pl24 pr24">
        <template v-if="author_list.length > 0">
          <div class="avatar-list flex align-items-center relative">
            <div v-for="(item, index) in author_list" :key="item.author_id">
              <div
                class="br50p"
                style="position: relative; height: 64rpx; border: 8rpx solid #ffeaef"
                :class="index === 0 ? '' : ''"
                :style="{ left: calLeft(index), zIndex: 10 - index }"
              >
                <img :src="item.author_info.avatar" style="width: 64rpx; height: 64rpx" class="br50p" />
              </div>
            </div>
            <div
              class="ml8 avatar-tips flex align-items-center relative"
              :style="{
                left: calLeft(author_list.length - 1),
                zIndex: 10 - author_list.length + 1
              }"
            >
              <template v-if="author_list.length === 1">
                正在为
                <div class="ellipsis-1" style="max-width: 220rpx">
                  {{ author_list[0].author_info.nickname || '' }}
                </div>
                选品
              </template>
              <div v-else style="width: 208rpx">正在为{{ author_list.length }}个达人选品</div>
            </div>
          </div>
          <div class="avatar-setting absolute" style="right: 48rpx" @click="setDy">设置</div>
        </template>
        <template v-else>
          <div class="font-weight-600 fs28" style="color: #ff89a3">添加抖音账号，推荐更匹配的商品</div>
          <div class="avatar-setting absolute" style="right: 48rpx; width: 128rpx" @click="addUser">前往添加</div>
        </template>
      </div>
      <div class="reference-container">
        <div class="flex align-items-center mt48 justify-content-space-between mb-4">
          <div class="c333 fs40 font-weight-600 flex items-center relative">
            我的货盘<img src="@cdn?edee5d0ff435" class="w-32 h-32 ml-8" @click="showTips = !showTips" />
          </div>
          <div class="relative" :class="showTips ? '' : 'opacity-0'">
            <img src="@cdn?3b5d0f5d4a03" class="w-400 h-100" />
            <div class="absolute top-19 left-35 text-#333 text-20">
              <div>商品推荐功能更新啦！</div>
              <div>你可以自定义专属选品策略，快速选品</div>
            </div>
          </div>
          <div class="flex align-items-center">
            <div class="c999 fs28 font-weight-600 mr20 ml12">
              {{ preference_category.length }}/{{ preference_category_max_num }}
            </div>
          </div>
        </div>
        <div v-for="(item, index) in preference_category" :key="index" class="mb-24 flex-center">
          <div class="w-696 h-160 bg-#f8f8f8 rounded-24">
            <div class="flex justify-between">
              <div
                class="rounded-tl-24 rounded-br-24 px-12 bg-#FBECEF text-#333 text-30 font-600 h-56 box-border flex items-center"
              >
                <div class="in-block ellipsis-1">{{ item.pallet_name }}</div>
              </div>
              <img
                v-if="item.pallet_type === 4"
                src="@cdn?51f100b363e6"
                class="w-32 h-32 mr-16 mt-16 flex-shrink-0"
                @click="onEditDirection(item)"
              />
            </div>
            <div class="mt-16 ml-24 text-#333 text-28 ellipsis-1">{{ getFirstColumn(item) }}</div>
            <div class="mt-8 ml-24 text-#666 text-20 ellipsis-1">{{ getShaixuan(item) }}</div>
          </div>
        </div>

        <div
          v-if="preference_category.length < preference_category_max_num"
          class="w100p flex justify-content-center mt24"
        >
          <div
            class="add-preference-btn flex align-items-center justify-content-center"
            @click="onClickAddPreference"
          >
            <img src="@cdn?842392387ef3" style="width: 36rpx; height: 36rpx" />
            <div class="fs32 font-weight-600 c333 ml8">添加</div>
            <div class="c999 fs24 ml20">蝉选智能推荐</div>
          </div>
        </div>
      </div>
    </div>
    <auth-dou-popup ref="authDouPopup" @success="onAddUserSuccess"></auth-dou-popup>
    <!--    <edit-popup ref="editPopupRef" @ok="getList" />-->
    <filtrate-goods-popup ref="filtrateGoodsPopupRef" @ok="getList"></filtrate-goods-popup>
    <multi-select-dy-account
      ref="multiSelectDyAccount"
      title="选择抖音号"
      :checked-list="author_list"
      @save="changeAuthor"
    />
  </div>
</template>
<script>
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { showToast } from '@/utils/tools'
import { getPreferenceCategoryList, preferenceAuthorlist, preferenceAuthorUpdate } from '@/services/module/person'
import { getFiveCategoryList } from '@/services/module/column'
import { reportWxEvent, trackEvent } from '../../common/event'
import MultiSelectDyAccount from '../myDirection/components/multiSelectDyAccount.vue'
import FiltrateGoodsPopup from './components/filtrate-goods-popup.vue'

export default {
  components: { FiltrateGoodsPopup, MultiSelectDyAccount, AuthDouPopup },
  provide: function () {
    return {
      getFiveCategoryList: () => this.categoryList ?? []
    }
  },
  data() {
    return {
      author_list: [],
      dy_list: [],
      preference_category: [],
      showTips: false,
      filterParams: {},
      hotList: [],
      categoryList: []
    }
  },
  onLoad() {
    this.getList()
    this.getDy()
    this.getType()
    reportWxEvent('recommendationmanagement_view_recommendationmanagement')
    trackEvent('RecommendationManagement', 'View', 'RecommendationManagement')
  },
  computed: {
    preference_category_max_num() {
      return this.preference_category.filter((it) => it.pallet_type !== 4).length + 5
    }
  },
  methods: {
    getFirstColumn(item) {
      if (item.pallet_type === 3) {
        return item.desc || '-'
      }
      return item.category_name || '-'
    },
    getShaixuan(item) {
      const arr = []
      // 价格
      if (item.activity_price) {
        let min = item.activity_price.split('-')[0] ?? ''
        let max = item.activity_price.split('-')[1] ?? ''
        if (min && max) {
          arr.push(`${min || ''}-${max || ''}元`)
        } else if (min) {
          arr.push(`≥${min || ''}元`)
        } else if (max) {
          arr.push(`≤${max || ''}元`)
        }
      }

      // 佣金率
      if (item.cos_ratio) {
        let min = item.cos_ratio.split('-')[0] ?? ''
        let max = item.cos_ratio.split('-')[1] ?? ''
        if (min && max) {
          arr.push(`佣金率${min || ''}-${max || ''}%`)
        } else if (min) {
          arr.push(`佣金率≥${min || ''}%`)
        } else if (max) {
          arr.push(`佣金率≤${max || ''}%`)
        }
      }

      //7日销量
      if (item.volume) {
        let min = item.volume.split('-')[0] ?? ''
        let max = item.volume.split('-')[1] ?? ''
        if (min && max) {
          arr.push(`7日销量${min || ''}-${max || ''}`)
        } else if (min) {
          arr.push(`7日销量≥${min || ''}`)
        } else if (max) {
          arr.push(`7日销量≤${max || ''}`)
        }
      }

      // 佣金
      if (item.cos_fee) {
        let min = item.cos_fee.split('-')[0] ?? ''
        let max = item.cos_fee.split('-')[1] ?? ''
        if (min && max) {
          arr.push(`佣金${min || ''}-${max || ''}元`)
        } else if (min) {
          arr.push(`佣金≥${min || ''}元`)
        } else if (max) {
          arr.push(`佣金≤${max || ''}元`)
        }
      }

      // 出单率
      if (item.day_order_rate) {
        let min = item.day_order_rate.split('-')[0] ?? ''
        let max = item.day_order_rate.split('-')[1] ?? ''
        if (min && max) {
          arr.push(`出单率${min || ''}-${max || ''}%`)
        } else if (min) {
          arr.push(`出单率≥${min || ''}%`)
        } else if (max) {
          arr.push(`出单率≤${max || ''}%`)
        }
      }

      // 7日关联达人
      if (item.author_count) {
        let min = item.author_count.split('-')[0] ?? ''
        let max = item.author_count.split('-')[1] ?? ''
        if (min && max) {
          arr.push(`7日关联达人${min || ''}-${max || ''}`)
        } else if (min) {
          arr.push(`7日关联达人≥${min || ''}`)
        } else if (max) {
          arr.push(`7日关联达人≤${max || ''}`)
        }
      }
      if (arr.length > 0) {
        return arr.join('、')
      }
      return ''
    },
    onEditDirection(item) {
      // this.$refs.editPopupRef.onOpen(item)
      this.$refs.filtrateGoodsPopupRef.onOpen(item)
    },
    onClickAddPreference() {
      reportWxEvent('recommendationmanagement_click_addpallet')
      trackEvent('RecommendationManagement', 'Click', 'Addpallet')
      this.$refs.filtrateGoodsPopupRef.onOpen({
        pallet_name: '我的货盘' + (this.preference_category.length - 1)
      })
    },
    async changeAuthor(id, list) {
      if (list.length > 5) {
        uni.showToast({
          title: '做多选择5个达人',
          icon: 'none'
        })
        return
      }
      const author_ids = id.join(',')
      console.log('author_ids', author_ids)
      try {
        const {
          data: { data, errCode, errMsg }
        } = await preferenceAuthorUpdate({ author_ids: id })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        showToast('操作成功')
        this.getDy()
      } catch (e) {
        showToast('网络错误')
        throw e
      }
    },
    setDy() {
      this.$refs.multiSelectDyAccount.onOpen()
    },
    async getDy() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await preferenceAuthorlist()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.author_list = data.filter((it) => it.status === 1)
        console.log('getDy', this.author_list)
      } catch (e) {
        showToast('网络错误')
        throw e
      }
    },
    async getList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getPreferenceCategoryList()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        // this.preference_category = data.map((it) => api2Code(it))
        this.preference_category = data
        console.log('getList', this.preference_category)
      } catch (e) {
        showToast('网络错误')
        throw e
      }
    },
    async onAddUserSuccess(author_id) {
      if (this.author_list.filter((it) => it.status === 1).length === 0) {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await preferenceAuthorUpdate({ author_ids: [author_id] })
          if (errCode !== 0) {
            showToast(errMsg)
            return
          }
          this.getDy()
          showToast('操作成功')
        } catch (e) {
          showToast('网络错误')
          throw e
        }
      }

      let pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      // #ifdef MP-WEIXIN
      prevPage?.setData({
        needRefresh: true
      })
      // #endif
      console.log('onAddUserSuccess')
    },
    addUser() {
      this.$refs.authDouPopup.onOpen()
    },
    calLeft(k) {
      if (!k) {
        return 0
      }
      return -24 * k + 'rpx'
    },
    async getType() {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
          deep: 4
        })
        this.categoryList = data
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>
<style scoped lang="scss">
.myDirectionC {
  padding-top: 24rpx;

  .avatar-container {
    //width: 704rpx;
    height: 104rpx;
    background: linear-gradient(270deg, #ffeaef -2.27%, #fff5f3 99.01%);
    border-radius: 24rpx;

    .avatar-setting {
      width: 100rpx;
      height: 48rpx;
      font-size: 24rpx;
      line-height: 44rpx;
      color: #ff4d71;
      text-align: center;
      border: 2rpx solid rgb(255 77 113 / 54%);
      border-radius: 72rpx;
    }

    .avatar-list {
      .avatar-tips {
        font-size: 24rpx;
        color: #ff96ac;
      }
    }
  }

  .reference-container {
    .finish-btn {
      width: 100rpx;
      height: 48rpx;
      background: #333;
      border-radius: 36px;
    }

    .add-preference-btn {
      width: 352rpx;
      height: 86rpx;
      border: 2rpx solid #d1d1d1;
      border-radius: 72rpx;
    }

    .reference-item {
      display: flex;
      height: 96rpx;
      align-items: center;
      justify-content: space-between;
    }
  }

  .line {
    width: 100%;
    height: 2rpx;
    background: #ebebeb;
    border-radius: 1rpx;
  }

  .pages-foot {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 9999;
    padding-top: 18rpx;
    background-color: #fff;
    box-shadow: 0 -6rpx 22rpx -10rpx rgb(147 147 147 / 15%);

    .add-btn {
      width: 702rpx;
      height: 85rpx;
      line-height: 85rpx;
      color: #fff;
      text-align: center;
      background: #ff5628;
      border-radius: 43rpx;

      &.bottom-button-disable {
        opacity: 0.5;
      }
    }
  }
}
</style>
