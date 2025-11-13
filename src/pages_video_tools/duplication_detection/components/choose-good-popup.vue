<template>
  <div class="u-popup-zindex-10100">
    <u-popup :show="show" mode="bottom" round="16rpx" @close="close">
      <div class="px-32 bg-#fff">
        <div class="flex-center h-96 w-full c-#111 text-32 font-500 relative">
          选择带货商品<img
            class="w-24 h-24 absolute right-24 top-50% -translate-y-50%"
            src="@cdn?181b0bf194cf"
            alt=""
            @click="close"
          />
        </div>
        <u-input
          v-model="productId"
          placeholder="请输入商品id、链接"
          prefix-icon="search"
          prefix-icon-style="font-size: 32rpx;color: #000000"
          :custom-style="{ borderRadius: '8px', border: '1.5px solid #E5E6EB', background: ' #F7F8FA' }"
          @confirm="searchGood"
        >
          <template #suffix>
            <div class="flex items-center">
              <img src="@cdn?0410ea538b23" class="w-36 h-36" alt="" @click="clearInput" />
              <div class="ml-16 mr-30 w-1 h-32 bg-#E9E9E9" />
              <div class="font-400 text-28 text-#FF5628" @click="searchGood">查询</div>
            </div>
          </template>
        </u-input>
        <div
          :class="[productInfo ? 'shadow-[0_0_8px_0px_rgba(229,230,235,0.50)]' : '']"
          class="mt-20 rounded-16 h-176 bg-#FEFEFE flex-center p-24"
        >
          <template v-if="!isSearchingGood">
            <template v-if="productInfo"
              ><img :src="productInfo.product_image" alt="" class="w-128 h-128 flex-shrink-0" />
              <div class="self-stretch ml-24 flex flex-col text-24 font-500 text-#111 justify-around flex-1">
                <div class="ellipsis-2">{{ productInfo.product_title }}</div>
                <div class="self-start rounded-4 bg-#FF5628 flex items-center py-2 pl-2 pr-10 flex-grow-0">
                  <div class="bg-#fff rounded-4 px-8 py-2 num-font text-24">
                    <span class="text-20">¥</span> {{ productInfo.price }}
                  </div>
                  <div class="text-#fff ml-10 flex items-center">
                    佣金率
                    <div class="num-font text-24">{{ productInfo.cos_ratio }}%</div>
                  </div>
                </div>
              </div>
              <img src="@cdn?4ccb107221e8" alt="" class="w-36 h-36" @click="clearInput" />
            </template>
            <template v-if="productId && !productInfo && searchDone">
              <div class="text-#F53F3F">未找到相关商品，请重试</div>
            </template>
          </template>
          <template v-else> <u-loading-icon text="加载中" text-size="18" /> </template>
        </div>
        <div class="h-120 w-full flex-center">
          <div class="w-540 h-86 flex-center c-#fff bg-#FF5628 rounded-43 text-32 font-500" @click="reGoodTask">
            确定
          </div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { cmmRoutes } from '@/routes'
import { productDetial } from '@/pages_video_tools/duplication_detection/duplication_detection_request'
import { showToast } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { trackEvent } from '@/common/event'

export default {
  data() {
    return {
      show: false,
      isSearchingGood: false,
      productId: '',
      productInfo: null,
      searchGoodRequestInstance: { value: null },
      searchDone: false
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  methods: {
    open() {
      this.clearInput()
      this.show = true
    },
    close() {
      this.show = false
    },
    clearInput() {
      this.productId = ''
      this.productInfo = null
      this.searchDone = false
    },
    async searchGood() {
      try {
        if (!this.productId || this.isSearchingGood) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.isSearchingGood = true
        this?.searchGoodRequestInstance?.value?.abort?.()
        const {
          data: { errCode, data, errMsg }
        } = await productDetial({ search: this.productId }, this.searchGoodRequestInstance)
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.searchDone = true
        trackEvent('VideoDetection', 'Click', 'FindGoods', String(!!data.has_data))
        if (data.has_data) {
          this.productInfo = data
        } else {
          this.productInfo = null
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.isSearchingGood = false
      }
    },
    reGoodTask() {
      if (!this.productInfo) {
        showToast('请输入商品ID或者链接并查询')
        return
      }
      this.$emit('reGoodTask', this.productInfo.product_id)
    }
  }
}
</script>

<style scoped></style>
