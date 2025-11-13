<template>
  <div>
    <u-popup
      :show="show"
      :round="16"
      mode="bottom"
      close-on-click-overlay
      :safe-area-inset-bottom="false"
      :overlay-style="{
        zIndex: zIndex
      }"
      :z-index="zIndex"
    >
      <div class="c333 font-weight-500 fs32 text-align-center pt26 pb26 relative">
        选择达人报名
        <img src="@cdn?13040e8428da" class="absolute w-24 h-24 top-36 right-24" @click="onClose" />
      </div>
      <scroll-view scroll-y class="h-800 w100p">
        <no-data-com v-if="douList.length === 0"></no-data-com>
        <div
          v-for="(item, index) in douList"
          :key="index"
          class="flex justify-content-space-between align-items-center h-148 ml-30 mr-30 mb-20 pr-30 pl-30 rounded-8 bg-#F7F8FA"
          @click="onClickCheckBox(index)"
        >
          <div class="flex">
            <img :src="solveCdnImgUrlResize(80, item.info.avatar_medium)" class="w-76 h-76 rounded-full" />
            <div class="ml20">
              <div class="c333 fs28">{{ item.info.nickname }}</div>
              <div class="text-#86909C text-20 mt-10">抖音ID：{{ item.info.dy_id }}</div>
            </div>
          </div>
          <div class="relative">
            <div class="absolute -left-2 -top-2 -bottom-2 -right-2 z-100"></div>
            <u-checkbox-group>
              <u-checkbox
                :checked="current === index"
                shape="circle"
                active-color="#FF5628"
                :icon-size="13"
                :size="20"
              />
            </u-checkbox-group>
          </div>
        </div>
      </scroll-view>
      <div class="flex-center safe-area-padding">
        <div class="pb-24 pt-24">
          <u-button
            :loading="loadingButton"
            loading-text="报名中"
            type="primary"
            color="#FF5628"
            :custom-style="{
              width: '678rpx',
              height: '96rpx',
              borderRadius: '50rpx',
              color: '#FFF',
              fontSize: '30rpx',
              fontWeight: 600
            }"
            @click="onAsyncGoods()"
          >
            确认添加
          </u-button>
        </div>
      </div>
    </u-popup>
  </div>
</template>
<script>
import { solveCdnImgUrlResize } from '../../../utils/tools'
import { hasPath, reject } from 'ramda'
import { authList } from '@/services/module/dou'
import { Activity2024Apply } from '../../../services/module/activity'

export default {
  name: 'RewardsDouPopup',
  props: {
    zIndex: {
      type: Number,
      default: () => 10070
    },
    need_updated_data: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      show: false,
      douList: [],
      current: -1,
      loadingButton: false
    }
  },
  methods: {
    solveCdnImgUrlResize,
    hasPath,
    onOpen() {
      this.show = true
      this.getDouList()
    },
    onClose() {
      this.current = -1
      this.show = false
    },
    onClickCheckBox(index) {
      this.current = index
    },
    onAddDou() {
      this.$refs.authDouPopup.onOpen()
    },
    async getDouList() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await authList({
          with_dy_id: true
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.douList = data.list
      } catch (e) {
        console.log(e)
      }
    },
    onSubmit() {
      this.onClose()
    },
    async onAsyncGoods() {
      try {
        if (!this.douList[this.current]?.access_id) {
          uni.showToast({
            title: '请先选择抖音号',
            icon: 'none'
          })
          return
        }
        this.loadingButton = true
        const {
          data: { errCode, errMsg, data }
        } = await Activity2024Apply({
          ...this.douList[this.current]
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: data,
          icon: 'none'
        })
        this.onClose()
        this.$emit('ok')
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingButton = false
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
