<template>
  <div v-if="showGender || showAge || showProvince || showCrowd" class="details-card">
    <template v-if="showCrowd">
      <div class="block">
        <div class="details-title flex justify-between items-center">
          <div>投放人群参考</div>
        </div>
        <div class="mt30 flex flex-flow-row-wrap fs26">
          <div v-for="(item, index) in audienceTags" :key="index" class="people-tag">{{ item }}</div>
        </div>
      </div>
    </template>
    <template v-if="showGender">
      <div class="block">
        <div class="details-title">性别分布</div>
        <div class="mt25 flex justify-content-space-between align-items-center">
          <div class="fs28 font-weight-600" style="color: #3f92fe">{{ gender.male }}%</div>
          <div class="flex">
            <img v-for="(item, index) in maleNum" :key="index" src="@cdn?656d9bf36cc8" class="people-img" alt="" />
            <div class="people-img relative feman-bg">
              <div class="overflow-hidden" :style="{ width: peoplePercentage + '%' }">
                <img src="@cdn?b1604b1ca4bb" class="people-img" />
              </div>
            </div>
            <img v-for="item in femaleNum" :key="item" src="@cdn?68504fe1f583" class="people-img" alt="" />
          </div>
          <div class="fs28 font-weight-600" style="color: #f71d64">{{ gender.female }}%</div>
        </div>
      </div>
    </template>
    <template v-if="showAge">
      <div class="block">
        <div class="details-title">年龄分布</div>
        <div class="mt10 cxh-new-watermark">
          <uni-ec-canvas
            v-if="ageList.length"
            ref="uni-ec-canvas"
            class="uni-ec-canvas-age"
            :ec="setData()"
          ></uni-ec-canvas>
        </div>
      </div>
    </template>
    <template v-if="showProvince">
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
              <div class="name ellipsis-1">{{ item.name }}</div>
              <div class="process-box">
                <div class="process-article" :style="{ width: item.proportion + '%' }"></div>
              </div>
              <div class="fs24 flex-1 text-align-right" style="color: #202629">{{ item.proportion }}%</div>
            </div>
          </template>
          <template v-if="proOrCity == 1">
            <div v-for="(item, index) in cityList" :key="index" class="area-item">
              <div class="name ellipsis-1">{{ item.name }}</div>
              <div class="process-box">
                <div class="process-article" :style="{ width: item.proportion + '%' }"></div>
              </div>
              <div class="fs24 flex-1 text-align-right" style="color: #202629">{{ item.proportion }}%</div>
            </div>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { getProductAudienceAnalysis } from '@/services/module/xhs.js'
import echartOption from './bar-chart-option'
import { showToast } from '@/utils/tools'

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
      proOrCity: 0,
      audienceTags: []
    }
  },
  computed: {
    maleNum() {
      return Math.floor(this.gender.male / 10)
    },
    femaleNum() {
      return Math.floor(this.gender.female / 10)
    },
    peoplePercentage() {
      return this.gender.male * 10 - Math.floor(this.gender.male / 10) * 100
    },
    showGender() {
      return this.show_types.includes('gender') && (this.gender.female || this.gender.male)
    },
    showAge() {
      return this.show_types.includes('age') && this.ageList.length > 0
    },
    showProvince() {
      return this.show_types.includes('province') && this.provinceList.length > 0
    },
    showCrowd() {
      return this.show_types.includes('crowd') && this.audienceTags.length > 0
    }
  },
  mounted() {
    this.getFansData()
  },
  methods: {
    async getFansData() {
      const {
        data: { data, errCode, errMsg }
      } = await getProductAudienceAnalysis({ product_id: this.product_id })
      if (errCode !== 0) {
        showToast(errMsg)
        return
      }
      if (!errCode) {
        this.ageList = this.reteINT(data.age_data)
        this.cityList = this.reteINT(data.city_data).slice(0, 10)
        if (data.gender_data.length > 0) {
          this.gender.female = Math.round(+data.gender_data[0].proportion * 10) / 10
          this.gender.male = Math.round((100 - this.gender.female) * 10) / 10
        }
        this.audienceTags = data.audience_tags
        this.provinceList = this.reteINT(data.province_data).slice(0, 10)
      }
    },
    reteINT(list) {
      return list.map((item) => {
        return {
          ...item,
          rate: Math.round(item.proportion * 10) / 10
        }
      })
    },
    setData() {
      return echartOption(this.ageList, 'proportion', 'name', '占比', true)
    },
    cityOrProChoose(val) {
      this.proOrCity = val
    }
  }
}
</script>

<style lang="scss" scoped>
.cxh-new-watermark {
  position: relative;

  &::after {
    position: absolute;
    top: 66rpx;
    left: 100rpx;
    width: 132rpx;
    height: 50rpx;
    background: url('~@cdn?1a90cb20b05d') no-repeat;
    background-size: cover;
    content: ' ';
  }
}

.block {
  padding-bottom: 32rpx;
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
        background: linear-gradient(270deg, #ffa071 0%, #ff5628 100%);
        border-radius: 12rpx;
      }
    }
  }
}
</style>
