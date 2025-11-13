import { gfs } from '@/utils/functional'
import { keys } from 'ramda'
import { gls, sls } from '@/utils/storage'

const UPDATE_POINTS = 'UPDATE_POINTS'
const OPEN_TOAST = 'OPEN_TOAST'
const CLOSE_TOAST = 'CLOSE_TOAST'
const SET_PROMISE = 'SET_PROMISE'
const RESOLVE_PROMISE = 'RESOLVE_PROMISE'
const state = {
  points: gls('points'),
  toast: false,
  toastInfo: {},
  pointsToastPromise: null,
  pointsResolve: null
}
export default {
  namespaced: true,
  state,
  mutations: {
    [UPDATE_POINTS](state, data) {
      state.points = data
      sls('points', data)
    },
    [OPEN_TOAST](state, data) {
      state.toast = true
      state.toastInfo = data
    },
    [CLOSE_TOAST](state, data) {
      state.toast = false
      state.toastInfo = {}
    },
    [SET_PROMISE](state, data) {
      state.pointsToastPromise = new Promise((resolve) => {
        state.pointsResolve = resolve
      })
    },
    [RESOLVE_PROMISE](state, data) {
      state.pointsResolve?.()
    }
  },
  actions: {
    updatePoints({ commit }, params) {
      commit(UPDATE_POINTS, params)
    },
    openToast({ commit }, params) {
      commit(OPEN_TOAST, params)
    },
    closeToast({ commit }, params) {
      commit(CLOSE_TOAST, params)
    },
    setPromise({ commit }, params) {
      commit(SET_PROMISE, params)
    },
    resolvePromise({ commit }, params) {
      commit(RESOLVE_PROMISE, params)
    }
  },
  getters: {
    ...gfs(keys(state))
  }
}
