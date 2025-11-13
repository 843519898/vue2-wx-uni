import { getCommonParams } from '@/common/cmm-trace'
import { trackEvent } from '@/common/event'
import { generatePagesMeta } from '@/utils/tools'
import { takeLast } from 'ramda'

export const ResourceLocationAction = (Resource) => {
  const commonParams = getCommonParams(false)
  const pages = getCurrentPages()
  const last2Pages = pages |> takeLast(2)
  const currentPage = last2Pages?.pop()
  trackEvent(
    'ResourceLocation',
    'Click',
    JSON.stringify({
      Resource,
      ResourceUrl: currentPage.route ?? undefined,
      ResourceUrlName: generatePagesMeta(currentPage.route) ?? undefined,
      ResourceReferUrl: commonParams.r ?? undefined,
      ResourceReferUrlName: generatePagesMeta(commonParams.r)?.pageName ?? undefined
    })
  )
}

export const SourcePositionAction = (category, position) => {
  const commonParams = getCommonParams(false)
  trackEvent(
    category,
    'Click',
    JSON.stringify({
      position,
      Url: commonParams.u ?? undefined,
      UrlName: generatePagesMeta(commonParams.u)?.pageName ?? undefined,
      ReferUrl: commonParams.r ?? undefined,
      ReferUrlName: generatePagesMeta(commonParams.r)?.pageName ?? undefined
    })
  )
}
