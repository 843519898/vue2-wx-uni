<template>
  <u-popup
    :show="show"
    mode="bottom"
    safe-area-inset-bottom
    round="16rpx"
    :close-on-click-overlay="false"
    @close="onClose"
    @touchmove.stop.prevent
  >
    <div v-if="!isLoadingData">
      <div style="height: 1100rpx" class="pt80">
        <div class="fs44 font-weight-600 c333 text-align-center">正在为你匹配选品官</div>
        <div class="mt40 text-align-center c999 fs24">带货方向分析中…</div>
        <div class="mt46 flex justify-content-center align-items-center">
          <div class="mr40">
            <img :src="avatar" style="width: 156rpx; height: 156rpx; border-radius: 50%" />
          </div>
          <circular-loading></circular-loading>
          <div class="ml40">
            <img src="@cdn?2ea086156f67" style="width: 156rpx; height: 156rpx; border-radius: 50%" />
          </div>
        </div>
      </div>
    </div>
    <transition name="fade">
      <div v-if="isLoadingData">
        <div class="pt32 text-align-center font-weight-600 fs44">匹配成功</div>
        <div class="w100p relative pt48 pl40 pr40 flex align-items-center">
          <image :src="require('@cdn?2ea086156f67')" style="width: 112rpx; height: 112rpx" />
          <div
            class="flex-1 ml30 pt22 pl32 pr32 pb22"
            style="background: rgb(216 216 216 / 20%); border-radius: 16rpx"
          >
            <div class="fs32 c333 font-weight-600">Hi，我是专属选品官-小蝉同学</div>
            <div class="c333 fs26 mt8">
              {{ priceList.length === 0 ? '我需要您提供一下带货类目' : '我将从以下几个带货方向为你选品' }}
            </div>
          </div>
        </div>
        <scroll-view v-if="priceList.length === 0" scroll-y class="categoryList">
          <div class="flex align-items-center flex-flow-row-wrap pt50 pl40 pr40">
            <div
              v-for="(item, index) in categoryList"
              :key="index"
              class="br60 text-align-center lh60 mb32 mr10 c333 fs24 categoryItem"
              :class="{ categoryItemCheck: item.check }"
              @click="selecteCategory(item)"
            >
              {{ item.name }}
            </div>
          </div>
        </scroll-view>
        <div v-else class="pl24 pr24 pt32">
          <scroll-view scroll-y class="categoryList">
            <div style="height: 2rpx; background: rgb(151 151 151 / 10%)"></div>
            <div class="flex justify-content-space-between mt38 mb16">
              <div class="font-weight-600 fs32 c333">带货类目</div>
              <!--              <div class="fs24 font-weight-600 c999" @click="onJumpEdit">修改</div>-->
            </div>
            <div class="formBox w100p br16 relative">
              <div class="pieBox flex align-items-center">
                <!-- 移除echart组件，使用简单的图表占位 -->
                <div class="chart-placeholder w50p h100p flex-center bg-gray-100 rounded-12">
                  <text class="text-gray-500 text-24">图表数据</text>
                </div>
                <div class="w50p h100p flex align-items-center justify-content-center">
                  <div>
                    <div
                      v-for="(item, index) in take(3)(categoryList)"
                      :key="index"
                      class="flex align-items-center mb16"
                    >
                      <div
                        :style="'width: 16rpx;height: 16rpx;background: ' + item.color"
                        class="br50p mr10"
                      ></div>
                      <text class="fs24">{{ item.name }} {{ (item.rate * 100).toFixed(2) }}%</text>
                    </div>
                  </div>
                </div>
              </div>
              <div style="height: 2rpx; background: rgb(151 151 151 / 10%)" class="mt32"></div>
              <div class="flex justify-content-space-between mt38 mb16">
                <div class="font-weight-600 fs32 c333">价格偏好</div>
                <!--                <div class="fs24 font-weight-600 c999" @click="onJumpEdit">修改</div>-->
              </div>
              <div class="pl40 pr32">
                <div v-for="(item, index) in priceList" :key="index" class="flex align-items-center mb16">
                  <span :style="'width: 16rpx;height: 16rpx;background: ' + item.color" class="br50p"></span>
                  <text style="min-width: 120rpx" class="ml10 mr10 fs24">{{ item.name }}</text>
                  <div style="height: 24rpx; background: rgb(216 216 216 / 20%)" class="flex-1 br24">
                    <div
                      class="br24"
                      :style="'height: 24rpx;width: ' + item.rate * 100 + '%;' + 'background: ' + item.color"
                    ></div>
                  </div>
                  <text class="fs24 ml16 text-align-right" style="min-width: 82rpx"
                    >{{ (item.rate * 100).toFixed(2) }}%</text
                  >
                </div>
              </div>
              <div style="height: 2rpx; background: rgb(151 151 151 / 10%)" class="mt32"></div>
              <div class="flex justify-content-space-between mt38">
                <div class="font-weight-600 fs32 c333">常带商品</div>
                <!--                <div class="fs24 font-weight-600 c999" @click="onJumpEdit">修改</div>-->
              </div>
              <div class="pl40 pr32 pt20">
                <div class="flex align-items-center flex-flow-row-wrap">
                  <div
                    v-for="(item, index) in take(5)(oftenUseList)"
                    :key="index"
                    class="c333 fs24 pl8 pr8 pt4 pb4 br6 mr16 mt16 sortItem"
                  >
                    {{ item }}
                  </div>
                </div>
              </div>
            </div>
          </scroll-view>
        </div>
        <div class="w100p pb36 pt32 text-align-center relative">
          <div v-if="categoryList.length === 0" class="mask"></div>
          <div
            class="flex align-items-center justify-content-center cfff br88 fs32 font-weight-600 m-auto"
            style="width: 380rpx; height: 88rpx; background: #ff5628"
            @click="getTodayGoods(false, false, true)"
          >
            获得专属商品推荐
          </div>
        </div>
      </div>
    </transition>
  </u-popup>
</template>

<script>
import Vue from 'vue'
import { getRecommendCategory, initPreference } from '@/services/module/product'
import { addIndex, ascend, descend, filter, forEach, join, map, prop, slice, sort, split, take } from 'ramda'
import CircularLoading from '../common/circular-loading'
import { trackEvent } from '../../common/event'
import { mapGetters } from 'vuex'

export default {
  name: 'HomeRangePopup',
  components: { CircularLoading },
  props: {},
  data() {
    return {
      show: false,
      priceList: [],
      categoryList: [],
      oftenUseList: [],
      authorId: '',
      avatar: '',
      isLoadingData: false
    }
  },
  computed: {
    ...mapGetters('share', ['homeShareInfo'])
  },

  mounted() {
    // this.getCategory()
  },
  methods: {
    take,
    async open(row) {
      this.avatar = row.avatar
      this.authorId = row.author_id
      this.show = true
      setTimeout(() => {
        this.isLoadingData = true
      }, 3000)
      await this.getCategory()
      await this.getTodayGoods(false, true)
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    },
    //echarts
    setData() {
      return echartOption(this.categoryList |> slice(0, 3) |> sort(ascend(prop('rate'))))
    },
    initedChart(myChart) {
      let index = 2
      // myChart.dispatchAction({
      //   type: 'highlight',
      //   seriesIndex: 0,
      //   dataIndex: 2
      // })
      // 当鼠标移入时，如果不是第一项，则把当前项置为选中，如果是第一项，则设置第一项为当前项
      // myChart.on('click', function (e) {
      //   myChart.dispatchAction({
      //     type: 'downplay',
      //     seriesIndex: 0,
      //     dataIndex: 0
      //   })
      //   if (e.dataIndex != index) {
      //     myChart.dispatchAction({
      //       type: 'downplay',
      //       seriesIndex: 0,
      //       dataIndex: index
      //     })
      //   }
      //   if (e.dataIndex == 0) {
      //     myChart.dispatchAction({
      //       type: 'highlight',
      //       seriesIndex: 0,
      //       dataIndex: e.dataIndex
      //     })
      //   }
      // })
    },
    async getCategory() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getRecommendCategory({
          authorId: this.authorId //  61054849366  '2384194153219051'  'this.authorId'
        })
        if (errCode !== 0) {
          uni.showToast({ title: errMsg, icon: 'none' })
          return
        }
        this.categoryList =
          data?.cate_name_partition
          |> sort(descend(prop('rate')))
          |> forEach((item) => {
            item.check = false
          })
        const colorObj = {
          0: '#FF5628',
          1: '#4B90FF',
          2: '#FFBD28'
        }
        const mapIndexed = addIndex(map)
        this.categoryList =
          this.categoryList
          |> mapIndexed((i, index) => {
            if (index > 2) {
              return i
            }
            i.color = colorObj[index]
            return i
          })
        this.priceList =
          data?.price_partition
          |> sort(descend(prop('rate')))
          |> slice(0, 3)
          |> forEach((item) => {
            item.color = '#E3E3E3'
          })
        this.priceList[0].color = '#FF5628'
        this.oftenUseList = data?.sec_cate_name_partition |> split(',')
      } catch (e) {
        console.log(e)
      }
    },
    //选择分类
    selecteCategory(item) {
      let checkLen = this.categoryList.filter((item) => item.check).length
      checkLen = item.check ? checkLen - 1 : checkLen + 1
      if (checkLen > 3) {
        uni.showToast({ title: '最多选择三个带货类目', icon: 'none' })
        return
      }
      if (checkLen < 1) {
        uni.showToast({ title: '至少选择一个带货类目', icon: 'none' })
        return
      }
      item.check = !item.check
    },
    //获取今日商品推荐
    async getTodayGoods(isGo = false, is_first_category_name = false, isButton = false) {
      if (isButton) {
        trackEvent('选品', '点击', '冷启动弹窗-获取推荐')
        if (this.priceList.length > 0) {
          this.onClose()
          this.$emit('getGoodsRecommend')
          return
        }
      }
      try {
        let category_name = ''
        let price_min = 0
        let price_max = 0
        if (this.priceList.length > 0) {
          category_name = this.categoryList[0].name
          let tempPrice = this.priceList[0].name
          price_min = parseInt(tempPrice.split('-')[0])
          price_max = parseInt(tempPrice.split('-')[1])
        } else {
          category_name = is_first_category_name
            ? '日用百货'
            : this.categoryList |> filter((item) => item.check) |> map((item) => item.name) |> join(',')
          if (!category_name) {
            uni.showToast({
              title: '请选择带货类目后继续',
              icon: 'none'
            })
            return
          }
        }
        const {
          data: { errCode, data, errMsg }
        } = await initPreference({
          category_name: category_name,
          author_id: this.authorId,
          price_min,
          price_max,
          origin_preference_key: this.oftenUseList |> join(','),
          invitation_record_id: this.homeShareInfo.invitation_record_id,
          preference_officer_id: this.homeShareInfo.WxId
        })
        if (is_first_category_name) {
          return
        }
        if (errCode !== 0) {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
        this.onClose()
        this.$emit('getGoodsRecommend')
      } catch (e) {
        console.log(e)
      }
    },
    onJumpEdit() {
      uni.navigateTo({
        url: '/pagesA/myDirection/myDirection?toAdd=1'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.categoryList {
  max-height: 800rpx;
  min-height: 800rpx;

  .categoryItem {
    width: 31%;
    height: 60rpx;
    margin-right: 16rpx;
    border: 1rpx solid #d1d1d1;

    &:nth-child(3n) {
      margin-right: 0;
    }
  }

  .categoryItemCheck {
    color: #ff5110;
    background: #fff6f3;
    border: 1rpx solid #ff5110;
  }
}

.formBox {
  min-height: 606rpx;

  .pieBox {
    width: 100%;
    min-height: 260rpx;

    .uni-ec-canvas {
      display: block;
      width: 50%;
      height: 260rpx;
    }
  }
}

.mask {
  position: absolute;
  top: -30rpx;
  left: 0;
  width: 100%;
  height: 60rpx;
  background: linear-gradient(rgb(255 255 255 / 0%), rgb(255 255 255));
}

.sortItem {
  padding: 10rpx 26rpx;
  background: rgb(216 216 216 / 20%);
  border-radius: 16rpx;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
  opacity: 0;
}
</style>
