<template>
  <!--页面最小高度背景-->
  <div class="pt-24 p-l24 pr-24 min-h-[100vh] bg-[#F8F9FA]">
    <!--商品链接/id输入框-->
    <div class="flex flex-col justify-between h-240 p-24 rounded-16 bg-[#EDEDF0]">
      <!--商品链接/id文本多行输入框-->
      <div class="h-160">
        <textarea
          v-model="textInput"
          class="w-full h-full placeholder-[#86909C] placeholder:text-12 placeholder:text-normal"
          maxlength="10000000"
          type="text"
          placeholder="输入商品链接/ID，多个商品换行或“,”隔开，最多支持1000条"
        />
      </div>

      <!--删除/粘贴输入内容功能-->
      <div class="flex justify-end">
        <img src="@cdn?aaabe528deea" alt="删除" class="w-40 h-40" @click="deleteTextInput()" />
        <!--蝉选粘贴功能被封
          <div class="mb-0 flex justify-end text-28 text-[#FF5628]"
          @click="pasteText()">粘贴</div>
          -->
      </div>
    </div>
    <!--批量查高佣功能按钮-->
    <div class="mt-32">
      <u-button
        :disabled="!textInput"
        :throttle-time="500"
        type="primary"
        shape="circle"
        color="#FF5628"
        @click="handleBatchSearch()"
        >批量查高佣
      </u-button>
    </div>
    <!--批量查高佣商品列表-->
    <div class="mt-32">
      <!--表头标题及筛选-->
      <div v-if="hasSearched">
        <div class="flex items-center justify-between">
          <div v-if="total > 0" class="text-28 ml-8 font-bold">为你找到 {{ total }} 款商品</div>
          <div v-else class="text-28 ml-8 font-bold">未查询到相关商品</div>
          <label class="mr-8">
            <u-checkbox-group>
              <u-checkbox
                v-model="isHighCommissionOnly"
                size="14"
                active-color="#FF5628"
                label-size="24rpx"
                class="text-#4E5969"
                label="只看蝉选高佣"
                name="high"
                @change="filterListByType"
              ></u-checkbox>
            </u-checkbox-group>
          </label>
        </div>
      </div>
      <!--商品列表卡片-->
      <goods-card
        v-for="item in flowList"
        :key="item.id"
        v-model="selectList"
        :item="item"
        :is-check-all="value"
        :no-select-list="noSelectList"
        :is-click-all-check-box="isClickAllCheckBox"
        @onClickDetail="onClickDetail"
        @onNoSelectGoods="onNoSelectGoods"
        @onNoDelSelectGoods="onNoDelSelectGoods"
        @onChangeIsClickAllCheckBox="
          (num) => {
            isClickAllCheckBox = num
          }
        "
      ></goods-card>
    </div>
    <!--固定底部操作栏-->
    <div
      class="h-190 w-full pt-32 pl-48 pr-24 pb-84 fixed left-0 bottom-0 bg-white flex justify-between box-border"
    >
      <!--全选按钮-->
      <div class="flex align-items-center w-260 flex-shrink-0" @click="onClickAllBox">
        <cx-a-checkbox
          :list="value"
          check-id="all"
          :width="34"
          :height="34"
          :border-line="4"
          background-color="#FF3433"
        ></cx-a-checkbox>
        <span class="fs28 font-weight-600 c333 ml24 nowrap"
          >全选({{ selectNumber }}/{{ pageInfo.total_count }})</span
        >
      </div>
      <div class="flex items-center">
        <!--复制链接按钮-->
        <div class="w-80 mr-48 flex flex-wrap justify-center" @click="onCopyLink">
          <img src="@cdn?aceb80542f9c" class="w-36 h-36" alt="" />
          <div class="text-20">复制链接</div>
        </div>
        <!--加橱窗按钮-->
        <u-button
          type="primary"
          color="#FF5628"
          shape="circle"
          :custom-style="{
            width: '200rpx',
            fontWeight: '600',
            background: '#FFF',
            color: '#FF5628'
          }"
          @click="handleAddDisplayWindow"
          >加橱窗
        </u-button>
      </div>
    </div>
    <dou-showcase-popup
      ref="douShowcasePopup"
      title="选择抖音号"
      :add_source="138"
      from_index="1239"
      @success="onAddSuccess"
    />
  </div>
</template>

<script>
import { batchSearchHighRatio } from 'services/module/commssion.js'
import { getBatchSearchHighRatioSession } from 'services/module/commssion.js'
import { batchSearchHighRatioList } from 'services/module/commssion.js'
import { copyURL } from 'services/module/commssion.js'
import CxACheckbox from './components/cxA-checkbox.vue'
import GoodsCard from './components/goods-card.vue'
import { showToast } from '@/utils/tools'
import { pluck, remove, join } from 'ramda'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import { cmmRoutes } from '@/routes'

export default {
  components: { GoodsCard, CxACheckbox, DouShowcasePopup },
  data() {
    return {
      textInput: '', //存储用户输入内容
      session_id: '', //存会话的session_id
      type: 0, //商品的类型（1蝉选高佣、2非蝉选高佣、为空返回全部）
      sort_by: '', //默认列表筛选
      flowList: [], //商品列表数据
      isHighCommissionOnly: true,
      hasSearched: false, //是否查询完商品
      total: '', //返回的总商品数
      copyList: [], //商品复制链接的URL
      AddList: [], //加橱窗的商品列表
      value: [], // 判断是否全选
      isClickAllCheckBox: 1,
      selectList: [], // 正选选中的商品
      noSelectList: [], // 反选被取消的筛选
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    }
  },
  computed: {
    selectNumber() {
      return this.value.length > 0
        ? this.pageInfo.total_count
        : this.isClickAllCheckBox === 3
        ? this.pageInfo.total_count - this.noSelectList.length
        : this.selectList.length
    }
  },
  watch: {
    selectList(newVal) {
      if (newVal.length === 0 && this.flowList.length === 0) return
      if (
        (this.isClickAllCheckBox === 3
          ? this.pageInfo.total_count - this.noSelectList.length
          : this.selectList.length) === this.pageInfo.total_count
      ) {
        this.value = [
          {
            id: 'all'
          }
        ]
        return
      }
      if (newVal.length < this.flowList.length) {
        this.value = []
      } else {
        this.value = [
          {
            id: 'all'
          }
        ]
      }
    },
    noSelectList(newVal) {
      if (newVal.length === 0 && this.flowList.length === 0) return
      if (
        (this.isClickAllCheckBox === 3
          ? this.pageInfo.total_count - this.noSelectList.length
          : this.selectList.length) === this.pageInfo.total_count
      ) {
        this.value = [
          {
            id: 'all'
          }
        ]
      }
    }
  },
  mounted() {
    this.getSessionId()
  },
  methods: {
    //清空输入框内容
    deleteTextInput() {
      this.textInput = ''
    },
    filterListByType(isChecked) {
      // 根据复选框的状态筛选数据
      isChecked ? (this.type = 1) : (this.type = 0)
      console.log('checkbox状态：', isChecked, '商品的类型：', this.type)
      this.changeList()
    },
    async changeList() {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      ;(this.isClickAllCheckBox = 1),
        (this.value = []), //清空是否全选
        (this.selectList = []), // 清空正选选中的商品
        (this.noSelectList = []), // 清空反选被取消的筛选
        (this.flowList = []) // 清空之前的商品列表

      try {
        const {
          data: { code, msg, data, errCode }
        } = await batchSearchHighRatioList({
          session_id: this.session_id,
          type: this.type,
          order_by: 'desc',
          ...this.pageInfo
        })
        this.flowList = data?.list ?? []
        this.pageInfo = data?.page_info
        this.total = data?.total
        this.hasSearched = true
      } catch (e) {
        console.log(e)
      }
    },
    /*粘贴剪贴板功能-蝉选小程序功能被封
    async pasteText() {
      // 使用 uni.getClipboardData 读取剪贴板内容
      uni.getClipboardData({
        success: (res) => {
          const text = res.data; // 获取剪贴板内容
          this.textInput += text; // 将粘贴的文本追加到输入框中
        },
        fail: (error) => {
          console.error("粘贴失败，请检查剪贴板权限", error);
        }
      });
    },*/
    async getSessionId() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBatchSearchHighRatioSession()
        this.session_id = data?.session_id
        console.log('我收到session-id了', this.session_id)
      } catch (e) {
        console.log(e)
      }
    },
    async handleBatchSearch(session_id, search) {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      ;(this.isClickAllCheckBox = 1),
        (this.value = []), //清空是否全选
        (this.selectList = []), // 清空正选选中的商品
        (this.noSelectList = []), // 清空反选被取消的筛选
        (this.type = 0), //清除商品筛选条件
        (this.flowList = []) // 清空之前的商品列表
      this.total = 0 // 重置商品总数
      this.hasSearched = false // 重置查询状态
      await this.getSessionId() //获取新的session_id
      //尝试调取search接口，返回code，当code==0时，获取list
      try {
        const {
          data: { code, msg, data, errCode }
        } = await batchSearchHighRatio({
          session_id: this.session_id,
          search: this.textInput
        })
        console.log('我收到了code，值是', code)
        if (code !== 0) {
          // this.errMsg = msg
          // showToast(msg)
        } else {
          // this.errMsg = ''
          //获取list
          try {
            const {
              data: { code, msg, data, errCode }
            } = await batchSearchHighRatioList({
              session_id: this.session_id,
              type: this.type,
              order_by: 'desc',
              ...this.pageInfo
            })
            this.flowList = data?.list ?? []
            this.pageInfo = data?.page_info
            this.total = data?.total
            this.hasSearched = true
          } catch (e) {
            console.log(e)
          }
        }
      } catch (e) {
        console.log(e)
      }
    },
    async handleCopyURL() {
      try {
        const {
          data: { code, msg, data, errCode }
        } = await copyURL({
          from: 1, //复制链接为1，同步小黄车为2，添加橱窗为3
          from_index: '1239', //资源位
          ids: this.selectList.map((item) => item.id),
          exclude_ids: this.noSelectList.map((item) => item.id),
          is_all: this.value.length,
          session_id: this.session_id,
          type: this.type,
          order_by: 'desc',
          ...this.pageInfo
        })
        this.copyList = data?.list
        console.log(
          '商品的URL',
          this.copyList.map((item) => item.url)
        )
      } catch (e) {
        console.log(e)
      }
    },
    async onCopyLink() {
      console.log(this.selectList)
      console.log(this.noSelectList)
      if (this.selectNumber === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      await this.handleCopyURL()
      try {
        console.log(this.copyList, 'copyList')
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(this.copyList |> pluck('url') |> join(',')),
          envVersion: require('@/../get-version-env')(),
          complete: () => {
            uni.hideLoading()
          },
          success: (res) => {
            // 打开小程序成功的回调函数
            console.log('打开小程序成功', res)
          },
          fail: (res) => {
            // 打开小程序失败的回调函数
            console.error('打开小程序失败', res)
          }
        })
      } catch (e) {
        console.log(e)
      }
    },

    //this.$refs.douShowcasePopup.onOpen([this.dataInfo], 0, isFromInvestment ? isFromInvestment : '')
    async handleAddDisplayWindow() {
      if (this.selectNumber === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      try {
        const {
          data: { code, msg, data, errCode }
        } = await copyURL({
          from: 3, //复制链接为1，同步小黄车为2，添加橱窗为3
          from_index: '1239', //资源位
          ids: this.selectList.map((item) => item.id),
          exclude_ids: this.noSelectList.map((item) => item.id),
          is_all: this.value.length,
          session_id: this.session_id,
          type: this.type,
          order_by: 'desc',
          ...this.pageInfo
        })
        this.AddList = data?.list
        console.log('加橱窗的商品', this.AddList)
        console.log(
          '加橱窗的商品id',
          this.AddList.map((item) => item.product_id)
        )
        console.log('是否全选,1是0否', this.value.length)
        this.$refs.douShowcasePopup.onOpen(this.AddList, 0)
      } catch (e) {
        console.log(e)
      }
    },
    onNoSelectGoods(item) {
      this.value = []
      this.noSelectList.push(item)
    },
    onNoDelSelectGoods({ product_id, id }) {
      const idx = this.noSelectList |> pluck('id')
      this.noSelectList = this.noSelectList |> remove(idx.indexOf(id), 1)
    },
    onClickAllBox() {
      if (this.value.length > 0) {
        this.isClickAllCheckBox = 1
        this.value = []
        this.selectList = []
      } else {
        this.isClickAllCheckBox = 2
        this.noSelectList = []
        this.value = [
          {
            product_id: 'all'
          }
        ]
        this.selectList = this.flowList
      }
    },
    onAddSuccess() {},
    onClickDetail(item) {
      // this.$emit('itemClickDetail', item)
      /*if (this.shouldReportClick) {
        try {
          report({
            first_category: '',
            big_category: '',
            action: 'click_jx_product',
            location: 'detail',
            keyword: this.keyword,
            result_num: item.result_num,
            page: item.page,
            request_id: item.request_id,
            result_array: [item.product_id]
          })
        } catch (e) {
          console.log(e)
        }
      }*/
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: item.is_recommend ? INDEX_LIBRARY_SERVICR_BIT : this.from_index,
          request_id: item.request_id,
          //reportKeyword: encodeURIComponent(this.keyword),
          //source_position: this.sourcePosition,
          index_in_list: item.indexInList
        },
        {
          cover: item.cover ?? ''
        }
      )
    }
  }
}
</script>

<style></style>
