<template>
  <div style="min-height: 100vh; padding-bottom: 144rpx; background: #f5f5f5" class="pt24">
    <view class="box pl24">
      <u-cell-group :border="false">
        <u-cell title="收货人姓名" :required="true" :arrow="false" style="height: 100rpx">
          <div slot="value" style="width: 440rpx">
            <u--input v-model="name" border="none" input-align="left" placeholder="请输入" />
          </div>
        </u-cell>
        <u-cell title="联系方式" :required="true" :border-top="false" :arrow="false" style="height: 100rpx">
          <div slot="value" style="width: 440rpx">
            <u--input v-model="phone" border="none" input-align="left" placeholder="请输入" />
          </div>
        </u-cell>
        <u-cell
          title="所在地区"
          :required="true"
          is-link
          :border-top="false"
          style="height: 100rpx"
          @click="onSelectRegion"
        >
          <div slot="value" style="width: 400rpx">
            <u--input
              slot="right-icon"
              v-model="address_info"
              border="none"
              :disabled="true"
              disabled-color="#FFF"
              placeholder="请选择"
              @click="onSelectRegion"
            />
          </div>
        </u-cell>
        <u-cell
          title="所在街道"
          :required="true"
          is-link
          :border-top="false"
          style="height: 100rpx"
          @click="onSelectStreet"
        >
          <div slot="value" style="width: 400rpx">
            <u--input
              slot="right-icon"
              v-model="street_info"
              border="none"
              :disabled="true"
              disabled-color="#FFF"
              placeholder="请选择"
              @click="onSelectStreet"
            />
          </div>
        </u-cell>
        <u-cell
          title="详细地址"
          :required="true"
          :border-bottom="false"
          :border-top="false"
          :arrow="false"
          style="height: 100rpx"
        >
          <div slot="value" style="width: 440rpx">
            <u--input
              slot="right-icon"
              v-model="address_detail"
              border="none"
              input-align="left"
              placeholder="请输入"
            />
          </div>
        </u-cell>
      </u-cell-group>
    </view>
    <view class="box pt24 pr24 pb24 pl24 flex justify-content-space-between align-items-center">
      <text class="fs28 c333">设置默认地址</text>
      <u-switch v-model="defaultSwitch" active-color="#FF7752" inactive-color="#f9f9f9"></u-switch>
    </view>
    <view class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom">
      <button class="bottom-button-1 mb18" @click="onDel">删除地址</button>
      <button :loading="loadingButton" class="bottom-button-2 mb18" @click="onSave">保存</button>
    </view>
    <u-picker
      v-if="renderPicker"
      :columns="filterRegion"
      :show="show"
      confirm-color="#FF7752"
      mode="multiSelector"
      :default-index="addressSelector"
      @confirm="confirmAddress"
      @change="columnchange"
      @cancel="show = false"
    ></u-picker>
    <u-picker
      :columns="[filterStreet]"
      :show="streetShow"
      :default-index="[street_index]"
      confirm-color="#FF7752"
      @confirm="confirmStreet"
      @cancel="streetShow = false"
    ></u-picker>
    <u-modal
      :show="showDel"
      title="提示"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="confirmDel"
      @cancel="showDel = false"
    >
      <div slot="default" class="text-align-center fs30 c666">是否删除该条地址</div>
    </u-modal>
    <back-app></back-app>
  </div>
</template>

<script>
import { addUserAddress, delUserAddress, editUserAddress } from '@/services/module/takeSample'
import regexp from '@/utils/regexp'
import { map, trim } from 'ramda'
import { mapActions, mapGetters, mapState } from 'vuex'

export default {
  name: 'AddressEdit',
  data() {
    return {
      loadingButton: false,
      name: '',
      phone: '',
      address_info: '',
      street_info: '',
      address_detail: '',
      defaultSwitch: false,
      show: false,
      streetShow: false,
      address_id: '',
      showDel: false,
      renderPicker: false
    }
  },
  computed: {
    ...mapState('region', ['street_index', 'street_id']),
    ...mapGetters('region', [
      'filterRegion',
      'address_code',
      'addressSelector',
      'address_str',
      'filterStreet',
      'street_str'
    ])
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', async (data) => {
      const { id, name, phone, address_info, address_detail, default_flag, address_code } = data.addressInfo ?? {}
      this.address_id = id
      this.name = name
      this.phone = phone
      this.address_detail = address_detail
      this.defaultSwitch = do {
        if (default_flag === 1) {
          true
        } else {
          false
        }
      }
      if (address_code) {
        //回显
        const initParams =
          address_code.split('/')
          |> map((item, index) => {
            item = +item
            return item
          })
        await this.init(initParams)
        this.address_info = this.address_str
        this.street_info = do {
          if (initParams.length === 4) {
            this.street_str
          } else {
            ;('')
          }
        }
      } else {
        await this.init([11, 110000, 110114])
      }
      this.renderPicker = true
    })
  },
  onHide() {
    // this.clearCache()
  },
  methods: {
    ...mapActions('region', [
      'changeProvinceId',
      'changeCityId',
      'changeAreaId',
      'init',
      'getStreet',
      'changeStreetId',
      'clearCache'
    ]),
    columnchange(e) {
      const { columnIndex, value, values, index } = e
      switch (columnIndex) {
        case 0:
          this.changeProvinceId(index)
          break
        case 1:
          this.changeCityId(index)
          break
        case 2:
          this.changeAreaId(index)
          break
      }
    },
    async onDel() {
      this.showDel = true
    },
    async confirmDel() {
      if (this.address_id) {
        const { address_id } = this
        try {
          const {
            data: { data, errCode, errMsg }
          } = await delUserAddress({ address_id })
          if (errCode != 0) {
            uni.showToast({
              title: '删除失败',
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: '删除成功',
            icon: 'none'
          })
        } catch (e) {
          console.log(e)
        } finally {
          uni.navigateBack({
            delta: 1
          })
        }
      } else {
        uni.showToast({
          title: '新增地址暂无删除',
          icon: 'none'
        })
      }
    },
    async onSave() {
      //效验规则
      if (!this.validate()) return
      this.loadingButton = true
      // 编辑地址
      if (this.address_id) {
        const obj = {
          address_id: this.address_id,
          name: this.name,
          phone: this.phone,
          address_info: this.address_info + '/' + this.street_str,
          address_detail: this.address_detail,
          default: do {
            if (this.defaultSwitch) {
              1
            } else {
              0
            }
          },
          address_code: this.address_code + '/' + this.street_id
        }
        console.log('obj', obj)
        try {
          const {
            data: { data, errCode, errMsg }
          } = await editUserAddress(obj)
          if (errCode != 0) {
            return
          }
          uni.showToast({
            title: '保存成功',
            icon: 'none',
            duration: 2000,
            success: () => {
              this.loadingButton = false
              // #ifdef MP-WEIXIN
              let pages = getCurrentPages() // 获取当前页面栈的实例，以数组形式按栈的顺序给出，第一个元素为首页，最后一个元素为当前页面。
              let nowPage = pages[pages.length - 1] //当前页页面实例
              let prevPage = pages[pages.length - 2] //上一页页面实例
              prevPage.$vm.otherFun(obj) // 給上一頁綁定方法otherFun,傳參otherFun
              // #endif
              uni.navigateBack({
                delta: 1
              })
            }
          })
        } catch (e) {
          console.log(e)
        }
        return
      }
      // 新增地址
      const obj = {
        name: this.name,
        phone: this.phone,
        address_info: this.address_info + '/' + this.street_str,
        address_detail: this.address_detail,
        default: do {
          if (this.defaultSwitch) {
            1
          } else {
            0
          }
        },
        address_code: this.address_code + '/' + this.street_id
      }
      console.log(obj)
      try {
        const {
          data: { data, errCode, errMsg }
        } = await addUserAddress(obj)
        if (errCode != 0) {
          return
        }
        uni.showToast({
          title: '保存成功',
          icon: 'none'
        })
        this.loadingButton = false
        // #ifdef MP-WEIXIN
        let pages = getCurrentPages() // 获取当前页面栈的实例，以数组形式按栈的顺序给出，第一个元素为首页，最后一个元素为当前页面。
        let nowPage = pages[pages.length - 1] //当前页页面实例
        let prevPage = pages[pages.length - 2] //上一页页面实例
        prevPage.$vm.otherFun(obj) // 給上一頁綁定方法otherFun,傳參otherFun
        // #endif
        uni.navigateBack({
          delta: 1
        })
      } catch (e) {
        console.log(e)
      }
    },
    // 效验规则
    validate() {
      if (!this.name) {
        uni.showToast({
          title: '请输入收货人姓名',
          icon: 'none'
        })
        return false
      }
      if (!this.phone) {
        uni.showToast({
          title: '请输入电话',
          icon: 'none'
        })
        return false
      } else if (!regexp.phone.test(this.phone |> trim())) {
        uni.showToast({
          title: '收货人手机号格式错误',
          icon: 'none'
        })
        return false
      }
      if (!this.address_info) {
        uni.showToast({
          title: '请选择所在地区',
          icon: 'none'
        })
        return false
      }
      if (!this.street_info) {
        uni.showToast({
          title: '请选择所在街道',
          icon: 'none'
        })
        return false
      }
      if (!this.address_detail) {
        uni.showToast({
          title: '请输入详细地址',
          icon: 'none'
        })
        return false
      }
      return true
    },
    onSelectRegion() {
      this.show = true
    },
    onSelectStreet() {
      if (!this.address_info) {
        uni.showToast({
          title: '请选择所在地区',
          icon: 'none'
        })
        return
      }
      this.streetShow = true
    },
    async confirmAddress({ indexs }) {
      await this.changeAreaId(indexs[2])
      this.address_info = this.address_str
      this.street_info = this.street_str
      this.show = false
    },
    confirmStreet({ indexs }) {
      this.changeStreetId(indexs[0])
      this.street_info = this.street_str
      this.streetShow = false
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  margin: 0 24rpx 24rpx;
  overflow: hidden;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #ff7752;
    background: rgb(255 135 85 / 24%);
    border: none;
    border-radius: 50rpx 0 0 50rpx;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }

  .bottom-button-2 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border: none;
    border-radius: 0 50rpx 50rpx 0;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
