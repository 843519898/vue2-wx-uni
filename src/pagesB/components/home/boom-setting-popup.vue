<template>
  <u-popup
    :show="popupSettingBooleam"
    mode="bottom"
    :round="24"
    :closeable="true"
    safe-area-inset-bottom
    :duration="duration"
    @close="popupClose"
  >
    <div class="p32">
      <div class="c333 fs36 font-weight-600 flex align-items-center">
        【<span class="ellipsis-1" style="max-width: 300rpx">{{ author_name }}</span
        >】爆品设置
      </div>
      <div class="mt40 c666 fs28 font-weight-600">商品销量</div>
      <div class="fs24 c999 mt8">当日TA的某一商品销量达到设定值时则定义为爆款商品</div>
      <div class="flex align-items-center mt34">
        <!-- <u-number-box size="24" v-model="sales_num"
          input-width="100" input-height="60" :step="50"
        ></u-number-box> -->
        <cx-number-box
          v-model.number="sales_num"
          :min="100"
          @inputFocus="inputFocus"
          @inputBlur="inputKeyBoardHeight = 0"
        ></cx-number-box>
        <div class="c999 fs24 ml16">只允许设定100～99999区间</div>
      </div>
      <div class="pb32"></div>
    </div>
    <div class="popup-btn-box pt18 pb18 flex justify-content-center">
      <div class="footer-btn edit-btn" @click="popupSettingBooleam = false">取消</div>
      <div class="footer-btn add-talent-btn" @click="saveSetting">确定</div>
    </div>
    <div :style="{ height: inputKeyBoardHeight + 'px', width: '40px' }"></div>
  </u-popup>
</template>

<script>
import CxNumberBox from '@/components/common/cx-number-box'
import { blastSetting } from '@/services/module/see-hot-goods.js'

export default {
  components: { CxNumberBox },
  data() {
    return {
      popupSettingBooleam: false,
      inputKeyBoardHeight: 0,
      settingLoading: false,
      sales_num: 0,
      author_id: '',
      author_name: '',
      duration: 250
    }
  },
  mounted() {
    let platform = uni.getSystemInfoSync().platform
    if (platform == 'android') {
      this.duration = 0
    }
  },
  methods: {
    open({ sales_num, author_id, author_name = '' }) {
      if (author_name) {
        this.author_name = author_name
      }
      this.sales_num = sales_num
      this.author_id = author_id
      this.popupSettingBooleam = true
    },
    inputFocus(val) {
      this.inputKeyBoardHeight = val
    },
    async saveSetting() {
      if (this.sales_num > 99999) {
        uni.showToast({
          title: '最大值不能超过99999',
          icon: 'none'
        })
        return false
      }
      if (this.sales_num < 100) {
        uni.showToast({
          title: '最小值不能小于100',
          icon: 'none'
        })
        return false
      }
      if (this.settingLoading) return false
      this.settingLoading = true
      try {
        const {
          data: { errCode, errMsg }
        } = await blastSetting({
          author_id: this.author_id + '',
          sales_num: this.sales_num - 0
        })
        if (errCode === 0) {
          uni.showToast({
            title: '修改成功！',
            icon: 'none'
          })

          this.$emit('ok', this.sales_num)
          this.popupSettingBooleam = false
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.settingLoading = false
      }
    },
    popupClose() {
      this.$emit('close')
      this.popupSettingBooleam = false
    }
  }
}
</script>

<style lang="scss" scoped>
.popup-btn-box {
  border-top: 1px solid #f1f1f1;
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
</style>
