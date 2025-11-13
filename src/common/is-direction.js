import { getPreferenceOfficer } from '../services/module/person'
import store from '@/store'
import { gls, sls, rls } from '@/utils/storage'

export async function isDirectionFunc(params) {
  return true
  // if (getNeedReturnBackPage()) return true
  // if (gls('isLottery')) {
  //   rls('isLottery')
  //   return true
  // }
  // 注释新用户跳转逻辑
  // const boot_status = store.state.user?.info?.boot_status ?? null
  // if (boot_status === 1) return true
  // const KEY = 'isFirstBootStatus' + store.state.user?.info?.id
  // sls(KEY, 0)
  // let l = true
  // try {
  //   const {
  //     data: { errCode, data, errMsg }
  //   } = await getPreferenceOfficer()
  //   l = data?.existPreferenceCategory
  //   if (!l) {
  //     uni.reLaunch({
  //       url: `/pagesC/talent/index`
  //     })
  //   }
  // } catch (e) {
  //   console.log(e)
  // }
  // return l
}
const getNeedReturnBackPage = () => {
  const list = ['pages_activity/pull-new/index']
  const pages = getCurrentPages()
  for (let index = 0; index < pages.length; index++) {
    const routedd = pages[index].route
    if (list.includes(routedd)) return true
  }
  return false
}
