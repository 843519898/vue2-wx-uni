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
        同步商品至其他抖音号
        <img src="@cdn?13040e8428da" class="absolute w-24 h-24 top-36 right-24" @click="onIsClose" />
      </div>
      <div class="pl-36 pr-36">
        <div class="flex items-center">
          <img
            :src="
              solveCdnImgUrlResize(80, hasPath(['info', 'avatar_medium'], item) ? item.info.avatar_medium : '')
            "
            class="w-64 h-64 rounded-full"
          />
          <div class="text-#000000 text-24 ml-8">
            {{ hasPath(['info', 'nickname'], item) ? item.info.nickname : '' }}
          </div>
          <div class="text-#1D2129 text-24 ml-16">{{ item.product_count }} 个商品可同步</div>
        </div>
        <div class="text-#86909C text-24 mt-16">
          同步商品时，只会同步目标橱窗中没有的商品，目标橱窗中已经存在的商品不会同步，同步过程大约{{
            item.product_count > 499 ? '1～2分钟' : '5～30秒'
          }}。
        </div>
        <div class="h-2 bg-#E5E6EB mt-24 mb-24"></div>
      </div>
      <scroll-view scroll-y class="h-800 w100p">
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
              <div class="text-#86909C text-20 mt-10">橱窗商品数：{{ item.product_count }}</div>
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
            loading-text="同步中"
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
            立即同步
          </u-button>
        </div>
      </div>
      <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
      <async-result-popup ref="asyncResultPopupRef" @ok="onClose"></async-result-popup>
    </u-popup>
  </div>
</template>
<script>
import { solveCdnImgUrlResize } from '../../../utils/tools'
import AuthDouPopup from '../../../components/common/auth-dou-popup.vue'
import { findIndex, propEq } from 'ramda'
import { syncStoreList } from '@/services/module/store'
import { reportWxEvent, trackEvent } from '@/common/event'
import { hasPath, reject } from 'ramda'
import AsyncResultPopup from './async-result-popup.vue'

export default {
  name: 'AsyncGoodsPopup',
  components: { AsyncResultPopup, AuthDouPopup },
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
      value: [
        {
          id: 'all'
        }
      ],
      current: -1,
      item: {},
      loadingButton: false
    }
  },
  methods: {
    solveCdnImgUrlResize,
    hasPath,
    onOpen(item, douList) {
      this.item = item
      console.log(douList, 'douList')
      this.douList = douList.author |> reject((t) => t.access_id == this.item.access_id)
      this.show = true
    },
    onClose() {
      this.current = -1
      this.show = false
    },
    onIsClose() {
      this.$refs.asyncResultPopupRef.onOpen()
    },
    onClickCheckBox(index) {
      this.current = index
    },
    onAddDou() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getDouList()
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
        } = await syncStoreList({
          from_access_id: this.item?.access_id,
          to_access_id: this.douList[this.current]?.access_id
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        if (data.fail_count) {
          uni.showToast({
            title: `同步完成：${
              data?.total_count - data?.fail_count < 0 ? 0 : data?.total_count - data?.fail_count
            }个成功，${data?.fail_count}个失败`,
            icon: 'none'
          })
        } else {
          uni.showToast({
            title: `${data?.total_count}个商品同步成功`,
            icon: 'none'
          })
        }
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
