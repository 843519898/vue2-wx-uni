import { gls } from '@/utils/storage'

export const isStrictRelease = require('../../get-version-env')() === 'release'
export const isRelease = isStrictRelease ? true : gls('IS_RELEASE')
export const DOUYIN = isRelease ? '抖音' : ''
// 禁用素材库
export const BAND_MATERIAL_DETAIL = true
