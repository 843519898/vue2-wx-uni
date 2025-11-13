<template>
  <u-popup :show="show" mode="bottom" round="20rpx" :safe-area-inset-bottom="true" @close="onClose">
    <div class="flex justify-content-space-between align-items-center px-24 mt-26">
      <div class="w-1 h-1"></div>
      <div class="text-#323233 font-500 text-32">店铺</div>
      <img src="@cdn?0eaa8b9b5a8e" class="w-24 h-24" alt="" @click="onClose" />
    </div>
    <div class="search-box relative mx-24 mt-26">
      <u-input
        ref="searchRef"
        v-model="filterText"
        placeholder="请输入店铺名称"
        :custom-style="searchInputStyle"
        @confirm="search"
      >
      </u-input>
      <img src="@cdn?a2d3cc8c4e1f" class="w-36 h-36 absolute top-24 left-36" @click="search" />
    </div>
    <div class="mx-24 text-#86909C text-24 mt-20">仅展示出单前10店铺，查看更多可使用搜索</div>
    <div class="mt-40 min-h-300 max-h-500 overflow-y-auto mx-24 relative">
      <div
        v-for="(item, index) in shopDropList"
        :key="item.shop_id"
        class="flex align-items-center justify-content-space-between py-40"
        :class="{ 'border-b-1-EBEDF0': index !== shopDropList.length - 1 }"
        @click="itemChoose(item, index)"
      >
        <div class="flex items-stretch">
          <cmm-avatar
            :src="avatarDefault(item.shop_avatar)"
            border-radius="50%"
            width="84rpx"
            height="84rpx"
            class="shrink-0"
          ></cmm-avatar>
          <div class="ml-24 flex flex-direction-column justify-content-space-between">
            <div class="flex align-items-center">
              <div class="text-#1D2129 text-28 leading-44">{{ item.shop_name }}</div>
            </div>
            <div class="text-#4E5969 text-24">评分：{{ item.shop_score || '-' }}</div>
          </div>
        </div>
        <div class="mr-12">
          <img v-show="item.shop_id !== currentId" src="@cdn?c924dfcaa6cf" class="w-46 h-46" alt="" />
          <img v-show="item.shop_id === currentId" src="@cdn?fc0a3d27c415" class="w-46 h-46" alt="" />
        </div>
      </div>
      <loading-empty-box
        class="height-120"
        :list-length="shopDropList.length"
        :total="shopDropList.length"
        :loading="shopDropLoading"
        empty-padding-top="40rpx"
      />
    </div>

    <div class="mt-48">
      <u-line color="#F1F1F1"></u-line>
    </div>
    <div class="px-24 py-20 grid grid-cols-2 gap-22">
      <div
        class="h-80 rounded-40 border-#e3e4e5 border-1 border-solid text-align-center text-#333 font-500 leading-80 text-30"
        @click="onClose"
      >
        取消
      </div>
      <div
        class="h-80 rounded-40 border-#fff border-1 border-solid text-align-center text-#fff bg-#ff5628 font-500 leading-80 text-30"
        @click="ok"
      >
        确定
      </div>
    </div>
  </u-popup>
</template>

<script>
import { getNumberShow } from '@/utils/tools.js'
import { getShopList } from '@/services/module/xhs-earnings.js'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { avatarDefault } from '../enum'
import CmmAvatar from '@/pages_earnings/components/common/cmm-avatar.vue'
export default {
  components: {
    LoadingEmptyBox,
    CmmAvatar
  },
  data() {
    return {
      show: false,
      filterText: '',
      shopDropList: [],
      searchInputStyle: {
        borderRadius: '80rpx',
        height: '80rpx',
        background: '#f9f9f9',
        paddingLeft: '90rpx',
        border: 'none',
        fontSize: '28rpx'
      },
      currentId: '',
      shopDropLoading: false,
      formData: {}
    }
  },
  computed: {},
  methods: {
    avatarDefault,
    getNumberShow,
    // 拉取全部下拉店铺
    async getShopDropList() {
      // if (this.shopDropList.length > 0) return false
      const { start_date, end_date } = this.formData
      const formData = {
        start_date,
        end_date,
        filter_list: [{ field_name: 'all_shop', field_value: this.filterText }],
        page: 1,
        page_size: 20
      }
      this.shopDropLoading = true
      try {
        const {
          data: { data, code }
        } = await getShopList(formData)
        this.shopDropList = data?.shop_list ?? []
      } catch (error) {
        console.log(error)
      } finally {
        this.shopDropLoading = false
      }
    },
    open(formData = {}) {
      this.formData = formData
      this.show = true
      this.getShopDropList()
    },
    onClose() {
      this.currentId = ''
      this.currentName = ''
      this.show = false
    },
    itemChoose(item) {
      this.currentId = item.shop_id
      this.currentName = item.shop_name
    },
    ok() {
      if (!this.currentId) {
        uni.showToast({
          title: '请选择账号',
          icon: 'none'
        })
        return false
      }
      this.$emit('ok', this.currentId, this.currentName)
      this.onClose()
    },
    search() {
      this.getShopDropList()
    }
  }
}
</script>

<style lang="scss" scoped>
.check-border {
  box-shadow: inset 0 0 2px #ff7752;
}

.lv-bg {
  background: linear-gradient(86deg, #7a8a93 0%, #596b7c 50.32%, #546885 100%);
}

.border-b-1-EBEDF0 {
  border-bottom: 1rpx solid #ebedf0;
}
</style>
