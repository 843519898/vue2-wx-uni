import request from '@/utils/request'
import { gls, rls, sls } from '@/utils/storage'
import store from '@/store/index'
import { pick } from 'ramda'
import { config } from '@/config'
import { getChannelId } from '@/utils/channel'

const M5 = require('md5-node')

//微信小程序授权登录
export function wechatCodeLogin(data) {
  return request(
    'v1/user/wechatCodeLogin',
    {
      method: 'POST',
      data: {
        ...data,
        invite_user_id: gls('luodi_invite_user_id'),
        channel_id: getChannelId()
      }
    },
    {
      commonCheck: false
    }
  )
}
// 登录-微信小程序手机号一键登录
export function oneClickLoginMini(data) {
  return request(
    'v1/user/oneClickLoginMini',
    {
      method: 'POST',
      data: {
        ...data,
        invite_user_id: gls('luodi_invite_user_id'),
        channel_id: getChannelId()
      }
    },
    {
      commonCheck: false
    }
  )
}
export function getUnionidWithCode(data) {
  return request(
    'v1/user/getUnionidWithCode',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: false
    }
  )
}

//微信小程序绑定
export function wechatBind(data) {
  return request('v1/user/bind/wechat', {
    method: 'POST',
    data: {
      ...data,
      invite_user_id: gls('luodi_invite_user_id')
    }
  })
}
//检查微信是否绑定蝉选账号接口
export function wechatBindCheck(data) {
  return request('v1/user/bind/check', {
    method: 'POST',
    data
  })
}

/*
  用户登录获取用户登录信息
 */
export function userInfo(data, commonCheck = true, isInit = false) {
  return new Promise((resolve, reject) => {
    const res = request(
      'v1/user/info',
      {
        method: 'GET',
        params: {
          ...data
        }
      },
      {
        // serviceType: 1,
        commonCheck
      }
    ).then((res) => {
      resolve(res)
      if (res.data.errCode === 0) {
        /*
           用户是否开启专属链接转链
        */
        request(
          'v1/common/iceua',
          {
            method: 'GET',
            params: {
              user_id: res.data?.data?.id
            }
          },
          {
            serviceType: 0,
            commonCheck
          }
        ).then((response) => {
          const pages = getCurrentPages()
          const currentPage = pages[pages.length - 1]
          let pageUrl = `/${currentPage.route}`
          const { isInstool } = store.state.user
          if (response.data.errCode === 0) {
            sls('isFlag', true)
          } else {
            rls('isFlag')
          }
          if (!isInit) return
          if (isInstool && pageUrl === '/pages/index/index') {
            uni.reLaunch({
              url: '/pages_instool/instool/index'
            })
          }
        })
      }
    })
  })
  // return request('v1/user/info', {
  //   method: 'GET',
  //   params: {
  //     ...data
  //   }
  // }, {
  //   serviceType: 1,
  //   commonCheck
  // })
}
/*
  用户退出登录状态
 */
export function signout(data, commonCheck) {
  return request(
    'v1/user/logout',
    {
      method: 'POST',
      params: {
        ...data
      }
    },
    {
      commonCheck
    }
  )
}

export function sendCasCode(data) {
  return request(
    'v2/cas/sendcode',
    {
      method: 'POST',
      data: {
        ...pick(['appId'], config),
        ...data
      }
    },
    {
      serviceType: 3
    }
  )
}

//用户账号下授权达人信息
export function getUserAuthor() {
  return request('v1/user/author', {
    method: 'GET'
  })
}

//获取用户爆单设置(含默认设置)
export function getBlastConfig(data, commonCheck) {
  return request(
    'v1/balst/getBlastConfig',
    {
      method: 'GET'
    },
    { commonCheck }
  )
}

// 判断当前用户是否关注精选服务号
export function getHasSubscribe(data, commonCheck) {
  return request(
    'v1/balst/hasSubscribe',
    {
      method: 'GET'
    },
    { commonCheck }
  )
}

// 更新爆单设置
export function getCreateOne(data) {
  return request('v1/balst/createOne', {
    method: 'POST',
    data
  })
}

export function casAuthorize(data) {
  if (data?.password) {
    data.password = M5(data?.password)
  }
  return request(
    'v2/cas/authorize',
    {
      method: 'POST',
      data: {
        device: 'WechatApp',
        ...pick(['appId'], config),
        ...data
      }
    },
    {
      serviceType: 3
    }
  )
}

export function createCommonToken(data) {
  return request('v1/user/createCommonToken', {
    method: 'POST',
    data: {
      ...pick(['appId'], config),
      ...data,
      invite_user_id: gls('luodi_invite_user_id'),
      channel_id: getChannelId()
    }
  })
}

// 微信绑定接口
export function bindWechat(data) {
  return request('v1/user/bindWechatAndLogin', {
    method: 'POST',
    data: {
      ...data,
      invite_user_id: gls('luodi_invite_user_id'),
      channel_id: getChannelId()
    }
  })
}

// 根据手机获取账号注册和微信绑定状态
export function checkPhoneStatus(data) {
  return request('v1/user/checkPhoneStatus', {
    method: 'POST',
    data
  })
}

// 更新单项系统配置
export function uSwitchSetConfig(data) {
  return request('v1/uswitch/set-config', {
    method: 'POST',
    data
  })
}

// 文本提取商品信息
export function getVideoTxtDetect(data) {
  return request('v1/video/tool/txtDetect', {
    method: 'POST',
    data
  })
}

// 获取用户的系统开关配置
export function getUswitchConfig() {
  return request('v1/uswitch/get-config', {
    method: 'GET'
  })
}

export function getPrivacyVerify() {
  return request('v1/user/privacy/verify', {
    method: 'GET'
  })
}

// 获取用户认证信息
export function getUserFaceVerify() {
  return request('v1/douke/cloudauth/userFaceVerify', {
    method: 'GET'
  })
}

// 用户支付账号信息
export function getUserPayAccount() {
  return request('v1/douke/personal/payAccount', {
    method: 'GET'
  })
}

// 搜索封禁解封二维码
export function getSearchForbidden(data) {
  return request('v1/searchForbidden/qrcode', {
    method: 'POST',
    data
  })
}

// 搜索封禁解封状态轮询接口
export function getSearchForbiddenCheck(data) {
  return request('v1/searchForbidden/check', {
    method: 'POST',
    data
  })
}

// 搜索封禁-微信Code解封
export function getVerifyByWxCode(data) {
  return request('v1/searchForbidden/verifyByWxCode', {
    method: 'POST',
    data
  })
}

// 获取当前用户明细过期的抖音号个数
export function getExpiredAuthorCount(data) {
  return request('v1/user/countExpiredAuthor', {
    method: 'POST',
    data
  })
}

// 查看是否展示
export function uSwitchPopupCheck(data) {
  return request('v1/uswitch/popup-check', {
    method: 'POST',
    data
  })
}
