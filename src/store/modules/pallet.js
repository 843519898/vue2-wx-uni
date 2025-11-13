import { gfs } from '@/utils/functional'
import { keys } from 'ramda'

const ADD_PALLET_COUNT = 'ADD_PALLET_COUNT'
const RESET_PALLET_COUNT = 'RESET_PALLET_COUNT'

const SET_PUSH_CONFIG_ITEM = 'SET_PUSH_CONFIG_ITEM'

const CHANGE_ADD_PALLET_ID = 'CHANGE_ADD_PALLET_ID'
const state = {
  palletCount: 0,
  pushConfigItem: {
    id: '-1'
  },
  addPalletId: 0
}
export default {
  namespaced: true,
  state,
  mutations: {
    [ADD_PALLET_COUNT](state, data = 1) {
      state.palletCount = state.palletCount + data
    },
    [RESET_PALLET_COUNT](state, data = 0) {
      state.palletCount = data
    },
    [SET_PUSH_CONFIG_ITEM](state, push_config_item) {
      console.log('SET_PUSH_CONFIG_ITEM', push_config_item)
      state.pushConfigItem = push_config_item
    },
    [CHANGE_ADD_PALLET_ID](state, add_pallet_id) {
      state.addPalletId = add_pallet_id
    }
  },
  actions: {},
  getters: {
    ...gfs(keys(state))
  }
}
