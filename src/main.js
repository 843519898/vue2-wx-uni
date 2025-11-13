import Vue from 'vue'
import App from './App'
import store from './store'
import uView from 'uview-ui'
import share from '@/mixins/share.js'
import CommonMixin from '@/mixins/common.js'
import backApp from '@/components/common/back-app-button.vue'
import noDataCom from '@/components/common/no-data-com.vue'
import pointsToast from '@/components/points/points-toast.vue'
import waterMark from '@/components/water-mark.vue'
import cmmImage from '@/components/common/cmm-image.vue'
import filters from './vue-plugins/vue-filter'
import '@/routes/guards'
import 'uno.css'

Vue.mixin(share) // 设置全局分享文案
Vue.mixin(CommonMixin)
Vue.use(uView)
Vue.use(filters)
Vue.config.productionTip = false
Vue.component('BackApp', backApp)
Vue.component('NoDataCom', noDataCom)
Vue.component('PointsToast', pointsToast)
Vue.component('WaterMark', waterMark)
Vue.component('CmmImage', cmmImage)
App.mpType = 'app'

const app = new Vue({
  store,
  ...App
})
app.$mount()
