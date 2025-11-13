<template>
  <div>
    <div
      class="ui-dropdown"
      style="position: sticky; z-index: 9999; background: linear-gradient(180deg, #fcfcfc 0%, #f5f5f5 100%)"
      :style="{ top: topHeight }"
    >
      <div class="flex pt32 pb32">
        <div class="flex-1 flex justify-content-center align-items-center" @click="onClickItem(1)">
          <div class="fs24 c333 mr8">{{ value1 }}</div>
          <img v-if="!open1" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
          <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
        </div>
        <div class="flex-1 flex justify-content-center align-items-center" @click="onClickItem(2)">
          <div class="fs24 c333 mr8">{{ value2 }}</div>
          <img v-if="!open2" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
          <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
        </div>
        <div class="flex-1 flex justify-content-center align-items-center" @click="onClickItem(3)">
          <div class="fs24 c333 mr8">{{ value3 }}</div>
          <img v-if="!open3" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
          <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
        </div>
      </div>
    </div>
    <img
      src="@cdn?09468ea979e5"
      class="mb-16 m-auto ml-24"
      style="width: 710rpx; height: 140rpx"
      @click="goKjWechat"
    />
    <div class="pl24 pr24">
      <original-material-item
        v-for="(item, index) in materialList"
        :key="index"
        :item="item"
        :is-cx-material="false"
        @onClickDetail="onClickDetail"
      ></original-material-item>
    </div>
    <div v-if="loadStatus === 'nomore' && materialList.length !== 0" class="mb24 br24 pl-24" @click="onOpenCode">
      <div class="mt24">
        <img src="@cdn?ff15b3ac9574" alt="" style="width: 702rpx; height: 106rpx" />
      </div>
    </div>

    <no-data-com v-if="loadStatus !== 'loading' && materialList.length === 0" title="暂无素材"></no-data-com>

    <u-loadmore
      v-else
      :margin-top="24"
      :status="loadStatus"
      icon-color="#FF7752"
      @loadmore="onMoreList"
    ></u-loadmore>
    <type-popup
      ref="typePopupRef1"
      v-model="value1"
      :options="options1"
      :z-index="999"
      :dropdown-bottom="dropdownBottom"
      @ok="onChange"
      @open="onClickOpen"
      @close="onClickClose"
    ></type-popup>
    <type-popup
      ref="typePopupRef2"
      v-model="value2"
      :options="options2"
      :z-index="999"
      :dropdown-bottom="dropdownBottom"
      @ok="onChange"
      @open="onClickOpen"
      @close="onClickClose"
    ></type-popup>
    <type-popup
      ref="typePopupRef3"
      v-model="value3"
      :options="options3"
      :dropdown-bottom="dropdownBottom"
      :z-index="999"
      @ok="onChange"
      @open="onClickOpen"
      @close="onClickClose"
    ></type-popup>
    <code-popup ref="codePopupRef" :z-index="99999" />
    <u-popup :show="showJumpWechat" mode="center" :round="10" @close="onClose">
      <div class="popup-content">
        <div class="text-center text-36 font-bold mb-16">前往获取素材</div>
        <div class="text-center text-28 text-#86909C mb-32">最新原创素材，请前往公众号查看</div>
        <div class="flex flex-col">
          <div class="flex-1">
            <div class="confirm-btn" @click="onConfirm">立即前往</div>
          </div>
          <div class="flex-1">
            <div class="cancel-btn" @click="onClose">取消</div>
          </div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { getMaterialList } from '@/services/module/material'
import OriginalMaterialItem from '@/pages/materialLibrary/cpns/original-material-item.vue'
import { clone, concat, findIndex, propEq } from 'ramda'
import TypePopup from './type-popup.vue'
import { reportWxEvent, trackEvent } from '@/common/event'
import CodePopup from '@/components/home/code-popup.vue'
import { cmmRoutes } from '@/routes'

export default {
  name: 'CxMaterial',
  components: { CodePopup, TypePopup, OriginalMaterialItem },
  props: {
    keyword: {
      type: String,
      default: () => ''
    },
    topHeight: {
      type: String,
      default: '188rpx'
    }
  },
  data() {
    return {
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      loadStatus: 'loading',
      materialList: [],
      open1: false,
      open2: false,
      open3: false,
      value1: '全部来源',
      value2: '素材类型',
      value3: '默认排序',
      options1: [
        {
          label: '全部来源',
          value: '全部来源',
          key: '0'
        },
        {
          label: '蝉选原创',
          value: '蝉选原创',
          key: '1'
        },
        {
          label: '商家自制',
          value: '商家自制',
          key: '2'
        }
      ],
      options2: [
        {
          label: '全部',
          value: '素材类型',
          key: 0
        },
        {
          label: '视频',
          value: '视频',
          key: 2
        },
        {
          label: '图文',
          value: '图文',
          key: 3
        }
      ],
      options3: [
        {
          label: '默认排序',
          value: '默认排序',
          key: ''
        },
        {
          label: '上架时间降序',
          value: '上架时间降序',
          key: 'download_start_time',
          sort_type: 'desc'
        },
        {
          label: '上架时间升序',
          value: '上架时间升序',
          key: 'download_start_time',
          sort_type: 'asc'
        },
        {
          label: '下载人数降序',
          value: '下载人数降序',
          key: 'lingqu_author_count',
          sort_type: 'desc'
        },
        {
          label: '下载人数升序',
          value: '下载人数升序',
          key: 'lingqu_author_count',
          sort_type: 'asc'
        },
        {
          label: '佣金率降序',
          value: '佣金率降序',
          key: 'cos_ratio',
          sort_type: 'desc'
        },
        {
          label: '佣金率升序',
          value: '佣金率升序',
          key: 'cos_ratio',
          sort_type: 'asc'
        }
      ],
      dropdownBottom: '0px',
      showJumpWechat: false
    }
  },
  mounted() {
    this.getDomBottom()
  },
  methods: {
    getDomBottom(className = '.ui-dropdown', key = 'dropdownBottom') {
      this.$nextTick(() => {
        const query = uni.createSelectorQuery().in(this)
        query
          .select(className)
          .boundingClientRect((data) => {
            if (data) {
              this[key] = data.bottom + 'px'
            }
          })
          .exec()
      })
    },
    onOpenCode() {
      trackEvent('MaterialOriginal', 'Click', 'ContactXiaoCicada')
      reportWxEvent('materialoriginal_cick_contactxiaocicada')
      this.$refs.codePopupRef.onOpen([
        {
          preferenceOfficer: {
            address: require('@cdn?c61aeb4b687e')
          }
        }
      ])
    },
    onMoreList() {
      if (this.loadStatus === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getMaterialList()
    },
    async getMaterialList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: {
            data: { list, page_info }
          }
        } = await getMaterialList({
          ...this.pageInfo,
          search_str: this.keyword,
          material_belong: this.value1 === '全部来源' ? 0 : this.value1 === '蝉选原创' ? 1 : 2,
          material_type: this.options2[this.options2 |> findIndex(propEq('value', this.value2))].key,
          sort_field: this.options3[this.options3 |> findIndex(propEq('value', this.value3))].key,
          sort_type: this.options3[this.options3 |> findIndex(propEq('value', this.value3))].sort_type
        })
        this.materialList = list |> concat(this.materialList)
        this.pageInfo = clone(page_info)
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    onClickItem(number) {
      if (!this.open1 && !this.open2 && !this.open3) {
        switch (number) {
          case 1:
            this.$refs.typePopupRef1.open()
            break
          case 2:
            this.$refs.typePopupRef2.open()
            break
          case 3:
            this.$refs.typePopupRef3.open()
            break
        }
      } else {
        const arr = [this.open1, this.open2, this.open3]
        arr.forEach((i, index) => {
          if (i) {
            this.$refs['typePopupRef' + ++index].onClickClose()
          }
        })
        if (arr.indexOf(true) + 1 !== number) {
          this.$refs['typePopupRef' + number].open()
        }
      }
    },
    initPage() {
      this.materialList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0
      }
    },
    onChange() {
      this.initPage()
      this.getMaterialList()
    },
    onClickOpen(value) {
      if (value === this.value1) {
        this.open1 = true
      } else if (value === this.value2) {
        this.open2 = true
      } else {
        this.open3 = true
      }
    },
    onClickClose(value) {
      console.log(value, 'valuevalue')
      if (value === this.value1) {
        this.open1 = false
      } else if (value === this.value2) {
        this.open2 = false
      } else {
        this.open3 = false
      }
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    },
    onClickDetail() {
      // this.showJumpWechat = true
    },
    onClose() {
      this.showJumpWechat = false
    },
    onConfirm() {
      this.showJumpWechat = false
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    }
  }
}
</script>

<style scoped lang="scss">
.popup-content {
  width: 600rpx;
  padding: 48rpx 32rpx 32rpx;
  background: #fff;
  border-radius: 20rpx;
}

.cancel-btn {
  height: 88rpx;
  font-size: 32rpx;
  line-height: 88rpx;
  color: #7f7f7f;
  text-align: center;
  border-radius: 44rpx;
}

.confirm-btn {
  height: 88rpx;
  font-size: 32rpx;
  line-height: 88rpx;
  color: #fff;
  text-align: center;
  background: #ff5628;
  border-radius: 44rpx;
}
</style>
