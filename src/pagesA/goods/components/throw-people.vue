<template>
  <div
    v-if="gender.female > 0 || gender.male > 0 || ageList.length > 0 || provinceList.length > 0"
    class="details-card"
  >
    <template v-if="!show_types.length || show_types.includes('crowd')">
      <div class="block">
        <div class="details-title flex justify-between items-center">
          <div>投放人群参考</div>
          <div @click="onClickRoi">
            <span class="text-primary text-24 font-400">算一算ROI保本值</span>
            <img src="@cdn?e7ca9d99a5b6" class="w-20 h-20 relative top-2" />
          </div>
        </div>
        <div class="mt30 flex flex-flow-row-wrap fs26">
          <div v-if="femaleMale" class="people-tag">{{ femaleMale }}</div>
          <div v-if="ageRanking" class="people-tag">{{ ageRanking }}</div>
          <div v-if="provinceRanking" class="people-tag">{{ provinceRanking }}</div>
          <div v-if="cityRanking" class="people-tag">{{ cityRanking }}</div>
        </div>
      </div>
    </template>
    <template
      v-if="(!show_types.length || show_types.includes('gender')) && (gender.female > 0 || gender.male > 0)"
    >
      <div class="block">
        <div class="details-title">性别分布</div>
        <div class="mt25 flex justify-content-space-between align-items-center">
          <div class="fs28 font-weight-600" style="color: #3f92fe">{{ gender.male }}%</div>
          <div class="flex">
            <img
              v-for="(item, index) in maleNum"
              :key="'male-' + index"
              src="@cdn?656d9bf36cc8"
              class="people-img"
              alt=""
            />
            <div class="people-img relative feman-bg">
              <div class="overflow-hidden" :style="{ width: peoplePercentage + '%' }">
                <img src="@cdn?656d9bf36cc8" class="people-img" />
              </div>
            </div>
            <img
              v-for="(item, femaleIndex) in femaleNum"
              :key="'female-' + femaleIndex"
              src="@cdn?f858c3104f3b"
              class="people-img"
              alt=""
            />
          </div>
          <div class="fs28 font-weight-600" style="color: #f71d64">{{ gender.female }}%</div>
        </div>
      </div>
    </template>
    <template v-if="(!show_types.length || show_types.includes('age')) && ageList.length > 0">
      <div class="block">
        <div class="details-title">年龄分布</div>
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
    <template v-if="(!show_types.length || show_types.includes('province')) && provinceList.length > 0">
      <div class="block">
        <div class="flex align-items-center justify-content-space-between">
          <div class="details-title">地域分布</div>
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
              <div class="fs24 flex-1 text-align-right" style="color: #202629">{{ item.rate }}%</div>
            </div>
          </template>
          <template v-if="proOrCity == 1">
            <div v-for="(item, index) in cityList" :key="index" class="area-item">
              <div class="name ellipsis-1">{{ item.title }}</div>
              <div class="process-box">
                <div class="process-article" :style="{ width: item.rate + '%' }"></div>
              </div>
              <div class="fs24 flex-1 text-align-right" style="color: #202629">{{ item.rate }}%</div>
            </div>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { fansDataAnalyse } from '@/services/module/product.js'
import echartOption from '../../chart-config/good/bar-chart-option'
import { descend, filter, map, sort, take } from 'ramda'
import { it } from 'partial-application.macro'
import { showToast, getAppInlineH5Url } from '@/utils/tools'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'ThrowPeople',
  components: {
    uniEcCanvas
  },
  props: {
    product_id: {
      type: String
    },
    show_types: {
      type: Array,
      default: () => []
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
      proOrCity: 0
    }
  },
  computed: {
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
  mounted() {
    this.getFansData()
  },
  methods: {
    async getFansData() {
      const {
        data: { data, errCode, errMsg }
      } = await fansDataAnalyse({ promotion_id: this.product_id })
      if (errCode !== 0) {
        showToast(errMsg)
        return
      }
      if (!errCode) {
        this.ageList = this.reteINT(data.age)
        this.cityList = this.reteINT(data.city).slice(0, 10)
        if (data.gender.female > 0) {
          this.gender.female = Math.round(data.gender.female * 10) / 10
          this.gender.male = Math.round((100 - this.gender.female) * 10) / 10
        }
        this.provinceList = this.reteINT(data.province).slice(0, 10)
      }
    },
    reteINT(list) {
      return list.map((item) => {
        return {
          ...item,
          rate: Math.round(item.rate * 10) / 10
        }
      })
    },
    setData() {
      return echartOption(this.ageList, 'rate', 'title', '占比')
    },
    cityOrProChoose(val) {
      this.proOrCity = val
    },
    onClickRoi() {
      uni.navigateTo({
        url: `/pages_video_tools/tools/calculateRoi`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.block {
  padding-bottom: 60rpx;
  border-bottom: 2rpx solid #f1f1f1;
}

.block:last-of-type {
  padding-bottom: 0;
  border-bottom: none;
}

.block:not(:first-of-type) {
  padding-top: 40rpx;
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
      color: #666;
    }

    .process-box {
      position: relative;
      width: 146rpx;
      height: 16rpx;
      overflow: hidden;
      background: #ecedee;
      border-radius: 12rpx;

      .process-article {
        height: 100%;
        background: linear-gradient(270deg, #5adfca 0%, #2cb9a2 100%);
        border-radius: 12rpx;
      }
    }
  }
}
</style>
