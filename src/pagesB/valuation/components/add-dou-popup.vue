<template>
  <div>
    <u-popup
      :show="show"
      :round="16"
      mode="bottom"
      :safe-area-inset-bottom="true"
      :overlay-style="{
        zIndex: 10070
      }"
      :z-index="10070"
      @close="onClose"
    >
      <div class="c333 font-weight-500 fs32 text-align-center pt26 pb26 relative">
        选择抖音号
        <img src="@cdn?13040e8428da" class="absolute w-24 h-24 top-36 right-24" @click="onClose" />
      </div>
      <scroll-view scroll-y class="h-600 w100p">
        <div
          v-for="(item, index) in douList"
          :key="index"
          class="flex justify-content-space-between align-items-center pr30 pl30 pt40 pb40"
          @click="onClickCheckBox(index)"
        >
          <div class="flex">
            <img :src="solveCdnImgUrlResize(80, item.info.avatar_medium)" class="w-76 h-76 rounded-full" />
            <div class="ml20">
              <div class="c333 fs32 font-weight-500">{{ item.info.nickname }}</div>
              <div class="c999 fs24">抖音号: {{ item.info.dy_id }}</div>
            </div>
          </div>
          <cx-b-checkbox
            :list="value"
            :check-id="index"
            :width="46"
            :height="46"
            :border-line="4"
            background-color="#FF3433"
          ></cx-b-checkbox>
        </div>
      </scroll-view>
      <div class="flex-center pb-136">
        <u-button
          type="primary"
          color="#ffffff"
          :custom-style="{
            width: '292rpx',
            height: '82rpx',
            borderRadius: '50rpx',
            color: '#FF3434',
            border: '2rpx solid #FF3434',
            fontSize: '28rpx',
            fontWeight: 600
          }"
          @click="onAddDou()"
        >
          <img src="@cdn?8ca6c038afe3" class="w-32 h-32 mr12" />
          添加抖音号
        </u-button>
      </div>
      <div
        class="fixed bottom-0 left-0 right-0 safe-area-padding flex-center pt24 bg-f"
        style="border-top: 2rpx solid #f1f1f1"
      >
        <u-button
          type="primary"
          color="#ffffff"
          :custom-style="{
            width: '690rpx',
            height: '84rpx',
            borderRadius: '50rpx',
            fontSize: '28rpx',
            fontWeight: 600,
            background: 'linear-gradient(270deg, #FF3333 3.44%, #FF7121 97.64%)',
            marginBottom: '10rpx'
          }"
          @click="onSubmit()"
        >
          确定
        </u-button>
      </div>
    </u-popup>
    <auth-dou-popup ref="authDouPopup" :parent-page="AUTH_ACCOUNT_PREVIEW" @success="onSuccess"></auth-dou-popup>
  </div>
</template>
<script>
import { authList } from '@/services/module/dou'
import CxBCheckbox from './cxB-checkbox.vue'
import { solveCdnImgUrlResize } from '../../../utils/tools'
import AuthDouPopup from '../../../components/common/auth-dou-popup.vue'
import { findIndex, propEq } from 'ramda'
import { showToast } from '@/utils/tools'
import { AUTH_ACCOUNT_PREVIEW } from '@/utils/const/parent-page'

export default {
  name: 'AddDouPopup',
  components: { AuthDouPopup, CxBCheckbox },
  data() {
    return {
      show: false,
      douList: [],
      value: [],
      AUTH_ACCOUNT_PREVIEW
    }
  },
  methods: {
    solveCdnImgUrlResize,
    onOpen({ access_id }) {
      const index = this.douList |> findIndex(propEq('access_id', access_id))
      if (index >= 0) {
        this.value = [
          {
            id: index
          }
        ]
      }
      this.show = true
    },
    onClose() {
      this.show = false
    },
    getDouList(isSuccess = false) {
      return new Promise(async (resolve) => {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await authList(
            {
              with_dy_id: true
            },
            false
          )
          if (errCode !== 0) {
            showToast(errMsg)
            return
          }
          this.douList = data?.list ?? []
          if (isSuccess) {
            this.$emit('onAddDou', this.douList[0] ?? {})
          }
          resolve(data?.list ?? [])
        } catch (e) {
          console.log('err', e)
        }
      })
    },
    onClickCheckBox(index) {
      if (this.value[0]?.id === index) {
        // this.value = []
        return
      }
      this.value = [
        {
          id: index
        }
      ]
    },
    onAddDou() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getDouList(true)
    },
    onSubmit() {
      this.$emit('onSuccess', this.douList[this.value[0]?.id])
      this.onClose()
    }
  }
}
</script>

<style scoped lang="scss"></style>
