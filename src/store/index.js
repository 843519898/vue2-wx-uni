import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
// import route from './modules/route'
// import configAd from './modules/configAd'
import common from './modules/common'
import region from './modules/region'
import share from './modules/share'
import pallet from './modules/pallet'
import points from './modules/points'
import home from '@/store/modules/home'
import platform from '@/store/modules/platform'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {},
  mutations: {},
  actions: {},
  modules: {
    region,
    user,
    common,
    share,
    pallet,
    home,
    points,
    platform
  }
})
