<template>
  <u-popup :show="show" mode="bottom" round="20rpx" :safe-area-inset-bottom="true" @close="onClose">
    <div class="flex justify-content-space-between align-items-center px-24 mt-26">
      <div class="w-1 h-1"></div>
      <div class="text-#323233 font-500 text-32">账号</div>
      <img src="@cdn?0eaa8b9b5a8e" class="w-24 h-24" alt="" @click="onClose" />
    </div>
    <div class="search-box relative mx-24 mt-26">
      <u-input
        ref="searchRef"
        v-model="filterText"
        placeholder="请输入抖音账号昵称"
        :custom-style="searchInputStyle"
      >
      </u-input>
      <img src="@cdn?a2d3cc8c4e1f" class="w-36 h-36 absolute top-36 left-36 select-none" />
    </div>

    <div class="mt-40 min-h-300 max-h-500 overflow-y-auto mx-24 relative">
      <div
        v-for="(item, index) in searchFilterList"
        :key="item.author_id"
        class="flex align-items-center justify-content-space-between py-40"
        :class="{ 'border-b-1-EBEDF0': index !== searchFilterList.length - 1 }"
        @click="itemChoose(item)"
      >
        <div class="flex items-stretch">
          <cmm-avatar
            :src="item.avatar_medium"
            border-radius="50%"
            width="84rpx"
            height="84rpx"
            class="shrink-0"
          ></cmm-avatar>
          <div class="ml-24 flex flex-direction-column justify-content-space-between">
            <div class="flex align-items-center">
              <div class="text-#1D2129 text-28 leading-44">{{ item.nickname }}</div>
              <img v-if="item.jx_level !== '-'" class="ml-16 w-56 h-28" :src="levalUrl(item.jx_level)" />
            </div>
            <div class="text-#4E5969 text-24">粉丝：{{ getNumberShow(item.follower_count_new) }}</div>
          </div>
        </div>
        <div class="mr-12">
          <img v-show="item.author_id !== currentId" src="@cdn?c924dfcaa6cf" class="w-46 h-46" alt="" />
          <img v-show="item.author_id === currentId" src="@cdn?fc0a3d27c415" class="w-46 h-46" alt="" />
        </div>
      </div>
      <loading-empty-box
        class="height-120"
        :list-length="searchFilterList.length"
        :total="searchFilterList.length"
        :loading="loading"
        empty-padding-top="40rpx"
      />
    </div>

    <div class="mt-48">
      <u-line color="#F1F1F1"></u-line>
    </div>
    <div class="px-24 py-20 grid grid-cols-2 gap-22">
      <div
        class="h-80 rounded-40 border-#e3e4e5 border-1 border-solid text-align-center text-#333 font-500 leading-80"
        @click="onAddAuthor"
      >
        添加账号
      </div>
      <div
        class="h-80 rounded-40 border-#fff border-1 border-solid text-align-center text-#fff bg-#ff5628 font-500 leading-80"
        @click="ok"
      >
        确定
      </div>
      <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="$emit('success')" />
    </div>
  </u-popup>
</template>

<script>
import { clone } from 'ramda'
import { getNumberShow } from '@/utils/tools.js'
import LoadingEmptyBox from '../common/loading-empty-box.vue'
import { MINEADDDOU } from '@/utils/const/parent-page'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import CmmAvatar from '@/pagesB/components/common/cmm-avatar.vue'

export default {
  components: {
    LoadingEmptyBox,
    AuthDouPopup,
    CmmAvatar
  },
  props: {
    loading: {
      default: false,
      type: Boolean
    }
  },
  data() {
    return {
      MINEADDDOU,
      show: false,
      filterText: '',
      list: [],
      searchInputStyle: {
        borderRadius: '80rpx',
        height: '80rpx',
        background: '#f9f9f9',
        paddingLeft: '90rpx',
        border: 'none',
        fontSize: '28rpx'
      },
      currentId: ''
    }
  },
  computed: {
    searchFilterList() {
      if (!this.filterText) return this.list
      return this.list.filter((item) => item.nickname.includes(this.filterText))
    }
  },
  methods: {
    getNumberShow,
    onAddAuthor() {
      this.$refs.authDouPopup.onOpen()
    },
    open(list = []) {
      this.show = true
      this.list = clone(list)
      this.$parent?.$emit('toggleScrollLock', true)
    },
    onClose() {
      this.currentId = ''
      this.currentName = ''
      this.show = false
      this.$parent?.$emit('toggleScrollLock', false)
    },
    itemChoose(item) {
      this.currentId = item.author_id
      this.currentName = item.nickname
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
    levalUrl(jx_leval) {
      const mapUrlField = {
        O: require('@cdn?7974a54e4b91'),
        1: require('@cdn?578feb8df719'),
        2: require('@cdn?acc338bb74c2'),
        3: require('@cdn?004d29fff367'),
        4: require('@cdn?1f5196b3611b'),
        5: require('@cdn?78fd46606ac7'),
        6: require('@cdn?e9cf2eb98976'),
        7: require('@cdn?58e1e06ddd96')
      }
      return mapUrlField[jx_leval] || require('@cdn?7974a54e4b91')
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
