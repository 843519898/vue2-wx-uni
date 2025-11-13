import { logRecordVisited } from '@/services/module/data'

export async function recordVisited(params) {
  try {
    await logRecordVisited({
      ...params
    })
  } catch (e) {
    console.log(e)
  }
}
