import { gfs } from '@/utils/functional'
import { keys, path } from 'ramda'
import { gls, rls, sls } from '@/utils/storage'
import { teamInfo } from '@/services/module/team-view'
const DONE_AJAX_INIT = 'DONE_AJAX_INIT'
const SET_SESSION_KEY = 'SET_SESSION_KEY'
const UPDATE_TOKEN = 'UPDATE_TOKEN'
const UPDATE_USER_INFO = 'UPDATE_USER_INFO'
const CLEAR_TOKEN = 'CLEAR_TOKEN'
const CLEAR_USER_INFO = 'CLEAR_USER_INFO'
const CLEAR_SESSION_KEY = 'CLEAR_SESSION_KEY'
const UP_DATA_REQUIRE_MIN_GROUP = 'UP_DATA_REQUIRE_MIN_GROUP'
const IS_INSTOOL = 'IS_INSTOOL'
const UPDATE_TEAM_INFO = 'UPDATE_TEAM_INFO'
const state = {
  token: gls('token'),
  info: gls('info'),
  ajaxInit: false,
  qrcode: null,
  sessionKey: gls('sessionKey'),
  require_min_group: null,
  isInstool: gls('isInstool'),
  userTeamInfo: {}
}
export default {
  namespaced: true,
  state,
  mutations: {
    [DONE_AJAX_INIT](state) {
      state.ajaxInit = true
    },
    [SET_SESSION_KEY](state, data) {
      state.sessionKey = data
      sls('sessionKey', data)
    },
    [UPDATE_TOKEN](state, data) {
      state.token = data
      sls('token', data)
    },
    [CLEAR_TOKEN]() {
      state.token = null
      rls('token')
    },
    [UPDATE_USER_INFO](state, data) {
      state.info = data
      if (data?.token) {
        state.token = data?.token
        sls('token', data?.token)
        sls('info', data)
      }
    },
    [UPDATE_TEAM_INFO](state, data) {
      state.userTeamInfo = data
    },
    [CLEAR_USER_INFO](state, data) {
      state.info = null
      rls('info')
    },
    [CLEAR_SESSION_KEY](state, data) {
      state.sessionKey = null
      rls('sessionKey')
    },
    [UP_DATA_REQUIRE_MIN_GROUP](state, data) {
      state.require_min_group = data
    },
    [IS_INSTOOL](state, data) {
      state.isInstool = data
      sls('isInstool', data)
    }
  },
  actions: {
    async doenAjaxInit({ commit }, params) {
      commit(DONE_AJAX_INIT, params)
    },
    async setSessionKey({ commit }, params) {
      commit(SET_SESSION_KEY, params)
    },
    async updateToken({ commit }, params) {
      commit(UPDATE_TOKEN, params)
    },
    async updateUserInfo({ commit }, params) {
      commit(UPDATE_USER_INFO, params)
    },
    async clearToken({ commit }, params) {
      console.log('clearToken')
      commit(CLEAR_TOKEN, params)
    },
    async clearUserInfo({ commit }, params) {
      commit(CLEAR_USER_INFO, params)
    },
    async clearSessionKey({ commit }, params) {
      commit(CLEAR_SESSION_KEY, params)
    },
    updateRequireMinGroup({ commit }, params) {
      commit(UP_DATA_REQUIRE_MIN_GROUP, params)
    },
    changeInstool({ commit }, params) {
      commit(IS_INSTOOL, params)
    },
    async getTeamInfo({ commit }) {
      try {
        const {
          data: { data, errCode }
        } = await teamInfo()
        if (!errCode) {
          commit(UPDATE_TEAM_INFO, data)
        }
      } catch (error) {
        console.log(error)
      }
    },
    updateTeamInfo({ commit }, params) {
      commit(UPDATE_TEAM_INFO, params)
    }
  },
  getters: {
    ...gfs(keys(state)),
    auths: path(['info', 'group_rdbc']),
    userType: path(['info', 'group_id']),
    isWhiteUser: (state) => {
      return state.token && state.info?.is_sensitive_whitelist
    },
    isShowSensitivePrice: (state) => {
      return state.token && !state.info?.is_sensitive_price
    }
  }
}
