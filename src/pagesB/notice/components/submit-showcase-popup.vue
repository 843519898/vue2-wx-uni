<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    round="24rpx"
    @close="onClose"
  >
    <div class="w-682 flex flex-direction-column align-items-center pt-64">
      <div class="c666 fs32 pl-48 pr-48 box-sizing-border-box">
        从「<span class="font-500">{{ contentNickName }}</span
        >」<template v-if="storeNumber > 1"
          >等 <span class="font-500">{{ storeNumber }}</span> 个橱窗中，</template
        >
        <template v-else>中</template>
        移除商品{{ item.title }}
      </div>
      <div class="flex mt40 h-94 w-682" style="border-top: 2rpx solid #ebedf0">
        <div class="flex-1 flex-center c666 fs32" @click="onClose">取消</div>
        <div class="w-2 bg-[#EBEDF0]"></div>
        <div class="flex-1 flex-center cff5628 fs32 font-weight-500" @click="onFuncAgree">确认移出</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { uSwitchSetConfig } from '../../../services/module/user'
import { userInfo } from '@/services/module/user'
import { mapActions, mapGetters } from 'vuex'
import { delStoreGoods } from '../../../services/module/store'
import { filter, pluck } from 'ramda'
import { it } from 'partial-application.macro'

export default {
  name: 'SubmitShowcasePopup',
  data() {
    return {
      show: false,
      dataInfo: {},
      item: {}
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    contentNickName() {
      if (!this.dataInfo?.author_list) return ''
      return this.dataInfo?.author_list[0]?.nickname ?? ''
    },
    storeNumber() {
      return this.dataInfo?.author_list?.length ?? 0
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    onOpen(dataInfo, item) {
      this.dataInfo = dataInfo
      this.item = item
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async onFuncAgree() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await delStoreGoods({
          products: [
            {
              access_ids: this.dataInfo?.author_list |> filter(it.access_id != 0) |> pluck('access_id'),
              product_id: this.item?.product_id_str
            }
          ]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '移除橱窗成功',
          icon: 'none'
        })
        this.onClose()
      } catch (e) {
        console.log(e)
      }
    },
    async updateUser() {
      const {
        data: { data, errCode }
      } = await userInfo({}, false)
      if (errCode != 0) {
        return
      }
      await this.updateUserInfo(data)
    }
  }
}
</script>

<style scoped></style>
