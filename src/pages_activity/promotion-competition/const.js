import { convertCdnImageUrl } from '@/utils/tools'

export const regionList = [
  {
    id: 1,
    name: '新人成长赛',
    desc: 'L0~L2',
    code: convertCdnImageUrl('@cdn?f49b7d133a84')
  },
  {
    id: 2,
    name: '达人冲刺赛',
    desc: 'L3~L4',
    code: convertCdnImageUrl('@cdn?26924ea1a823')
  },
  {
    id: 3,
    name: '大神擂台赛',
    desc: 'L5及以上',
    code: convertCdnImageUrl('@cdn?f0b32b467569')
  }
  // {
  //   id: 4,
  //   name: '团队赛',
  //   desc: '机构邀请赛',
  //   code: convertCdnImageUrl('@cdn?f9da9a3ce41d')
  // }
]
export const plusRewardMap = new Map([
  [300, require('@cdn?e9217012ac4b')],
  [500, require('@cdn?478939419003')],
  [1000, require('@cdn?a37c3a41588d')]
])
export function truncateString(str) {
  const englishCharLimit = 8 // 英文字符限制
  const chineseCharLimit = 4 // 中文字符限制
  const ellipsis = '...' // 省略号

  let truncatedStr = str

  if (str.length > englishCharLimit * 2) {
    // 英文字符长度超过限制的情况
    truncatedStr = str.slice(0, englishCharLimit) + ellipsis
  } else if (str.length > chineseCharLimit * 2) {
    // 中文字符长度超过限制的情况
    const chineseCharCount = Array.from(str).reduce(
      (count, char) => count + (escape(char).indexOf('%u') === 0 ? 2 : 1),
      0
    )
    const truncatedCharCount = Math.floor(chineseCharCount / 2) * 2 // 取前半部分的字符数
    const truncatedLength = Array.from(str)
      .slice(0, truncatedCharCount)
      .reduce((length, char) => length + (escape(char).indexOf('%u') === 0 ? 2 : 1), 0)
    truncatedStr = str.slice(0, truncatedLength) + ellipsis
  }

  return truncatedStr
}
