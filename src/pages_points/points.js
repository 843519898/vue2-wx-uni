import store from '@/store'
import { getPointAndRank } from '@/services/module/points'

export async function updateScore() {
  try {
    const {
      data: { data, errCode }
    } = await getPointAndRank({ search_rank: '1' }, false)
    if (errCode != 0) {
      return
    }
    // const before = store.state.user.info.score
    // data.score = before + 2
    await store.dispatch('points/updatePoints', data)
  } catch (e) {
    console.log(e)
  }
}
export const shareObj = { title: '蝉选积分换好物，进入即可赚积分', imageUrl: require('@cdn?f184e737c52a') }
