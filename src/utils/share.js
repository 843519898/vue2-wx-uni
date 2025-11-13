import { generatePoster } from '@/services/module/instool/invite'
import { formatPenny, getNumberShow } from '@/utils/tools'

export async function getShareImg(dataInfo) {
  try {
    const isJxGood = (dataInfo?.jx_status ?? 2) === 2
    const { activity_price, day30_volume, activity_cos_ratio, cos_ratio, cover, price } = dataInfo
    console.log('getShareImg', dataInfo)
    const ratio = isJxGood ? activity_cos_ratio : cos_ratio
    const pri = isJxGood ? activity_price : price
    const isJxGoodText = isJxGood ? '蝉选高佣' : '公开佣金'
    const {
      data: { data, errCode }
    } = await generatePoster({
      url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/goodShareCard?price=${formatPenny(
        pri
      )}&sale=${getNumberShow(day30_volume)}&ratio=${ratio}&imageUrl=${cover}&isJxGoodText=${isJxGoodText}`,
      viewport: {
        width: 750,
        height: 600,
        deviceScaleFactor: 2
      }
    })
    if (errCode === 0) {
      return data.fullPath
    } else {
      return null
    }
  } catch (e) {
    console.log(e)
    return null
  }
}
