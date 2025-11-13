<!-- 粉丝画像 -->
<template>
  <div class="mt-28">
    <div v-if="isShowFans" class="bg-#fff rounded-20 py-60 px-24 box-border">
      <template>
        <div class="block block-border">
          <div class="fans-title">画像预览</div>
          <div class="mt24 flex flex-flow-row-wrap fs26">
            <div v-if="femaleMale" class="people-tag">{{ femaleMale }}</div>
            <div v-if="ageRanking" class="people-tag">{{ ageRanking }}</div>
            <div v-if="provinceRanking" class="people-tag">{{ provinceRanking }}</div>
            <div v-if="cityRanking" class="people-tag">{{ cityRanking }}</div>
          </div>
        </div>
      </template>
      <template v-if="gender.female > 0 || gender.male > 0">
        <div class="block" :class="{ 'block-border': isShowMore }">
          <div class="fans-title">性别分布</div>
          <div class="mt-24 flex-between font-600 fs28">
            <div class="c-[#08d281] num-font">男 {{ gender.male.toFixed(0) }}%</div>
            <div class="c-[#f71d64] num-font">女 {{ gender.female.toFixed(0) }}%</div>
          </div>
          <div class="w-full h-24 rounded-30 bg-[#1aee99] relative mt-8">
            <div
              class="absolute right-0 top-0 h-24 rounded-24 bg-[#ff5047]"
              :style="'width: ' + gender.female + '%'"
            ></div>
          </div>
        </div>
      </template>
      <template v-if="isShowMore">
        <template v-if="ageList.length > 0">
          <div class="block block-border">
            <div class="fans-title">年龄分布</div>
            <div class="mt10 cmm-watermark">
              <uni-ec-canvas
                ref="uni-ec-canvas"
                class="uni-ec-canvas-age"
                :canvas-id="'uni-ec-canvas-age'"
                :ec="setData()"
              ></uni-ec-canvas>
            </div>
          </div>
        </template>
        <template v-if="provinceList.length > 0">
          <div class="block">
            <div class="flex align-items-center justify-content-space-between">
              <div class="fans-title">地域分布</div>
              <div class="flex-shrink-0 ui-subsection-people" style="width: 228rpx">
                <u-subsection
                  :list="cityAndProList"
                  :current="proOrCity"
                  bg-color="#ECEDEE"
                  active-color="#000000"
                  @change="cityOrProChoose"
                ></u-subsection>
              </div>
            </div>
            <div class="mt30 area-box">
              <template v-if="proOrCity == 0">
                <div v-for="(item, index) in provinceList" :key="index" class="area-item">
                  <div class="name ellipsis-1">{{ item.title }}</div>
                  <div class="process-box">
                    <div class="process-article" :style="{ width: item.rate + '%' }"></div>
                  </div>
                  <div class="fs24 c999 flex-1 text-align-right">{{ item.rate }}%</div>
                </div>
              </template>
              <template v-if="proOrCity == 1">
                <div v-for="(item, index) in cityList" :key="index" class="area-item">
                  <div class="name ellipsis-1">{{ item.title }}</div>
                  <div class="process-box">
                    <div class="process-article" :style="{ width: item.rate + '%' }"></div>
                  </div>
                  <div class="fs24 c999 flex-1 text-align-right">{{ item.rate }}%</div>
                </div>
              </template>
            </div>
          </div>
        </template>
      </template>
      <div class="flex-center" @click="isShowMore = !isShowMore">
        <div class="c999 fs24">{{ isShowMore ? '收起' : '展开' }}</div>
        <img src="@cdn?9dbc50b447a1" class="w-32 h-32" :class="{ 'rotate-180': !isShowMore }" />
      </div>
    </div>
    <div
      v-else
      class="flex-col flex-center fs28 cfff pt-100 pb-140 bg-gradient-to-b from-[#FF3A3B] to-[#FF6D54] rounded-24"
    >
      <img src="@cdn?a33c99bceee9" class="w-258 h-258" />
      <div>小蝉暂未获取到您的粉丝画像</div>
      <div>暂无详细分析哦~</div>
    </div>
  </div>
</template>

<script>
import { fansDataAnalyse } from '@/services/module/product.js'
import echartOption from '../../../pagesA/chart-config/good/bar-chart-option'
import { descend, filter, map, sort, take, clone } from 'ramda'
import { it } from 'partial-application.macro'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'FansPortrait',
  components: {
    uniEcCanvas
  },
  props: {
    portrait: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      ageList: [],
      cityList: [],
      gender: {
        female: 0,
        male: 0
      },
      provinceList: [],
      cityAndProList: ['省份', '城市'],
      proOrCity: 0,
      isShowMore: false
    }
  },
  computed: {
    isShowFans() {
      const portrait = this.portrait
      return portrait.age.length || portrait.city.length || portrait.gender.length || portrait.province.length
    },
    femaleMale() {
      if (this.gender.female > 0 || this.gender.male > 0) {
        if (this.gender.female >= 55) return '女性最多'
        if (this.gender.male >= 55) return '男性最多'
        return '男女粉丝平均'
      }
      return ''
    },
    ageRanking() {
      return do {
        if (this.ageList.length > 0) {
          const list = this.ageList |> sort(descend(it.rate)) |> filter(it.rate > 0) |> take(2) |> map(it.title)
          return list.join('、') + '岁 居多'
        } else {
          ;('')
        }
      }
    },
    provinceRanking() {
      return do {
        if (this.provinceList.length > 0) {
          const list = this.provinceList |> sort(descend(it.rate)) |> take(3) |> map(it.title)
          return list.join('、') + '省 居多'
        } else {
          ;('')
        }
      }
    },
    cityRanking() {
      return do {
        if (this.cityList.length > 0) {
          const list = this.cityList |> sort(descend(it.rate)) |> take(3) |> map(it.title)
          return list.join('、') + '市 居多'
        } else {
          ;('')
        }
      }
    },
    maleNum() {
      return Math.floor(this.gender.male / 10)
    },
    femaleNum() {
      return Math.floor(this.gender.female / 10)
    },
    peoplePercentage() {
      return this.gender.male * 10 - Math.floor(this.gender.male / 10) * 100
    }
  },
  watch: {
    portrait: {
      handler() {
        this.getFansData()
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    async getFansData() {
      const data = this.portrait
      if (data.age && data.age.length) {
        this.ageList = data.age.slice(0, 10).map((item) => {
          return {
            ...item,
            rate: (item.rate * 100).toFixed(0)
          }
        })
      }
      if (data.gender && data.gender.length) {
        this.gender = {
          female: data.gender.filter((item) => item.title === 'female')[0].rate * 100,
          male: data.gender.filter((item) => item.title === 'male')[0].rate * 100
        }
      }
      if (data.city && data.city.length) {
        this.cityList = data.city.slice(0, 10).map((item) => {
          return {
            ...item,
            rate: (item.rate * 100).toFixed(0)
          }
        })
      }
      if (data.province && data.province.length) {
        this.provinceList = data.province.slice(0, 10).map((item) => {
          return {
            ...item,
            rate: (item.rate * 100).toFixed(0)
          }
        })
      }
    },
    setData() {
      return echartOption(this.ageList, 'rate', 'title', '占比', true)
    },
    cityOrProChoose(val) {
      this.proOrCity = val
    }
  }
}
</script>

<style lang="scss" scoped>
.fans-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.block {
  padding-bottom: 32rpx;
}

.block-border {
  border-bottom: 2rpx solid #f1f1f1;
}

.block:not(:first-of-type) {
  padding-top: 32rpx;
}

.split-line {
  height: 2rpx;
  background: #f1f1f1;
}

.people-tag {
  height: 48rpx;
  padding: 0 16rpx;
  margin-right: 10rpx;
  margin-bottom: 14rpx;
  line-height: 48rpx;
  color: #8f959e;
  text-align: center;
  background: #f5f6f7;
  border-radius: 24rpx;
}

.people-img {
  width: 32rpx;
  height: 54rpx;

  &:not(:last-child) {
    margin-right: 8rpx;
  }

  &.feman-bg {
    background: url('~@cdn?f858c3104f3b') 100%/100% 100% no-repeat;
  }
}

.uni-ec-canvas-age {
  display: block;
  width: 100%;
  height: 400rpx;
}

.area-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 38rpx 64rpx;

  .area-item {
    display: flex;
    align-items: center;

    .name {
      width: 80rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #999;
    }

    .process-box {
      position: relative;
      width: 120rpx;
      height: 24rpx;
      overflow: hidden;
      background: #ecedee;
      border-radius: 12rpx;

      .process-article {
        height: 100%;
        background: linear-gradient(270deg, #ffa27b 0%, #ff4545 100%);
        border-radius: 12rpx;
      }
    }
  }
}
</style>
