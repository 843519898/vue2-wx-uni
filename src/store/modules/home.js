import { gfs } from '@/utils/functional'
import { keys } from 'ramda'

const state = {
  nextGoBackFlag: false,
  shareWithIns: false,
  fromIsNotMeFlag: false,
  loginFlag: false
}
export default {
  namespaced: true,
  state,
  mutations: {
    setNextGoBackFlag(state, f) {
      state.nextGoBackFlag = f
    },
    setShareWithIns(state, f) {
      state.shareWithIns = f
    },
    setFromIsNotMeFlag(state, f) {
      state.fromIsNotMeFlag = f
    },
    setLoginFlag(state, f) {
      state.loginFlag = f
    }
  },
  actions: {},
  getters: {
    ...gfs(keys(state))
  }
}
