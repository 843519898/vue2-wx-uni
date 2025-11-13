<template>
  <div>
    <div
      v-if="overTop"
      :style="{
        height: topFoldHeight + 'rpx',
        boxShadow: overTop && !overTimeBottom ? '0 3px 11px rgb(147 147 147 / 15%)' : 'none'
      }"
      class="top-card-fold flex w100p"
    >
      <div
        class="flex justify-content-center align-items-center flex-1"
        :style="{ filter: topIconFlag ? 'blur(4px)' : 'none' }"
      >
        <div style="width: 56rpx; height: 56rpx">
          <img class="w100p h100p br58" :src="item.author_avatar" alt="" />
        </div>
        <div class="c333 fs28 font-weight-600 ellipsis-1 flex-1 ml22 pr20">
          {{ item.author_nickname }}
        </div>
      </div>
      <div style="width: 32rpx; height: 32rpx" class="flex mr30 br32" @click="toggleTopFold">
        <img v-if="!topIconFlag" class="w100p h100p" src="@cdn?2e060cf312d0" alt="" />
        <img v-else class="w100p h100p" src="@cdn?9bd7f3a33e89" alt="" />
      </div>
    </div>
    <div :style="{ height: topUnFoldHeight + 'rpx' }" class="top-card-unfold">
      <div>
        <div class="flex relative align-items-center">
          <div style="width: 56rpx; height: 56rpx">
            <img class="w100p h100p br56" :src="item.author_avatar" alt="" />
          </div>
          <div class="flex flex-1 ml24">
            <div class="c333 fs28 font-weight-500 ellipsis-1">
              {{ item.author_nickname }}
            </div>
          </div>
          <div class="watermark">
            <img style="width: 180rpx; height: 100rpx" src="@cdn?49a229b6f15a" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { lastNDay, todayday, yesterday } from '@/utils/date'
import { cmmRoutes } from '@/routes'
import { FROMINDEX_MINIPROGRAM_BOMB_LIST } from '@/utils/const/from-index'

export default {
  name: 'TopTitle',
  props: {
    topUnFoldHeight: {
      type: Number
    },
    topFoldHeight: {
      type: Number
    },
    overTop: {
      type: Boolean
    },
    overTimeBottom: {
      type: Boolean
    },
    item: {
      type: Object
    }
  },
  data() {
    return {
      show: false,
      cutsomClick: false,
      topIconFlag: false,
      current: 0,
      tabsHeight: 100,
      defaultDate: todayday(),
      tabList: [
        {
          name: '今天',
          id: '1',
          key: '1'
        },
        {
          name: '昨天',
          id: '2',
          key: '-1'
        },
        {
          name: '近7天',
          id: '3',
          key: '7'
        },
        {
          name: '近30天',
          id: '4',
          key: '30'
        },
        {
          name: '近60天',
          id: '5',
          key: '60'
        },
        {
          name: '近90天',
          id: '6',
          key: '90'
        },
        {
          name: '',
          id: '7',
          key: '-1'
        }
      ]
    }
  },
  mounted() {
    console.log('你在哪', this.overTop)
  },
  methods: {
    getNumberShow,
    toggleTopFold() {
      this.topIconFlag = !this.topIconFlag
    },
    confirmDate(e) {
      this.cutsomClick = true
      this.defaultDate = e
      this.current = 6
      this.show = false
      this.$emit('date', this.defaultDate, '日')
    },
    onChangeTabs({ index }) {
      if (index == 6) {
        return
      }
      this.show = false
      this.cutsomClick = false
      this.current = index
      let res = []
      if (index === 0) {
        res = todayday()
      } else if (index === 1) {
        res = yesterday()
      } else {
        res = lastNDay(this.tabList[index].key, true, false)
      }
      let type = '日'
      if (['昨天', '今天'].includes(this.tabList[this.current].name)) {
        type = '时'
      }
      console.log('我是标准', res)
      this.$emit('date', res, type)
    },
    goToDetail({ product_id, product_url }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROMINDEX_MINIPROGRAM_BOMB_LIST
        },
        {
          cover: product_url ?? ''
        }
      )
    },
    showDateChoose() {
      this.show = true
    }
  }
}
</script>

<style lang="scss" scoped>
.top-card-unfold {
  padding: 32rpx 24rpx 0;
  background-color: #fff;
  box-sizing: border-box;
}

.top-card-fold {
  position: fixed;
  top: 0;
  z-index: 20000;
  display: flex;
  padding: 24rpx 32rpx;
  background-color: #fff;
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
  //border-radius: 0 0 24rpx 24rpx;
}

.watermark {
  position: absolute;
  right: 0;
  bottom: -50rpx;
}
</style>
