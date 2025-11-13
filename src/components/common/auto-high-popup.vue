<template>
  <u-popup :show="dialogVisible" round="32rpx" mode="bottom" :safe-area-inset-bottom="true" @close="onClose">
    <div class="relative flex flex-col items-center rounded-40 pb-32">
      <!-- 顶部成功提示区域 -->
      <div
        :class="{ 'rounded-box z-4 bg-[#f7f8fa] ': !hasClickedDontRemindToday }"
        class="relative w-full flex-center gap-8 rounded-t-40 pb-32 pt-56"
      >
        <img src="@cdn?e8baf6c8e808" alt="" class="h-40 w-40" />
        <div class="text-center text-32 font-600 text-[#4e5969]">
          {{ titleMessage }}
        </div>
        <!-- 关闭按钮 -->
        <div class="absolute right-32 top-32 cursor-pointer" @click="onClose">
          <img src="@cdn?016e5e11ee26" class="h-32 w-32" />
        </div>
      </div>

      <!-- 主要内容区域 -->
      <!-- 点击过今日不再提醒 -->
      <template v-if="hasClickedDontRemindToday || turnOnAutoCommission || !canShowAutoHighDialog">
        <div class="bg-#E5E6EB w-8/10 h-1" />
        <div class="relative w-full flex flex-col items-stretch justify-stretch rounded-24 pb-24 pt-48">
          <div class="relative mx-48">
            <div class="text-center text-40 font-600 c-#1D2129">
              <span class="num-font text-primary">{{ totalCommission.can_change_cx_count }}</span>
              款橱窗商品可升级，预计<span class="num-font text-primary"
                >赚 ¥{{ totalCommission.total_increase_commission }}</span
              >
            </div>
            <img
              v-if="totalCommission.can_change_cx_count < 2"
              src="@cdn?3a25874e1574"
              class="mt-24 h-414 w-full"
            />
            <div
              v-else
              style="border: 0.5px solid #e5e6eb"
              class="mt-24 h-412 overflow-hidden rounded-12 bg-#F7F8FA px-28 py-48"
            >
              <div
                v-for="(item, index) in storeGoodsList"
                :key="index"
                class="mb-12 flex justify-center rounded-16 bg-#FFF px-12 py-48"
              >
                <img
                  :src="item.cover | cdnImgResize(50)"
                  loading="lazy"
                  class="h-120 w-120 flex-shrink-0 rounded-8"
                />
                <div class="ml-24 w-0 flex flex-1 flex-col justify-around">
                  <div class="truncate text-24 text-[#86909C]">{{ item.title }}</div>
                  <div class="flex items-center">
                    <div
                      v-if="item.cx_activity_url || item.is_cx_activity"
                      class="h-52 flex-shrink-0 border-2 border-#FFD9CC rounded-8 border-solid px-8 text-primary"
                      style="background: linear-gradient(263deg, #fff7f1, #ffe0d5)"
                    >
                      <span class="mr-8 text-24 font-400">蝉选高佣</span>
                      <span class="num-font text-28! font-600"
                        >{{ item.activity_cos_ratio || item.cos_ratio }}%</span
                      >
                    </div>
                    <template v-if="item.can_change && isRelease">
                      <div
                        class="ml-16 flex-center h-52 border-2 border-#FFC9D5 rounded-8 border-solid px-8 text-#111111"
                        style="background: linear-gradient(263deg, #ffddf5, #ffdfdf)"
                      >
                        <span class="text-24 font-400">每单赚</span>
                        <span class="num-font text-28! text-primary">¥{{ getEarn(item) }}</span>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="absolute bottom-0 h-132 w-full rounded-12"
              style="background: linear-gradient(180deg, rgb(245 246 248 / 0%) 0%, rgb(246 247 249 / 80%) 85%)"
            ></div>
          </div>
          <!-- 按钮区域 -->
          <div class="mx-48">
            <u-button
              type="primary"
              shape="circle"
              color="#ffffff"
              :custom-style="{
                height: '80rpx',
                fontSize: '28rpx',
                background: '#FF5628',
                marginTop: '48rpx'
              }"
              @click="handleCommissionChangeOnce()"
              >一键升级
            </u-button>
          </div>
          <div class="relative w-full rounded-8 mt-40">
            <div class="relative h-full w-full flex flex-row items-center justify-center overflow-hidden">
              <div
                class="relative w-full flex flex-row items-center justify-center gap-4 px-20"
                @click="handleAutoUpdate()"
              >
                <img
                  :src="turnOnAutoCommission ? require('@cdn?be2c6f1d267a') : require('@cdn?e3a8346d0292')"
                  alt=""
                  class="h-28 w-28"
                />
                <div class="ml-16 cursor-pointer text-left text-28 text-[#4e5969]">
                  <template v-if="turnOnAutoCommission">已</template>开启自动升级，橱窗商品享高佣保障
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="relative w-full flex flex-col items-center justify-center gap-32 rounded-12 px-0 pb-24 pt-48">
          <img
            src="https://cdn-static.chanmama.com/sub-module/static-file/4/4/722d19260a"
            alt=""
            class="h-40"
            mode="heightFix"
          />

          <!-- 权益列表 -->
          <div class="relative w-full flex flex-col items-center justify-center gap-32 rounded-md px-0 py-24">
            <!-- 第一行权益 -->
            <div class="relative flex flex-row items-center justify-start gap-16 p-0">
              <div
                v-for="(benefit, index) in benefitsList.slice(0, 3)"
                :key="index"
                class="relative w-224 flex flex-col items-center justify-start gap-12 p-0"
              >
                <img :src="benefit.icon" alt="" class="h-96 w-96" />

                <!-- 文字描述 -->
                <div class="relative w-full flex flex-col items-start justify-start p-0 text-center">
                  <div class="relative w-full flex flex-col justify-center text-28 font-medium text-[#1d2129]">
                    <p class="leading-44">{{ benefit.title }}</p>
                  </div>
                  <div class="relative w-full flex flex-col justify-center text-24 text-[#86909c]">
                    <p class="leading-48">{{ benefit.description }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 第二行权益 -->
            <div class="relative flex flex-row items-center justify-start gap-16 p-0">
              <div
                v-for="(benefit, index) in benefitsList.slice(3, 5)"
                :key="index"
                class="relative flex flex-col items-center justify-start gap-12 p-0"
                :class="index === 0 ? 'w-226' : 'w-224'"
              >
                <img :src="benefit.icon" alt="" class="h-96 w-96" />

                <!-- 文字描述 -->
                <div class="relative w-full flex flex-col items-start justify-start p-0 text-center">
                  <div class="relative w-full flex flex-col justify-center text-28 font-medium text-[#1d2129]">
                    <p class="leading-44">{{ benefit.title }}</p>
                  </div>
                  <div class="relative w-full flex flex-col justify-center text-24 text-[#86909c]">
                    <p class="leading-48">{{ benefit.description }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 按钮区域 -->
          <div class="relative flex flex-col items-stretch justify-center gap-40 p-0 w-full">
            <!-- 确认开启按钮 -->
            <!-- <div
              class="relative w-560 flex flex-row cursor-pointer items-center justify-center gap-4 overflow-hidden rounded-8 bg-primary px-20 py-10"
              @click="handleTurnOnAutoCommission()"
            >
              <div class="relative flex flex-col justify-center text-28 font-medium text-[#ffffff]">
                确认开启
              </div>
            </div> -->
            <div class="mx-48">
              <u-button
                type="primary"
                shape="circle"
                color="#ffffff"
                :custom-style="{
                  height: '80rpx',
                  fontSize: '28rpx',
                  background: '#FF5628',
                  marginTop: '48rpx'
                }"
                @click="handleTurnOnAutoCommission()"
                >确认开启
              </u-button>
            </div>

            <!-- 今日不再提醒按钮 -->
            <div class="cursor-pointer text-center text-28 text-[#86909C]" @click="handleDontRemindToday()">
              今日不再提醒
            </div>
          </div>
        </div>
      </template>
    </div>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess" />
  </u-popup>
</template>
<script>
import { trackEvent } from '@/common/event'
import { userInfo, uSwitchSetConfig } from '@/services/module/user'
import { isRelease } from '@/utils/env'
import { gls, sls } from '@/utils/storage'
import dayjs from 'dayjs'
import { mapActions, mapGetters } from 'vuex'
import { uSwitchPopupCheck } from '@/services/module/user'
import { addStoreChangeAuthorV3, getStoreMergeList } from '../../services/module/store'
import { SOURCE_ORDER_HIGH_COMMISSION_GOODS } from '../../utils/const/add-source'
import AuthDouPopup from './auth-dou-popup.vue'
import { DIALOG_TYPE_COPY_LINK, DIALOG_TYPE_SHOWCASE } from './const'
const NOT_REMIND_KEY = 'autoHighDialogNotRemind'
export default {
  components: { AuthDouPopup },
  props: {
    from_index: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      DIALOG_TYPE_COPY_LINK,
      DIALOG_TYPE_SHOWCASE,
      dialogType: DIALOG_TYPE_SHOWCASE,
      dialogVisible: false,
      storeGoodsList: [],
      totalCommission: {},
      // 点击过今日不再提醒
      hasClickedDontRemindToday: false,
      // 新增 loading 状态
      loading: false,
      titleMessage: '复制链接成功',
      // 权益列表数据
      benefitsList: [
        {
          icon: require('@cdn?2ef0260168e8'),
          title: '橱窗商品高佣保障',
          description: '无需亲自比佣'
        },
        {
          icon: require('@cdn?5b89b256bad0'),
          title: '定向链接保护',
          description: '不会替换定向商品'
        },
        {
          icon: require('@cdn?b3319469df51'),
          title: '货盘推荐',
          description: '实时更新优质高佣'
        },
        {
          icon: require('@cdn?95d976a5c23e'),
          title: '免费领样',
          description: '海量商品领取'
        },
        {
          icon: require('@cdn?1f01c3c2f0e2'),
          title: '专属顾问',
          description: '1v1服务'
        }
      ],
      isRelease,
      canShowAutoHighDialog: false
    }
  },

  computed: {
    ...mapGetters('user', ['token', 'info']),
    turnOnAutoCommission() {
      return this.info?.sys_config?.auto_change_cosratio?.status === 2
    }
  },
  // async mounted() {
  // await new Promise((resolve) => {
  //   setTimeout(() => {
  //     resolve()
  //   }, 3_000)
  // })
  // this.onOpen('复制链接成功', DIALOG_TYPE_COPY_LINK)
  // },
  watch: {
    dialogVisible(v) {
      if (v) {
        trackEvent(
          'ChangeHighPopup',
          'View',
          '',
          JSON.stringify({
            popup_source: null,
            from_index: this.from_index,
            type: this.dialogType === DIALOG_TYPE_COPY_LINK ? '复制链接' : '添加橱窗'
          })
        )
      }
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),
    async onOpen(titleMessage = '添加橱窗成功', dialogType = DIALOG_TYPE_SHOWCASE) {
      this.dialogType = dialogType
      this.titleMessage = titleMessage
      this.hasClickedDontRemindToday = this.getNotRemind()
      await this.getUserInfo()
      await this.getMergeList()
      this.canShowAutoHighDialog = await this.getCanShowDialog()
      if (
        (!this.turnOnAutoCommission && this.canShowAutoHighDialog) ||
        this.totalCommission?.can_change_cx_count
      ) {
        this.dialogVisible = true
        return true
      } else {
        return false
      }
    },
    getEarn(item) {
      // 1. 校验 item 及属性
      if (!item || typeof item.activity_cos_ratio !== 'number' || typeof item.price !== 'number') {
        return '-'
      }
      // 2. 计算
      const result = (item.activity_cos_ratio / 100) * (item.price / 100)
      // 3. 检查结果合法性
      if (Number.isNaN(result)) {
        return '-'
      }
      // 4. 保留两位小数并返回字符串
      return result.toFixed(2)
    },
    getNotRemind() {
      const notRemindTs = gls(NOT_REMIND_KEY)
      if (!notRemindTs) return false
      const notRemindDate = dayjs(Number(notRemindTs))
      return notRemindDate.isSame(dayjs(), 'day')
    },
    onClose() {
      uni.showTabBar()
      this.dialogVisible = false
      this.$emit('onCloseAutoHighPopup')
    },
    async handleTurnOnAutoCommission() {
      trackEvent(
        'ChangeHighPopup',
        'Click',
        'Verify',
        JSON.stringify({
          popup_source: null,
          from_index: this.from_index,
          type: this.dialogType === DIALOG_TYPE_COPY_LINK ? '复制链接' : '添加橱窗'
        })
      )
      if (this.totalCommission?.auth_dy_count) {
        await this.setConfig()
        this.onClose()
      } else {
        this.$refs.authDouPopup.onOpen(false)
      }
    },
    async handleCommissionChangeOnce() {
      trackEvent(
        'ChangeHighPopup',
        'Click',
        'Verify',
        JSON.stringify({
          popup_source: null,
          from_index: this.from_index,
          type: this.dialogType === DIALOG_TYPE_COPY_LINK ? '复制链接' : '添加橱窗'
        })
      )
      await this.onChangeCommissionApi()
      this.onClose()
    },
    async onChangeCommissionApi() {
      try {
        this.highLoading = true
        const {
          data: { errCode, errMsg }
        } = await addStoreChangeAuthorV3({
          add_source: SOURCE_ORDER_HIGH_COMMISSION_GOODS,
          from_index: this.from_index - 0 || 1108,
          all: true
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '商品换高佣成功',
          icon: 'none'
        })
      } catch (e) {
        console.log('e', e)
      } finally {
        this.highLoading = false
      }
    },
    onSuccess() {
      this.setConfig()
    },
    async setConfig() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await uSwitchSetConfig({
          name: 'auto_change_cosratio',
          status: 2
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        // this.onClose()
        uni.showToast({
          title: '已为您开启自动提佣',
          icon: 'none'
        })
        this.getUserInfo()
      } catch (e) {
        console.log(e)
      }
    },
    async getMergeList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id: [],
          search_str: '',
          need_updated_data: false,
          is_replaceable: 2,
          sort_column: 'day30_volume',
          order_by: 'desc',
          order_status: 0,
          msg_types: [],
          page: 1,
          size: 10
        })
        this.storeGoodsList = data?.list ?? []
        this.totalCommission = data?.extend
      } catch (e) {
        console.log(e)
      }
    },
    handleAutoUpdate() {
      if (!this.turnOnAutoCommission && !this.loading) {
        this.setConfig()
      }
    },
    handleDontRemindToday() {
      sls(NOT_REMIND_KEY, dayjs().valueOf())
      this.onClose()
    },
    async getUserInfo() {
      try {
        const {
          data: { data, errCode }
        } = await userInfo({}, false, false)
        if (errCode != 0) {
          return
        }
        this.updateUserInfo(data)
      } catch (e) {
        console.log(e)
      }
    },
    async getCanShowDialog() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await uSwitchPopupCheck({
          scene: 'autoHighCommissionDialog'
        })
        if (errCode !== 0) {
          return {}
        }
        return !!data?.show
      } catch (e) {
        console.log(e)
        return false
      }
    }
  }
}
</script>
<style scoped lang="scss">
.rounded-box {
  &::after {
    position: absolute;
    bottom: -16rpx; /* 半圆的高度 */
    left: 50%;
    z-index: -1;
    width: 360rpx; /* 半圆的直径 */
    height: 360rpx; /* 半圆的直径 */
    background-color: #f7f8fa;
    border-radius: 50%;
    content: '';
    transform: translateX(-50%);
    clip-path: polygon(0 80%, 100% 80%, 100% 100%, 0 100%);
  }
}
</style>
