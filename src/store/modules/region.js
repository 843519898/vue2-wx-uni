import { gfs } from '@/utils/functional'
import { equals, find, findIndex, keys, map } from 'ramda'
import { getRegion, getStreet } from '@/services/module/takeSample'

const CHANGE_REGION_LIST = 'change_region_list'
const CHANGE_PROVINCE_ID = 'change_province_id'
const CHANGE_CITY_ID = 'change_city_id'
const CHANGE_AREA_ID = 'change_area_id'
const CHANGE_STREET_LIST = 'change_street_list'
const CHANGE_STREET_ID = 'change_street_id'
const CLEAR_CACHE = 'clear_cache'
const state = {
  regionList: [],
  streetList: [],
  province_id: 11,
  province_index: 0,
  city_id: 110000,
  city_index: 0,
  area_id: 110114,
  area_index: 0,
  street_id: 110114001,
  street_index: 0
}
export default {
  namespaced: true,
  state,
  mutations: {
    [CHANGE_REGION_LIST](state, data) {
      state.regionList = data
    },
    [CHANGE_STREET_LIST](state, data) {
      state.streetList = data
    },
    [CHANGE_PROVINCE_ID](state, data) {
      state.province_id = data.province_id
      state.province_index = data.index
      state.city_id = state.regionList[data.index]?.children[0].id
    },
    [CHANGE_CITY_ID](state, data) {
      state.city_id = data.city_id
      state.city_index = data.index
    },
    [CHANGE_AREA_ID](state, data) {
      state.area_id = data.area_id
      state.area_index = data.index
    },
    [CHANGE_STREET_ID](state, data) {
      state.street_id = data.street_id
      state.street_index = data.index
    },
    [CLEAR_CACHE](state) {
      state.regionList = []
      state.streetList = []
      state.province_id = 11
      state.province_index = 0
      state.city_id = 110000
      state.city_index = 0
      state.area_id = 110114
      state.area_index = 0
      state.street_id = 110114001
      state.street_index = 0
    }
  },
  actions: {
    async getRegionList({ commit }) {
      const list = await getRegion()
      commit(CHANGE_REGION_LIST, list)
    },
    async getStreet({ state, commit }) {
      try {
        const res = await getStreet({ areaId: state.area_id })
        commit(CHANGE_STREET_LIST, res.data.data)
      } catch (e) {
        uni.showToast({
          title: '获取街道失败'
        })
      }
    },
    async changeProvinceId({ state, commit, dispatch }, index) {
      const province = state.regionList[index]
      const province_id = province.id
      commit(CHANGE_PROVINCE_ID, { province_id, index })
      dispatch('changeCityId', 0)
      dispatch('changeAreaId', 0)
    },
    async changeCityId({ state, commit, dispatch }, index) {
      const province = state.regionList |> find((item) => item.id |> equals(state.province_id))
      const city_id = province?.children[index].id
      commit(CHANGE_CITY_ID, { city_id, index })
      dispatch('changeAreaId', 0)
    },
    async changeAreaId({ state, commit, dispatch }, index) {
      const province = state.regionList |> find((item) => item.id |> equals(state.province_id))
      const city = province?.children |> find((item) => item.id |> equals(state.city_id))
      const area_id = city?.children[index].id
      commit(CHANGE_AREA_ID, { area_id, index })
      await dispatch('getStreet')
      dispatch('changeStreetId', 0)
    },
    async changeStreetId({ state, commit, dispatch }, index) {
      const street_id = state.streetList[index].id
      console.log('changeStreetId', street_id, index)
      commit(CHANGE_STREET_ID, { street_id, index })
    },
    async init({ state, dispatch, commit }, initParams) {
      initParams.map(async (item, index) => {
        switch (index) {
          case 0:
            {
              const province_index = state.regionList |> findIndex((itemy) => itemy.id |> equals(item))
              dispatch('changeProvinceId', province_index)
            }
            break
          case 1:
            {
              const province = state.regionList |> find((item) => item.id |> equals(state.province_id))
              const city_index = province?.children |> findIndex((itemy) => itemy.id |> equals(item))
              dispatch('changeCityId', city_index)
            }
            break
          case 2:
            const province = state.regionList |> find((item) => item.id |> equals(state.province_id))
            const city = province?.children |> find((item) => item.id |> equals(state.city_id))
            const area_index = city?.children |> findIndex((itemy) => itemy.id |> equals(item))
            dispatch('changeAreaId', area_index)
            break
        }
      })
      await dispatch('getStreet')
      console.log('initxx', initParams)
      if (initParams.length > 3) {
        const streetItem = initParams[3]
        const street_index = state.streetList |> findIndex((itemy) => itemy.id |> equals(streetItem))
        commit(CHANGE_STREET_ID, { street_id: streetItem, index: street_index })
      } else {
        commit(CHANGE_STREET_ID, { street_id: state.streetList[0].id, index: 0 })
      }
    },
    clearCache({ commit }) {
      commit(CLEAR_CACHE)
    }
  },
  getters: {
    ...gfs(keys(state)),
    province_list: (state) => state.regionList,
    city_list: (state) => {
      const province = state.regionList |> find((item) => item.id |> equals(state.province_id))
      return province?.children
    },
    area_list: (state) => {
      const province = state.regionList |> find((item) => item.id |> equals(state.province_id))
      const city = province?.children |> find((item) => item.id |> equals(state.city_id))
      return city?.children
    },
    filterRegion: (_, getters) => [
      getters.province_list |> map((item) => item.name),
      getters.city_list |> map((item) => item.name),
      getters.area_list |> map((item) => item.name)
    ],
    filterStreet: (state) => state.streetList |> map((item) => item.name),
    address_code: (state) => `${state.province_id}/${state.city_id}/${state.area_id}`,
    addressSelector: (state) => [state.province_index, state.city_index, state.area_index],
    address_str: (_, getters) => {
      const val = getters.addressSelector
      return (
        getters.filterRegion[0][val[0]] +
        '/' +
        getters.filterRegion[1][val[1]] +
        '/' +
        getters.filterRegion[2][val[2]]
      )
    },
    street_str: (state) => {
      return state.streetList[state.street_index]?.name ?? ''
    }
  }
}
