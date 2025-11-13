<template>
  <div>
    <div v-if="token" class="page-background-F5F5F5">
      <div>
        <div
          v-if="showOneBtn"
          class="pl24 pr40 pt40 pb40 bg-f mb24 flex justify-content-center justify-content-space-between align-items-center"
        >
          <div class="details-title">一键开启</div>
          <u-switch
            v-model="allOpenStatus"
            size="22"
            active-color="#FF5628"
            :loading="loading"
            @change="allChange"
          ></u-switch>
        </div>
        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">爆单提醒</div>
            <u-switch
              v-model="blast_status"
              size="22"
              active-color="#FF5628"
              :loading="blast_status_loading"
              @change="blastChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">1分钟内订单量大于等于设定值即为爆单</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>
          <div class="flex align-items-center justify-content-space-between" @click="blastingSet">
            <div class="c333 fs24 font-weight-400">爆单设置</div>
            <div class="flex align-items-center">
              <div>{{ config.blast_count }}单/1分钟</div>
              <image :src="require('@cdn?4124d8651faa')" class="img-icon2 ml16"></image>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">商品高佣通知</div>
            <u-switch
              v-model="cosratio_change_status"
              size="22"
              active-color="#FF5628"
              :loading="cosratio_change_status_loading"
              @change="cosratioChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，您将收到橱窗商品可换高佣的通知</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">橱窗商品佣金变动监控</div>
            <u-switch
              v-model="store_cos_ratio_status"
              size="22"
              active-color="#FF5628"
              :loading="store_cos_ratio_status_loading"
              @change="onChangeStore"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开后，监控橱窗商品佣金变低、变高、掉链，且微信通知你</div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">出单商品佣金变动通知</div>
            <u-switch
              v-model="cos_ratio_status"
              size="22"
              active-color="#FF5628"
              :loading="explosives_notice_loading"
              @change="onChangeMoney"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天收到橱窗动销商品佣金变低或变高的通知</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">出单商品掉链通知</div>
            <u-switch
              v-model="link_status"
              size="22"
              active-color="#FF5628"
              :loading="bulletin_notice_loading"
              @change="onChangeLink"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天收到橱窗动销商品掉链或恢复链接的通知</div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">每日战报</div>
            <u-switch
              v-model="dayily_status"
              size="22"
              active-color="#FF5628"
              :loading="dayily_status_loading"
              @change="dayilyChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">每日0点给你推送一天出单数据</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>

          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">自动生成战报海报</div>
            <u-switch
              v-model="auto_poster_status"
              size="22"
              active-color="#FF5628"
              :loading="auto_poster_loading"
              @change="autoPosterChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">当GMV达到一定规则后，自动生成战报海报</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>

          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">爆单战报通知</div>
            <u-switch
              v-model="blast_report_status"
              size="22"
              active-color="#FF5628"
              :loading="blast_report_loading"
              @change="blastReportChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">开启后，战报生成后第一时间微信通知你</div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">定时业绩推送</div>
            <u-switch
              v-model="report_status"
              size="22"
              active-color="#FF5628"
              :loading="report_status_loading"
              @change="reportChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">根据你设置的时间频率，给你推送出单数据</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>
          <div class="flex align-items-center justify-content-space-between" @click="pushSet">
            <div class="c333 fs24 font-weight-400">推送频率</div>
            <div class="flex align-items-center">
              <div>{{ config.report_interval }}小时/1次</div>
              <image :src="require('@cdn?4124d8651faa')" class="img-icon2 ml16"></image>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">爆品通知</div>
            <u-switch
              v-model="explosives_notice"
              size="22"
              active-color="#FF5628"
              :loading="explosives_notice_loading"
              @change="explosivesChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到对标达人的爆品动态哦</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">简报通知</div>
            <u-switch
              v-model="bulletin_notice"
              size="22"
              active-color="#FF5628"
              :loading="bulletin_notice_loading"
              @change="bulletinChange"
            ></u-switch>
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到对标达人的动态简报哦</div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">切片商品上新通知</div>
            <u-switch
              v-model="QPConfig.new_product_template"
              size="22"
              active-color="#FF5628"
              :loading="QPConfigLoading"
              @change="switchQPConfig('new_product_template')"
            />
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到切片工作台商品上新通知</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>

          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">切片达人开播通知</div>
            <u-switch
              v-model="QPConfig.new_live_template"
              size="22"
              active-color="#FF5628"
              :loading="QPConfigLoading"
              @change="switchQPConfig('new_live_template')"
            />
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到切片授权达人开播通知</div>

          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">切片最新直播素材通知</div>
            <u-switch
              v-model="QPConfig.new_clip_template"
              size="22"
              active-color="#FF5628"
              :loading="QPConfigLoading"
              @change="switchQPConfig('new_clip_template')"
            />
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到切片最新直播素材生成通知</div>
        </div>

        <div class="card">
          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">独立工具直播通知</div>
            <u-switch
              v-model="QPConfig.clip_tools_live_template"
              size="22"
              active-color="#FF5628"
              :loading="QPConfigLoading"
              @change="switchQPConfig('clip_tools_live_template')"
            />
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到独立工具直播通知</div>
          <u-line color="#EBEBEB" margin="32rpx 0 38rpx"></u-line>

          <div class="flex justify-content-space-between align-items-center">
            <div class="details-title">独立工具素材上新通知</div>
            <u-switch
              v-model="QPConfig.clip_tools_clip_template"
              size="22"
              active-color="#FF5628"
              :loading="QPConfigLoading"
              @change="switchQPConfig('clip_tools_clip_template')"
            />
          </div>
          <div class="c999 fs20 font-weight-400 mt16">打开通知，每天都能收到独立工具素材上新通知</div>
        </div>
      </div>
      <picker-com
        ref="pickerCom"
        title="推送频率"
        :data="pickerRange"
        :select-id="config.report_interval"
        :reset-on-open="true"
        @select="reportSet"
      ></picker-com>
      <!--    <u-picker v-model="pushDialog" mode="selector" :default-selector="reportArray" :range="pickerRange" @confirm="reportSet" range-key="name"></u-picker>-->
      <AttentionPopup ref="AttentionPopupRef" @ok="toAttentionPage"></AttentionPopup>
    </div>

    <div v-else class="h-screen w-screen bg-#E2E2E2" @click="goLogin">
      <img src="@cdn?a3bdf4431a5c" alt="" class="w-full" mode="widthFix" />
    </div>
    <wechat-service-popup ref="wechatServicePopupRef"></wechat-service-popup>
  </div>
</template>

<script>
import {
  getBlastConfig,
  getCreateOne,
  getHasSubscribe,
  getUswitchConfig,
  uSwitchSetConfig
} from '@/services/module/user.js'
import {
  changeQPConfig,
  getQPConfigList,
  getSetDingBlast,
  getSetDynamicReport
} from '@/services/module/see-hot-goods.js'
import { exitLogin } from '@/common/login'
import { mapActions, mapGetters } from 'vuex'
import AttentionPopup from './components/attention-popup.vue'
import PickerCom from '@/pagesA/components/common/picker-com.vue'
import { cmmRoutes } from '@/routes'
import { authList } from '@/services/module/dou'
import WechatServicePopup from './components/wechat-service-popup.vue'

export default {
  components: {
    PickerCom,
    AttentionPopup,
    WechatServicePopup
  },
  onLoad() {},
  onShow() {
    if (!this.token) {
      uni.navigateTo({
        url: '/pagesA/common/login/index'
      })
      return
    }
    this.$nextTick(() => {
      this.init()
    })
  },
  data() {
    return {
      allOpenStatus: false,
      blast_status: false,
      dayily_status: false,
      cosratio_change_status: false,
      report_status: false,
      explosives_notice: false,
      bulletin_notice: false,
      loading: false,
      blast_status_loading: false,
      dayily_status_loading: false,
      cosratio_change_status_loading: false,
      report_status_loading: false,
      explosives_notice_loading: false,
      bulletin_notice_loading: false,
      auto_poster_loading: false,
      blast_report_loading: false,
      pushDialog: false,
      cos_ratio_status: false,
      link_status: false,
      store_cos_ratio_status: false,
      // 自动生成战报
      auto_poster_status: false,
      // 爆单战报
      blast_report_status: false,
      store_cos_ratio_status_loading: false,
      reportArray: [0],
      pickerRange: [
        { name: '1小时/1次', key: 1 },
        { name: '2小时/1次', key: 2 },
        { name: '3小时/1次', key: 3 },
        { name: '4小时/1次', key: 4 },
        { name: '5小时/1次', key: 5 },
        { name: '6小时/1次', key: 6 }
      ],
      config: {
        blast_status: 2,
        blast_count: 0,
        dayily_status: 2,
        report_status: 2,
        report_interval: 0,
        auto_poster_status: 2,
        blast_report_status: 2
      },
      QPConfigLoading: false,
      QPConfig: {
        new_product_template: false, //是否开启商品上新推送
        new_live_template: false, //是否开启达人开播推送
        new_clip_template: false, //是否开启素材生成推送
        clip_tools_live_template: false, //是否开启独立工具直播通知
        clip_tools_clip_template: false //是否开启独立工具素材上新通知
      },
      showConfirm: false
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    showOneBtn() {
      return (
        this.config.blast_status == 2 ||
        this.config.dayily_status == 2 ||
        this.config.cosratio_change_status == 2 ||
        this.config.report_status == 2 ||
        this.config.cos_ratio_status == 2 ||
        this.config.link_status == 2 ||
        this.config.store_cos_ratio_status == 2 ||
        this.config.auto_poster_status == 2 ||
        this.config.blast_report_status == 2 ||
        !this.explosives_notice ||
        !this.bulletin_notice
      )
    }
  },
  watch: {
    token: {
      handler(v) {
        if (v) {
          this.init()
        }
      }
    },
    config: {
      immediate: true,
      deep: true,
      handler(newVal) {
        this.handleWatch()
      }
    },
    explosives_notice: {
      immediate: true,
      deep: true,
      handler(newVal) {
        this.handleWatch()
      }
    },
    bulletin_notice: {
      immediate: true,
      deep: true,
      handler(newVal) {
        this.handleWatch()
      }
    }
  },
  methods: {
    ...mapActions('share', ['setHomeShareInfo']),
    init() {
      this.getHasSubscribeMet()
      this.getQPConfigList()
      this.getInit()
      this.getExplosivesInit()
      this.getBulletinInit()
      this.getUswitchConfig()
    },
    handleWatch() {
      if (
        this.config.blast_status == 2 ||
        this.config.dayily_status == 2 ||
        this.config.cosratio_change_status == 2 ||
        this.config.report_status == 2 ||
        this.config.cos_ratio_status == 2 ||
        this.config.link_status == 2 ||
        this.config.store_cos_ratio_status == 2 ||
        this.config.auto_poster_status == 2 ||
        this.config.blast_report_status == 2 ||
        !this.explosives_notice ||
        !this.bulletin_notice
      ) {
        this.allOpenStatus = false
      } else {
        this.allOpenStatus = true
      }
    },
    goLogin() {
      cmmRoutes.nav2_login()
    },
    async getHasSubscribeMet() {
      const that = this
      const {
        data: { data, errMsg, errCode }
      } = await getHasSubscribe(undefined, false)
      if (!errCode) {
        if (data.hasUnionId === false) {
          wx.showModal({
            content: '你还未进行微信授权登录，请先退出登录使用微信授权登录',
            confirmColor: '#ff7752',
            confirmText: '去登录',
            success: (res) => {
              if (res.confirm) {
                that.confirmOut()
                that.setHomeShareInfo({})
              }
            }
          })
        } else if (data.step === 1) {
          that.$refs.wechatServicePopupRef.open()
        }
        if (data.hasUnionId && data.step !== 1) {
          this.showGoDy()
        }
      }
    },
    // 没有授权抖音号强制授权
    async showGoDy() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await authList({}, false)
        if (errCode !== 0) {
          console.log(errMsg)
        } else if ((data?.list ?? [])?.length <= 0) {
          wx.showModal({
            content: '授权抖音号才能进行开关操作',
            confirmColor: '#ff7752',
            confirmText: '去授权',
            success: (res) => {
              if (res.confirm) {
                uni.navigateTo({
                  url: `/pagesA/douyin/index`
                })
              } else {
                uni.navigateBack({
                  fail: () => {
                    uni.reLaunch({ url: '/pages/index/index' })
                  }
                })
              }
            }
          })
        }
      } catch (e) {
        console.log(e)
      }
    },
    async getExplosivesInit() {
      const {
        data: { errCode, data }
      } = await getSetDingBlast({ status: 0 }, false)
      if (!errCode) {
        this.explosives_notice = data.status === 2
      }
    },
    async getBulletinInit() {
      const {
        data: { errCode, data }
      } = await getSetDynamicReport({ status: 0 }, false)
      if (!errCode) {
        this.bulletin_notice = data.status === 2
      }
    },
    async getUswitchConfig() {
      try {
        const {
          data: { errCode, data }
        } = await getUswitchConfig()
        if (!errCode) {
          this.auto_poster_status = data.auto_report_notice.status === 2
          this.blast_report_status = data.report_wechat_notice.status === 2
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.auto_poster_loading = false
        this.blast_report_loading = false
      }
    },
    async getQPConfigList() {
      if (this.QPConfigLoading) return
      try {
        this.QPConfigLoading = true
        const {
          data: { errCode, data }
        } = await getQPConfigList({}, false)
        if (errCode === 0) {
          this.QPConfig = { ...data }
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.QPConfigLoading = false
      }
    },
    async switchQPConfig(key) {
      if (this.QPConfigLoading) return
      try {
        const value = this.QPConfig[key]
        this.QPConfigLoading = true
        const {
          data: { errCode, data, errMsg }
        } = await changeQPConfig({ is_open: value, config_type: key }, false)
        if (errCode !== 0) {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.QPConfigLoading = false
        this.$nextTick(this.getQPConfigList)
      }
    },
    async getInit() {
      this.loading = true
      const {
        data: { data, errMsg, errCode }
      } = await getBlastConfig(undefined, false)
      this.loading = false
      if (!errCode) {
        this.config = data
        const {
          blast_status,
          dayily_status,
          report_status,
          cos_ratio_status,
          link_status,
          store_cos_ratio_status,
          cosratio_change_status
        } = data
        this.blast_status = blast_status === 1
        this.dayily_status = dayily_status === 1
        this.cosratio_change_status = cosratio_change_status === 1
        this.report_status = report_status === 1
        this.cos_ratio_status = cos_ratio_status === 1
        this.store_cos_ratio_status = store_cos_ratio_status === 1
        this.link_status = link_status === 1
        // if (data.id === 0) {
        //   uni.showToast({
        //     title: '您已关注公众号，默认为您开启爆单提醒',
        //     icon: 'none'
        //   })
        // }
      }
    },
    cosratioChange(val) {
      this.cosratio_change_status_loading = true
      const formData = {
        ...this.config,
        cosratio_change_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    toAttentionPage() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
    },
    async confirmOut() {
      await exitLogin()
    },
    blastChange(val) {
      this.blast_status_loading = true
      const formData = {
        ...this.config,
        blast_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    dayilyChange(val) {
      this.dayily_status_loading = true
      const formData = {
        ...this.config,
        dayily_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    reportChange(val) {
      this.report_status_loading = true
      const formData = {
        ...this.config,
        report_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    async explosivesChange(val) {
      this.explosives_notice_loading = true
      const {
        data: { errCode, data, errMsg }
      } = await getSetDingBlast({ status: val ? 2 : 1 })
      this.explosives_notice_loading = false
      this.getExplosivesInit()
      this.handleStep(errCode, errMsg, val, data)
    },
    async bulletinChange(val) {
      this.bulletin_notice_loading = true
      const {
        data: { errCode, data, errMsg }
      } = await getSetDynamicReport({ status: val ? 2 : 1 })
      this.bulletin_notice_loading = false
      this.getBulletinInit()
      this.handleStep(errCode, errMsg, val, data)
    },
    handleStep(errCode, errMsg, val, data) {
      if (errCode === 0) {
        uni.showToast({
          title: val ? '打开通知成功！' : '关闭通知成功！',
          icon: 'none'
        })
      } else {
        if (errCode === 50001) {
          if (data.step === 1) {
            uni.showToast({ title: errMsg, icon: 'none' })
          } else if (data.step === 0) {
            const that = this
            wx.showModal({
              content: errMsg,
              confirmColor: '#ff7752',
              confirmText: '去授权',
              success: (res) => {
                if (res.confirm) {
                  that.confirmOut()
                  that.setHomeShareInfo({})
                }
              }
            })
          }
        } else {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
      }
    },
    allChange() {
      const formData = {
        ...this.config,
        blast_status: 1,
        dayily_status: 1,
        cosratio_change_status: 1,
        report_status: 1,
        cos_ratio_status: 1,
        store_cos_ratio_status: 1,
        link_status: 1,
        auto_poster_status: 1,
        blast_report_status: 1
      }
      this.explosives_notice = true
      this.bulletin_notice = true
      this.cos_ratio_status = true
      this.link_status = true
      this.store_cos_ratio_status = true
      this.loading = true
      this.setSetting(formData, 'all')
      this.explosivesChange(true)
      this.bulletinChange(true)
    },
    initLoading() {
      this.loading = false
      this.blast_status_loading = false
      this.dayily_status_loading = false
      this.cosratio_change_status_loading = false
      this.report_status_loading = false
      this.auto_poster_loading = false
      this.blast_report_loading = false
    },
    async setSetting(formData, isAll = false) {
      try {
        const {
          data: { errCode, errMsg, data }
        } = await getCreateOne(formData)
        if (!errCode) {
          uni.showToast({
            title: isAll ? `开启成功！` : `修改成功`,
            icon: 'none'
          })
        } else if (errCode == 50001) {
          wx.showModal({
            content: errMsg,
            confirmColor: '#ff7752',
            confirmText: '去授权',
            success: (res) => {
              if (res.confirm) {
                uni.navigateTo({
                  url: `/pagesA/douyin/index`
                })
              }
            }
          })
        } else {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.initLoading()
        this.getInit()
        this.getUswitchConfig()
      }
    },
    pushSet() {
      this.$refs.pickerCom.onOpen()
    },
    setDataToUrl() {
      return `?blast_status=${this.config.blast_status}&blast_count=${this.config.blast_count}&dayily_status=${this.config.dayily_status}&cosratio_change_status=${this.config.cosratio_change_status}&report_status=${this.config.report_status}&report_interval=${this.config.report_interval}`
    },
    blastingSet() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/single-set-blasting${this.setDataToUrl()}`
      })
    },
    reportSet(key) {
      console.log({ key })
      const formData = {
        ...this.config,
        report_interval: key
      }
      this.setSetting(formData)
    },
    onChangeMoney(val) {
      this.cos_ratio_status = true
      const formData = {
        ...this.config,
        cos_ratio_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    onChangeLink(val) {
      this.link_status = true
      const formData = {
        ...this.config,
        link_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    onChangeStore(val) {
      this.store_cos_ratio_status = true
      const formData = {
        ...this.config,
        store_cos_ratio_status: val === true ? 1 : 2
      }
      this.setSetting(formData)
    },
    autoPosterChange(val) {
      console.log({ val })
      this.auto_poster_loading = true
      const formData = {
        name: 'auto_report_notice',
        status: val === true ? 2 : 1
      }
      this.setReportSetting(formData)
    },
    // 爆单战报-微信通知
    blastReportChange(val) {
      this.blast_report_loading = true
      const formData = {
        name: 'report_wechat_notice',
        status: val === true ? 2 : 1
      }
      this.reportWechatChange(formData)
    },
    async reportWechatChange(formData) {
      this.blast_report_loading = true
      const {
        data: { errCode, data, errMsg }
      } = await getSetDingBlast(formData)
      this.blast_report_loading = false
      this.handleStep(errCode, errMsg, formData.status === 2, data)
      this.getUswitchConfig()
    },
    async setReportSetting(formData) {
      try {
        const {
          data: { errCode, errMsg }
        } = await uSwitchSetConfig(formData)
        if (!errCode) {
          uni.showToast({ title: '设置成功', icon: 'none' })
        } else {
          uni.showToast({ title: errMsg, icon: 'none' })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.getUswitchConfig()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.card {
  padding: 40rpx 24rpx 30rpx;
  margin: 24rpx;
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.page-background-F5F5F5 {
  &::before {
    position: fixed;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100vw;
    height: 100vh;
    background: #f5f5f5;
    content: ' ';
  }

  padding-bottom: calc(10rpx + env(safe-area-inset-bottom)); /* window-bottom + 适配 iPhoneX */
}

.img-icon2 {
  width: 14rpx;
  height: 24rpx;
}
</style>
