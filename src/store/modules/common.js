import { gfs } from '@/utils/functional'
import { clone, keys } from 'ramda'
import { config } from '@/config'
import { urlAddParameter } from '@/utils/tools'
import store from '@/store'
import { getCXQiepianAddress } from '@/common/login'
import { gls } from '@/utils/storage'

const BACK_APP = 'BACK_APP'
const INIT_APP = 'INIT_APP'
const SET_URL = 'SET_URL'
const RECORD_QIEPIAN_URL = 'RECORD_QIEPIAN_URL'
const defQiepianUrl =
  gls('defQiepianUrl') ?? `${getCXQiepianAddress()}/h5/video-clip/home?insideAppId=${config.insideAppId}&checkIn=1`
// const defQiepianUrl = `http://192.168.11.143:8080/h5/video-clip/home?insideAppId=${config.insideAppId}` // 钰登本地H5联调地址
// const defQiepianUrl = `http://192.168.15.109:8082/h5/video-clip/home?insideAppId=${config.insideAppId}` // 银泉本地H5联调地址
const state = {
  backApp: false,
  qiepianUrl: clone(defQiepianUrl),
  recordQiepianUrl: ''
}
export default {
  namespaced: false,
  state,
  mutations: {
    [BACK_APP](state, data) {
      state.backApp = true
    },
    [INIT_APP](state, data) {
      state.backApp = false
    },
    [SET_URL](state, data) {
      state.qiepianUrl = data
    },
    [RECORD_QIEPIAN_URL](state, data) {
      state.recordQiepianUrl = data
    }
  },
  actions: {
    upDateBackApp({ commit }) {
      commit(BACK_APP)
    },
    initDateApp({ commit }) {
      commit(INIT_APP)
    },
    setQiepianUrl({ commit }, fromUrl) {
      if (fromUrl) {
        let endUrl = fromUrl
        if (!endUrl.includes('insideAppId=')) {
          endUrl = urlAddParameter(endUrl, 'insideAppId', config.insideAppId)
        }
        commit(SET_URL, clone(endUrl))
        commit(RECORD_QIEPIAN_URL, '')
        return
      }
      let redUrl = clone(state.recordQiepianUrl) ?? clone(defQiepianUrl)
      let src = urlAddParameter(redUrl, 'cx-token', store.state.user.token)
      if (!src.includes('insideAppId=')) {
        src = urlAddParameter(src, 'insideAppId', config.insideAppId)
      }
      commit(SET_URL, src)
      commit(RECORD_QIEPIAN_URL, '')
    },
    initQiepianUrl({ commit }) {
      commit(SET_URL, clone(defQiepianUrl))
      commit(RECORD_QIEPIAN_URL, '')
    },
    setRecordQiepianUrl({ commit }, params) {
      console.log({ params })
      commit(RECORD_QIEPIAN_URL, params)
    }
  },
  getters: {
    ...gfs(keys(state))
  }
}
