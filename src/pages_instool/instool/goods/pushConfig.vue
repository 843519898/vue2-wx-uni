<template>
  <div class="page">
    <div class="list">
      <div style="height: 1rpx"></div>
      <template v-if="!list.length && loadStatus === 'nomore'">
        <no-data-com />
      </template>
      <template v-else-if="!list.length && loadStatus === 'loading'">
        <div class="w100p mt150 flex justify-content-center align-items-center">
          <img src="@cdn?d4fd17f38179" style="width: 300rpx; height: 300rpx" />
        </div>
      </template>
      <template v-else>
        <div class="br24 overflow-hidden">
          <u-swipe-action>
            <div v-for="(item, index) in list" :key="item.id" class="mt24 br24 overflow-hidden">
              <u-swipe-action-item
                :key="item.id"
                :show="false"
                :index="index"
                :options="btnOptions"
                btn-width="140"
                bg-color="unset"
                :disabled="index === 0"
                @click="onSwipeClick($event, item)"
              >
                <div class="push-config-item flex align-items-center" @click="changeSelectedConfigItem(item)">
                  <view class="flex justify-content-center align-items-center">
                    <view
                      v-show="pushConfigItem.id !== item.id"
                      class="cx-border-4 br50p mr16 ml4"
                      style="width: 36rpx; height: 36rpx; box-sizing: border-box"
                    >
                    </view>
                    <image
                      v-show="pushConfigItem.id === item.id"
                      class="mr12"
                      :src="require('@cdn?5e717cefdef3')"
                      style="width: 44rpx; height: 44rpx"
                    />
                  </view>
                  <div class="flex flex-direction-column justify-content-start">
                    <div class="c333 fs28 font-weight-500">{{ item.title }}</div>
                    <div class="c999 fs24 font-weight-400">{{ item.cover_value }}</div>
                  </div>
                </div>
              </u-swipe-action-item>
            </div>
          </u-swipe-action>
          <u-loadmore :margin-top="24" :status="loadStatus" icon-color="#FF7752" @loadmore="loadmore"></u-loadmore>
        </div>
      </template>
      <div style="height: 220rpx"></div>
    </div>
    <div class="fixed bottom-view flex justify-content-center align-items-center safe-area-padding z999">
      <div class="btn flex justify-content-center align-items-center" @click="addConfig">
        <span class="cfff fs28 font-weight-500">新增文案配置</span>
      </div>
    </div>
    <push-config-setting-popup ref="pushConfigSettingPopup" @saveSuccess="saveSuccess" />
  </div>
</template>

<script>
import PushConfigSettingPopup from '@/pages_instool/components/goods/push-config-setting-popup.vue'
import { palletConfigList, palletConfigRemove } from '@/services/module/instool/pallet'
import { showToast } from '@/utils/tools'
import { mapMutations, mapState } from 'vuex'

export default {
  name: 'PushConfig',
  components: { PushConfigSettingPopup },
  data() {
    return {
      list: [],
      btnOptions0: [],
      btnOptions: [
        {
          text: ' ',
          style: {
            background: `transparent url(https://cdn-static.chanmama.com/sub-module/static-file/e/2/2863b028be) no-repeat center`,
            backgroundSize: '100% 100%',
            color: '#ffffff',
            'font-size': '28rpx',
            width: '16rpx',
            margin: '12rpx 16rpx'
          }
        },
        {
          text: ' ',
          style: {
            background: `transparent url(https://cdn-static.chanmama.com/sub-module/static-file/e/6/5de5112425) no-repeat center`,
            backgroundSize: '100% 100%',
            color: '#ffffff',
            'font-size': '28rpx',
            'border-radius': '0 16rpx 16rpx 0',
            width: '16rpx',
            margin: '12rpx 10rpx'
          }
        }
      ],
      page_info: {
        page: 1,
        size: 10
      },
      loadStatus: 'loadmore'
    }
  },
  computed: {
    ...mapState('pallet', ['pushConfigItem'])
  },
  onLoad() {
    this.getPalletConfigList()
  },
  onReachBottom() {
    this.loadmore()
  },
  methods: {
    ...mapMutations('pallet', ['SET_PUSH_CONFIG_ITEM']),
    loadmore() {
      if (this.loadStatus === 'nomore') return
      this.page_info.page++
      this.getPalletConfigList()
    },
    saveSuccess() {
      this.list = []
      this.page_info.page = 1
      this.getPalletConfigList()
    },
    async getPalletConfigList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await palletConfigList(this.page_info)
        if (code !== 0) {
          showToast(message)
          return
        }
        console.log('data', data.list)
        this.list = [...this.list, ...(data?.list ?? [])]
        if (data.page_info.total_page <= data.page_info.page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      } catch (e) {
        console.log('err', e)
      }
    },
    changeSelectedConfigItem(item) {
      this.SET_PUSH_CONFIG_ITEM(item)
      uni.navigateBack({
        delta: 1
      })
    },
    onSwipeClick(e, item) {
      const canEdit = item.id !== '-1'
      console.log('onSwipeClick', e, item)
      if (e.index === 0) {
        // 编辑
        if (!canEdit) {
          showToast('请不要编辑默认配置')
          return
        }
        this.$refs.pushConfigSettingPopup.onOpen(item)
      } else {
        // 删除
        if (!canEdit) {
          showToast('请不要删除默认配置')
          return
        }
        this.removePalletConfig(item.id)
      }
    },
    async removePalletConfig(id) {
      const {
        data: { code, message }
      } = await palletConfigRemove({
        id
      })
      if (code !== 0) {
        showToast(message)
        return
      }
      showToast('删除成功')
      if (this.pushConfigItem.id === id) {
        this.SET_PUSH_CONFIG_ITEM({
          id: '-1'
        })
      }
      this.saveSuccess()
    },
    addConfig() {
      this.$refs.pushConfigSettingPopup.onOpen()
    }
  }
}
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background: #f5f5f5;

  .list {
    padding-right: 24rpx;
    padding-left: 24rpx;

    .push-config-item {
      width: 702rpx;
      height: 130rpx;
      padding: 24rpx;
      background: #fff;
      border-radius: 24rpx;
      box-sizing: border-box;

      .radio {
        width: 36rpx;
        height: 36rpx;
      }
    }
  }

  .bottom-view {
    bottom: 0;
    width: 750rpx;
    height: 122rpx;
    background: #fff;

    .btn {
      width: 654rpx;
      height: 90rpx;
      background: linear-gradient(90deg, #ff6e40 0.98%, #ff5110 100%);
      border-radius: 16rpx;
    }
  }
}
</style>
