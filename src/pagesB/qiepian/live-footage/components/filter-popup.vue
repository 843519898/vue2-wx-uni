<template>
  <div>
    <u-popup :show="show" mode="top" round="12" @close="close">
      <div>
        <div class="pl-32 pr-32 pt-24 pb-32" style="border-bottom: 2rpx solid #ebebeb">
          <TopUserInfo :details-info="detailsInfo" @videoFootage="$emit('videoFootage')" />
        </div>
        <div class="pl-32 pr-32 pt-32">
          <div class="grid grid-cols-3 gap-20">
            <div class="time-item" :class="{ check: formData.date_type == '4' }" @click="typeChange('4')">
              全部
            </div>
            <div class="time-item" :class="{ check: formData.date_type == '2' }" @click="typeChange('2')">
              近7天
            </div>
            <div class="time-item" :class="{ check: formData.date_type == '3' }" @click="typeChange('3')">
              近30天
            </div>
          </div>
          <div class="mt-20">
            <div class="grid grid-cols-3 gap-20">
              <div
                v-for="item in validDataList"
                :key="item"
                class="time-item"
                :class="{ check: formData.date == item }"
                @click="deteChange(item)"
              >
                {{ formatUnixTime(item, 'YYYY-MM-DD') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import TopUserInfo from './top-user-info.vue'
import { clone } from 'ramda'
import { formatUnixTime } from '@/utils/tools.js'
export default {
  components: {
    TopUserInfo
  },
  props: {
    validDataList: {
      default: () => [],
      type: Array
    }
  },
  data() {
    return {
      show: false,
      detailsInfo: {},
      formData: {
        date_type: '4'
      }
    }
  },
  methods: {
    formatUnixTime,
    close() {
      this.show = false
    },
    open(detailsInfo, formData) {
      this.detailsInfo = detailsInfo
      this.formData = clone(formData)
      this.show = true
    },
    timeChange(formData) {
      this.formData = formData
      this.changeAndClose()
    },
    typeChange(val) {
      this.formData.date_type = val
      this.formData.date = ''
      this.changeAndClose()
    },
    deteChange(val) {
      this.formData.date_type = '1'
      this.formData.date = val
      this.changeAndClose()
    },
    changeAndClose() {
      this.$emit('timeChange', this.formData)
      this.close()
    }
  }
}
</script>

<style lang="scss" scoped>
.time-item {
  height: 64rpx;
  font-size: 28rpx;
  line-height: 66rpx;
  color: #666;
  text-align: center;
  background: #f6f6f6;
  border: 2rpx solid #f6f6f6;
  border-radius: 65rpx;

  &.check {
    font-weight: 500;
    color: #ff5628;
    background: #fff1ee;
    border: 2rpx solid #ff5628;
  }
}
</style>
