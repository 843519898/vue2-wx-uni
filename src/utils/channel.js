import { gls, sls } from '@/utils/storage'
import dayjs from 'dayjs'
import { reportWxEvent, trackEvent } from '@/common/event'
import { cid_jin_channel } from '@/utils/const/channel_id'
import { getSceneObj } from '@/utils/tools'

export const saveChannelId = () => {
  const enterOption = uni.getEnterOptionsSync()
  const referrerInfoAppId = enterOption.referrerInfo.appId
  console.log('referrerInfoAppId', enterOption.referrerInfo, appIdToChannelIdMap.get(referrerInfoAppId))
  if (enterOption) {
    saveYunyingChannel(enterOption)
  }
  const scene = decodeURIComponent(enterOption.query?.scene ?? '')
  console.log('onLaunch enterOption', enterOption, scene)
  if (scene) {
    const sceneObj = getSceneObj(scene)
    if (sceneObj.channel_id) {
      sls('channel_id', {
        value: sceneObj.channel_id,
        period: getTodayLastStamp()
      })
    }
    console.log('有scene里的渠道码', sceneObj)
  }
  if (enterOption.query.channel_id) {
    let channel_id = enterOption.query.channel_id
    let period = getTodayLastStamp()
    if (channel_id == cid_jin_channel) {
      period = dayjs().add(7, 'day').valueOf()
    }
    sls('channel_id', {
      value: channel_id,
      period: period
    })
    console.log('channelId有效期：', dayjs(period).format('YYYY-MM-DD HH:mm:ss'))
  } else if (appIdToChannelIdMap.get(referrerInfoAppId)) {
    const channel_id = appIdToChannelIdMap.get(referrerInfoAppId)
    sls('channel_id', {
      value: channel_id,
      period: getTodayLastStamp()
    })
  }
  console.log('储存的channel_id', gls('channel_id'))
}
const appIdToChannelIdMap = new Map([
  ['wxad655dcf180ba09b', '10048'], //蝉妈妈小程序
  ['wx30d8ca14ce6fd249', '10049'], //切片小程序
  ['wx4aab871ac22c1b87', '10050'], //素材小程序
  ['wx356ebceeaabf57ec', '10051'], //去水印小程序
  ['wxca3e78e4d63ef5f4', '10052'], //手卡精灵小程序
  ['wx0de94807fae25a30', '10053'], //带货文案上蝉选
  ['wxbf43b4637ccc5574', '10065'] //拿高佣上蝉选
])
export const getChannelId = () => {
  try {
    let data = gls('channel_id')
    if (data && data.period > Date.now()) {
      return data.value
    } else {
      return undefined
    }
  } catch (e) {
    console.log('Failed to get data from storage: ', e)
    return undefined
  }
}
const getTodayLastStamp = () => {
  let now = new Date()
  let endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
  return endOfDay.getTime()
}

function saveYunyingChannel(enterOption) {
  const source = enterOption?.query?.yunying_channel
  if (source) {
    trackEvent('wechat_click_pushcard', 'Wechat', 'Click', 'PushCard', source)
    reportWxEvent('yunying_channel', { source })
  }
}
