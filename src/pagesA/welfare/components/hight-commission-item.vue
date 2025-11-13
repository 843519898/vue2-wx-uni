<template>
  <div class="mb-24 bg-f rounded-[24px] pt-26 pl-20 pr-20" @click="onDetail">
    <div class="flex">
      <img :src="item.cover" class="w-220 h-220 flex-shrink-0 rounded-[16px]" />
      <div class="flex flex-direction-column justify-content-space-between ml-20">
        <div>
          <div class="flex align-items-center">
            <div
              class="w-68 h-30 cfff fs20 font-weight-600 rounded-[4px] bg-gradient-to-r from-[#FFA891] to-[#FF5628] pt-4 pb-4 flex-shrink flex-center"
            >
              高佣团
            </div>
            <div class="flex-1">
              <div class="ellipsis-1 fs24 text-[#111111] ml-8">{{ item.title }}</div>
            </div>
          </div>
          <div class="fs22 text-[#111111] mt-20 font-weight-600">
            ¥
            <span class="fs28 num-font font-weight-600 ml-4">{{
              isShowSensitivePrice ? item.price / 100 : '??.?'
            }}</span>
          </div>
        </div>
        <div>
          <div class="text-[#AAAABA] fs-20">
            蝉选高佣<span class="ml-10">{{ item.original_ratio }}%</span>
          </div>
          <div class="bg-[#FBE8DB] h-52 mt-14 rounded-[8px] flex relative nowrap">
            <div
              class="bg-gradient-to-r from-[#FF613A] to-[#FF5628] w-220 fs-24 cfff flex align-items-center pl-16 rounded-[8px] rounded-br-[40px]"
            >
              参团高佣<span class="fs-30 num-font font-weight-600 ml-4">{{ item.target_ratio }}%</span>
            </div>
            <img src="@cdn?ce8a3c66e7c0" class="w-70 h-70 absolute left-185 -bottom-2" />
            <div class="fs-20 text-[#111111] flex align-items-center ml-20">
              多<span class="text-[#FF5628] fs-20 num-font ml-4 mr-4">¥{{ item.more_income }}</span
              >/千单
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-content-space-between align-items-center pt-40 pb-40">
      <template v-if="item.join_status === 0 || item.join_status === 3">
        <div>
          <u-line-progress
            :percentage="percentage"
            class="w-376"
            height="12rpx"
            inactive-color="#F2F4FB"
            active-color="#FFC581"
            :show-text="false"
          ></u-line-progress>
          <div class="fs-22 font-weight-600 c666 mt-12">
            {{ item.join_group_count }}人已参团，名额仅剩下<span class="ml-4 text-[#FF5628]">{{
              item.group_count - item.join_group_count
            }}</span
            >人
          </div>
        </div>
        <div @click.stop="onFuncButton">
          <u-button
            type="primary"
            shape="circle"
            color="#FF5628"
            :custom-style="{
              width: '206rpx',
              height: '72rpx',
              fontSize: '28rpx',
              fontWeight: 600
            }"
            >参团加橱窗
          </u-button>
        </div>
      </template>
      <template v-if="item.join_status === 1">
        <div class="flex align-items-center">
          <img src="@cdn?ec0b5704ece1" class="w-26 h-26" />
          <div class="fs-22 c666 ml-4 flex align-items-center count-down-commission-ui">
            <span class="mr-6">已参团，等待开团</span>
            <u-count-down :time="beginDate" format="HH:mm:ss" class="fs-22"></u-count-down>
          </div>
        </div>
        <div v-if="item.focus_step === 2" @click.stop="() => {}">
          <u-button
            type="primary"
            shape="circle"
            disabled
            color="#FF5628"
            :custom-style="{
              width: '206rpx',
              height: '72rpx',
              fontSize: '28rpx',
              fontWeight: 600
            }"
            >参团成功
          </u-button>
        </div>
        <div v-else @click.stop="goAdd">
          <u-button
            type="primary"
            shape="circle"
            color="#FFFFFF"
            :custom-style="{
              width: '206rpx',
              height: '72rpx',
              fontSize: '28rpx',
              fontWeight: 600,
              color: '#FF5628',
              border: '2rpx solid #FF5628'
            }"
            >开团提醒
          </u-button>
        </div>
      </template>
      <template v-if="item.join_status === 2">
        <div class="fs22 c666">
          已开团，<span class="num-font font-weight-600">{{ item.group_count }}</span
          >人参加
        </div>
        <div class="flex">
          <div @click.stop="onCopyLink(item)">
            <u-button
              type="primary"
              shape="circle"
              color="#FFFFFF"
              :custom-style="{
                width: '206rpx',
                height: '72rpx',
                fontSize: '28rpx',
                fontWeight: 600,
                color: '#FF5628',
                border: '2rpx solid #FF5628'
              }"
              >复制链接
            </u-button>
          </div>
          <div class="ml-20" @click.stop="onAddShowcase">
            <u-button
              type="primary"
              shape="circle"
              color="#FF5628"
              :custom-style="{
                width: '206rpx',
                height: '72rpx',
                fontSize: '28rpx',
                fontWeight: 600
              }"
              >加橱窗
            </u-button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import dayjs from 'dayjs'
import { todayday } from '@/utils/date'
import { copyToClipboard, formatUnixTime } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROM_INDEX_COMMISSION_GROUP } from '@/utils/const/from-index'
import { SOURCE_HIGH_COMMISSION_GROUP_TO_DETAIL } from '@/utils/const/add-source'
import { getCommonUc } from '@/services/module/product'
import {
  SOURCE_COPY_LINK,
  SOURCE_PC_VIDEO_CLIP_COPY,
  SOURCE_HIGH_COMMISSION_GROUP_TO_COPY
} from '@/utils/const/add-source'
import { myCache } from '@/utils/storage'
import { isRelease } from '@/utils/env'
import { mapGetters } from 'vuex'

export default {
  name: 'HighCommissionItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['isShowSensitivePrice']),
    percentage() {
      return Math.round((this.item.join_group_count / this.item.group_count) * 100)
    },
    beginDate() {
      const endTime = dayjs(`${todayday()[0]} 23:59:59`).valueOf()
      const startTime = dayjs().valueOf() // 获取当前时间的 dayjs 对象
      return endTime - startTime
    }
  },
  methods: {
    copyToClipboard,
    async onFuncButton() {
      this.$emit('onSuccess', [this.item])
    },
    goAdd() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
    },
    onAddShowcase() {
      this.$emit('onAddShowCase', this.item)
    },
    onDetail() {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: this.item.product_id,
          from_index: FROM_INDEX_COMMISSION_GROUP,
          add_source: SOURCE_HIGH_COMMISSION_GROUP_TO_DETAIL
        },
        {
          cover: this.item.cover ?? ''
        }
      )
    },
    async onCopyLink({ detail_url, match_id }) {
      try {
        const obj = {
          product_url: detail_url,
          add_source: SOURCE_HIGH_COMMISSION_GROUP_TO_COPY,
          user_id: myCache('user_id') ? myCache('user_id') - 0 : '',
          from_index: FROM_INDEX_COMMISSION_GROUP,
          match_id
        }
        const {
          data: { data, errCode, errMsg }
        } = await getCommonUc(obj)
        if (errCode === 0) {
          // copyToClipboard(item.detail_url, '复制成功')
          copyToClipboard(data?.product_url)
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
        }
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
