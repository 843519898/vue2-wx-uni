<template>
  <view>
    <u-popup
      :overlay-style="{ zIndex: overlayZIndex }"
      :z-index="zIndex"
      :show="show"
      :round="16"
      mode="bottom"
      :safe-area-inset-bottom="true"
      @close="onClose"
    >
      <!-- Loading 状态 -->
      <template v-if="loading">
        <div class="flex flex-direction-column align-items-center justify-content-center loading-container">
          <div class="text-32 text-#323233 font-500 mt-48 mb-40">选择参赛抖音号</div>
          <div class="flex flex-direction-column align-items-center justify-content-center" style="height: 400rpx">
            <u-loading-icon color="#FF5628" size="60rpx" />
            <div class="text-24 text-#86909C mt-32">正在加载抖音号...</div>
          </div>
        </div>
      </template>
      <!-- 暂无抖音号状态 -->
      <template v-else-if="!loading && dataList.length === 0">
        <div class="flex flex-direction-column align-items-center no-dy-div mb-80">
          <div class="text-32 text-#323233 font-500 mt-48">选择参赛抖音号</div>
          <img src="@cdn?92511726fcbe" class="mt-96 w-96 h-96" />
          <div class="text-24 text-#86909C mt-16">暂无抖音号</div>
          <view class="bottom-box">
            <view class="fs28 c4E5969 w-full text-center font-500 mb-20"> 授权≠签约，定向商品不会替换链接 </view>
            <view class="flex flex-col ml-30">
              <view
                v-for="(item, _) in authPermissions"
                :key="_"
                :class="['flex', 'align-items-center justify-content-start', _ > 0 ? 'mt24' : '']"
              >
                <image :src="item.icon" style="height: 32rpx; max-width: 32rpx; min-width: 32rpx"></image>
                <view class="c86909C fs24 ml12">{{ item.text }}</view>
              </view>
            </view>
          </view>
          <div class="add-dy-btn flex justify-content-center align-items-center mt48" @click="addUser">
            <img src="@cdn?dca9fe31b1b3" class="w-36 h-36 mr-16" />
            <span class="cfff font-500 text-28">添加抖音号</span>
          </div>
        </div>
      </template>
      <!-- 有抖音号状态 -->
      <template v-else>
        <div class="has-dy-div">
          <div class="c323233 fs32 font-weight-500 mt48 text-align-center">选择参赛抖音号</div>

          <!-- 搜索框区域 -->
          <div class="search-container mx32 mt32">
            <div class="search-input-wrapper">
              <div class="search-icon">
                <img src="@cdn?d0c6ad72e484" class="w-32 h-32" />
              </div>
              <input
                v-model="searchKeyword"
                class="search-input"
                placeholder="搜索抖音号昵称"
                placeholder-class="search-placeholder"
              />
            </div>
          </div>

          <!-- 新增按钮和多选提示 -->
          <div class="flex-1 my-24 flex justify-content-space-between align-items-center pl32 pr32">
            <div
              class="add-dy-btn flex justify-content-center align-items-center cff7752 fs24 font-weight-600"
              @click="addUser"
            >
              新增抖音号
            </div>
            <span class="c999 fs24">支持多选，最多{{ MAXIMUM_DK_QUANTITY }}个</span>
          </div>
          <u-checkbox-group>
            <scroll-view scroll-y style="width: 100%; height: 638rpx">
              <div v-for="item in filteredDataList" :key="item.access_id">
                <div
                  class="item-box flex align-items-center justify-content-space-between pl32 pr32 relative"
                  :class="[item.access_id === 0 || item.access_id === '' ? 'no-active' : '']"
                  @click="onClickRadio(item)"
                >
                  <view class="flex align-items-center">
                    <view class="avatar-image mr26">
                      <u--image
                        :src="item.info.avatar_medium | cdnImgResize(80)"
                        radius="50%"
                        width="72rpx"
                        height="72rpx"
                      ></u--image>
                    </view>
                    <div>
                      <div class="flex items-center">
                        <div class="fs32 c333">{{ item.info.nickname }}</div>
                      </div>
                      <div class="flex items-center">
                        <div class="fs24 c999">粉丝数：{{ formatNumber(+item.info.follower_count_new) }}</div>
                        <div class="fs24 c999 ml-20">口碑分：{{ item.info.reputation_score || 0 }}</div>
                      </div>
                    </div>
                  </view>
                  <div v-if="item.info.type === 3" class="min-w-100 text-right flex-center fs24">
                    <div class="c999">已过期，</div>
                    <div class="cff5628 flex-center" @click="addUser">
                      <span>重新授权</span>
                      <img src="@cdn?c72056e218a1" class="w-6 h-12 ml-8" />
                    </div>
                  </div>
                  <div
                    v-if="item.info.promotion_type === 1 && item.info.type === 2"
                    class="text-right flex-center"
                  >
                    <div class="c86909C text-24">已参赛</div>
                  </div>
                  <u-checkbox
                    v-if="item.info.type !== 3 && item.info.promotion_type !== 1"
                    :checked="item.show"
                    :disabled="disabledItem(item)"
                    shape="circle"
                    active-color="#FF5628"
                    :icon-size="13"
                    :size="22"
                    @change="onCheckboxChange(item)"
                  />
                </div>
                <div v-if="index !== filteredDataList.length - 1" class="line ml32"></div>
              </div>
            </scroll-view>
          </u-checkbox-group>
          <div style="height: 120rpx"></div>
          <view class="bottom-button pt18 flex align-items-center justify-content-center pl24 pr24">
            <button :loading="loadingButton" class="bottom-button-1 mb18 cfff" @click="onSave">
              <span class="relative" style="top: -2rpx">确认报名</span>
            </button>
          </view>
        </div>
      </template>
      <view class="image-close" @click="onClose"></view>
    </u-popup>
    <auth-dou-popup ref="authDouPopup" :parent-page="INCOME_ACTIVITY_ADD_DOU" @success="onSuccess" />
  </view>
</template>

<script>
import { getAuthListV2, signUp } from '../service/index'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { addIndex, filter, includes, map, pluck } from 'ramda'
import { INCOME_ACTIVITY_ADD_DOU } from '@/utils/const/parent-page'
import { showToast } from '@/utils/tools'
import { it } from 'partial-application.macro'

const MAXIMUM_DK_QUANTITY = 10
const MAXIMUM_TOTAL_QUANTITY = 50
export default {
  name: 'AddAuthorPopup',
  components: {
    AuthDouPopup
  },
  props: {
    zIndex: {
      type: Number,
      default: 10075
    },
    overlayZIndex: {
      type: Number,
      default: 10070
    },
    // 当前已报名的抖音号数量
    currentSignedCount: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      MAXIMUM_DK_QUANTITY,
      MAXIMUM_TOTAL_QUANTITY,
      INCOME_ACTIVITY_ADD_DOU,
      show: false,
      dataList: [],
      loading: false,
      loadingButton: false,
      checked: true,
      searchKeyword: '', // 搜索关键词
      authPermissions: [
        { icon: require('@cdn?07b70e273f76'), text: '橱窗高佣保障，定向链接不会被替换' },
        { icon: require('@cdn?07b70e273f76'), text: '400w+高佣选品库，一键领样/加橱窗' },
        { icon: require('@cdn?07b70e273f76'), text: '同步账号基础信息及查看账号运营数据' },
        { icon: require('@cdn?07b70e273f76'), text: '管理账号橱窗，免费定制橱窗高佣' },
        { icon: require('@cdn?07b70e273f76'), text: '秒级订单监控，账号出单数据全掌握' },
        { icon: require('@cdn?07b70e273f76'), text: '海量免费原创素材下载，一键跟创热点视频' }
      ]
    }
  },
  computed: {
    checkboxValue() {
      return this.dataList |> filter(it.show) |> pluck('access_id')
    },
    // 过滤后的抖音号列表
    filteredDataList() {
      if (!this.searchKeyword.trim()) {
        return this.dataList
      }

      const keyword = this.searchKeyword.toLowerCase().trim()
      return this.dataList.filter((item) => {
        const nickname = (item.info?.nickname || '').toLowerCase()

        return nickname.includes(keyword)
      })
    }
  },
  methods: {
    // 格式化数值
    formatNumber(num) {
      if (num < 10000) {
        return num.toString()
      } else {
        return (num / 10000).toFixed(2) + 'w'
      }
    },
    onSuccess() {
      this.getData()
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    onOpen() {
      if (this.show) return
      this.getData()
      this.show = true
    },
    onClose() {
      this.show = false
      // 清空搜索关键词
      this.searchKeyword = ''
      // 解决添加橱窗弹窗关闭时数据清空短暂出现空数据闪烁问题
      setTimeout(() => {
        this.dataList = []
      }, 300)
    },
    onClickRadio(item) {
      if (this.loading) return
      if (item.access_id === 0 || item.access_id === '') return
      let ids = this.dataList |> filter((n) => n.show) |> pluck('access_id')

      // 如果是要选中这个项目
      if (!item.show) {
        // 检查单次选择数量限制
        if (ids.length > MAXIMUM_DK_QUANTITY) {
          uni.showToast({
            title: `最多选择${MAXIMUM_DK_QUANTITY}个抖音号，请重新勾选`,
            icon: 'none'
          })
          return
        }

        // 检查总数限制
        if (this.currentSignedCount + ids.length > MAXIMUM_TOTAL_QUANTITY) {
          uni.showToast({
            title: `最多报名${MAXIMUM_TOTAL_QUANTITY}个抖音号，当前已报名${this.currentSignedCount}个`,
            icon: 'none'
          })
          return
        }
      }

      item.show = !item.show
    },
    addUser() {
      this.$refs.authDouPopup.onOpen()
    },
    async onSave() {
      // 保存前再次检查总数限制
      if (this.currentSignedCount + this.checkboxValue.length > MAXIMUM_TOTAL_QUANTITY) {
        uni.showToast({
          title: `最多报名${MAXIMUM_TOTAL_QUANTITY}个抖音号，当前已报名${this.currentSignedCount}个`,
          icon: 'none'
        })
        return
      }

      if (this.checkboxValue.length === 0) {
        uni.showToast({
          title: '请选择要报名的抖音号',
          icon: 'none'
        })
        return
      }

      this.loadingButton = true
      try {
        const {
          data: { code, msg, data }
        } = await signUp({
          access_ids: this.checkboxValue,
          period: 101
        })

        // 处理接口返回结果
        if (code === 0) {
          const { success_list } = data

          if (success_list && success_list.length > 0) {
            // 报名成功
            uni.showToast({
              title: `报名成功`,
              icon: 'success',
              duration: 2000
            })

            this.$emit('signup-success')
            this.onClose()
          } else {
            // 没有成功也没有失败的情况
            uni.showToast({
              title: '报名失败，请重试',
              icon: 'none',
              duration: 2000
            })
          }
        } else {
          // 接口返回错误
          uni.showToast({
            title: msg || '报名失败，请重试',
            icon: 'none',
            duration: 2000
          })
        }
      } catch (error) {
        console.log('🚀 ~ onSave ~ error:', error)
        uni.showToast({
          title: '网络错误，请重试',
          icon: 'none',
          duration: 2000
        })
      } finally {
        this.loadingButton = false
      }
    },
    async getData() {
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getAuthListV2({ all: true, sort_column: 'promotion', period: 101, with_dy_id: true }, false)
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        const { list } = data
        let mapIndexed = addIndex(map)
        this.dataList =
          list
          |> filter((n) => n.access_id !== 0 && n.access_id !== '' && n.author_id !== '')
          |> mapIndexed((item) => {
            item.show = false
            return item
          })
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    onCheckboxChange(item) {
      this.onClickRadio(item)
    },
    disabledItem(item) {
      return (
        item.access_id === 0 ||
        item.access_id === '' ||
        (!item.show && this.checkboxValue.length >= MAXIMUM_DK_QUANTITY)
      )
    }
  }
}
</script>

<style lang="scss" scoped>
// 搜索框样式
.search-container {
  .search-input-wrapper {
    position: relative;
    display: flex;
    height: 72rpx;
    padding: 0 24rpx;
    background: #f7f8fa;
    border: 2rpx solid #f7f8fa;
    border-radius: 40rpx;
    transition: border-color 0.3s ease;
    align-items: center;

    &:focus-within {
      background: #fff;
      border-color: #ff5628;
    }

    .search-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 16rpx;
      opacity: 0.6;
    }

    .search-input {
      flex: 1;
      height: 100%;
      font-size: 24rpx;
      color: #86909c;
      background: transparent;
      border: none;
      outline: none;

      &::placeholder {
        font-size: 24rpx;
        color: #86909c;
      }
    }
  }
}

.no-dy-div {
  .add-dy-btn {
    width: 654rpx;
    height: 88rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }

  .bottom-box {
    width: 80%;
    padding: 32rpx;
    margin-top: 48rpx;
    background: #f7f8fa;
    border-radius: 16rpx;
  }
}

.has-dy-div {
  .add-dy-btn {
    width: 180rpx;
    height: 56rpx;
    border: 2rpx solid rgb(255 86 40 / 50%);
    border-radius: 50rpx;
  }

  .item-box {
    height: 140rpx;
    background: rgb(255 255 255 / 90%);
    border-radius: 8rpx;

    .avatar-image {
      height: 76rpx;
      max-width: 76rpx;
      min-width: 76rpx;
      overflow: hidden;
      border-radius: 50%;
    }
  }

  .no-active {
    opacity: 0.5;
  }
}

.image-close {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  width: 48rpx;
  height: 48rpx;
  background: url('~@cdn?61465eb4821f') no-repeat;
  background-size: cover;
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    width: 100%;
    height: 84rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }
}

.loading-container {
  min-height: 600rpx;
  padding: 40rpx 32rpx;
}

::v-deep .u-btn {
  padding: 0;
  border-radius: 50rpx 0 0 50rpx !important;
}
</style>
