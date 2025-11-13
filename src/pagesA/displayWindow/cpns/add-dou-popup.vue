<template>
  <div>
    <u-popup
      :show="show"
      :round="16"
      mode="bottom"
      :safe-area-inset-bottom="false"
      :overlay-style="{
        zIndex: zIndex
      }"
      :z-index="zIndex"
      @close="onClose"
    >
      <div v-if="isRelease" class="c333 font-weight-500 fs32 text-align-center pt26 pb26 relative">
        切换抖音号
        <img src="@cdn?13040e8428da" class="absolute w-24 h-24 top-36 right-24" @click="onClose" />
      </div>
      <div
        v-if="isRelease"
        class="flex align-items-center justify-content-space-between rounded-8 ml-30 mb-20 mr-30 pl-32 pr-32 h-148 border-2 border-[#F1F1F1] border-solid"
        :class="[current === -1 ? 'active-item' : '']"
        @click="onClickCheckBox(-1)"
      >
        <div class="fs28 font-weight-600 c333">全部抖音号</div>
        <div class="fs24 c999">
          共
          <span class="font-weight-500 c333 ml-10 mr-10">{{ douList.can_improve_product_count }}</span>
          款商品可换高佣
        </div>
      </div>
      <scroll-view scroll-y class="h-600 w100p">
        <div
          v-for="(item, index) in douList.author"
          :key="index"
          :class="[current === index ? 'active-item' : '']"
          class="flex justify-content-space-between align-items-center h-148 ml-30 mr-30 mb-20 pr-30 pl-30 rounded-8 border-2 border-[#F1F1F1] border-solid"
          @click="onClickCheckBox(index)"
        >
          <div class="flex">
            <img :src="solveCdnImgUrlResize(80, item.info.avatar_medium)" class="w-76 h-76 rounded-full" />
            <div class="ml20">
              <div class="c333 fs28">{{ item.info.nickname }}</div>
              <div v-if="item.can_improve_product_count === 0" class="flex items-center mt-10">
                <span class="text-24 text-[#FF5628]">商品均是最高佣</span>
              </div>
              <div v-else class="c999 text-24 mt-10">
                共<span class="c333 ml-10 mr-10">{{ item.can_improve_product_count }}</span
                >款商品可换高佣
              </div>
              <!--              <div class="c999 fs24 mt-10">抖音号: {{ item.info.dy_id }}</div>-->
            </div>
          </div>
          <div
            class="w-148 h-56 bg-#F7F8FA rounded-40 text-#4E5969 text-26 flex items-center justify-center"
            @click.stop="onAsyncGoods(item)"
          >
            同步至...
          </div>
        </div>
      </scroll-view>
      <div v-if="isRelease" class="flex-center pb-136">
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
          @click="onAddDou"
        >
          <img src="@cdn?8ca6c038afe3" class="w-32 h-32 mr12" />
          添加抖音号
        </u-button>
      </div>
      <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
      <async-goods-popup ref="asyncGoodsPopupRef" @ok="getDouList"></async-goods-popup>
    </u-popup>
  </div>
</template>
<script>
import { solveCdnImgUrlResize } from '../../../utils/tools'
import AuthDouPopup from '../../../components/common/auth-dou-popup.vue'
import { findIndex, propEq } from 'ramda'
import { getTotalIncCommission } from '../../../services/module/store'
import { reportWxEvent, trackEvent } from '@/common/event'
import AsyncGoodsPopup from './async-goods-popup.vue'
import { isRelease } from '@/utils/env'

export default {
  name: 'AddDouPopup',
  components: { AsyncGoodsPopup, AuthDouPopup },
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
      isRelease,
      show: false,
      douList: [],
      value: [
        {
          id: 'all'
        }
      ],
      current: -1
    }
  },
  methods: {
    solveCdnImgUrlResize,
    onOpen({ access_id }) {
      this.current = this.douList.author |> findIndex(propEq('access_id', access_id))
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
          } = await getTotalIncCommission({
            need_updated_data: this.need_updated_data
          })
          if (errCode !== 0) {
            uni.showToast(errMsg)
            return
          }
          this.douList = data
          if (isSuccess) {
            this.$emit('onAddDou', this.douList ?? {})
          }
          resolve(data ?? {})
        } catch (e) {
          console.log('err', e)
        }
      })
    },
    onClickCheckBox(index) {
      trackEvent('showcase', 'Click', 'SwitchTiktoknumber')
      reportWxEvent('showcase_click_switchtiktoknumber')
      this.current = index
      this.$emit(
        'onSuccess',
        this.current === -1
          ? {
              info: {
                avatar_medium: require('@cdn?433a7b53d205'),
                nickname: '全部抖音号'
              }
            }
          : this.douList?.author[index]
      )
      this.onClose()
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
    onAsyncGoods(item) {
      this.$refs.asyncGoodsPopupRef.onOpen(item, this.douList)
    }
  }
}
</script>

<style scoped lang="scss">
.active-item {
  background: rgb(255 86 40 / 9%);
  border: 2rpx solid rgb(255 86 40 / 100%);
}
</style>
