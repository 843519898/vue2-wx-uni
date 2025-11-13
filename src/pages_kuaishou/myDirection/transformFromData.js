import { shop_score_list, stock_num_list } from './selectList'

export function code2Api(formData) {
  // 价格
  let activity_price = ''
  if (formData.price_min || formData.price_max) {
    activity_price = `${formData.price_min}-${formData.price_max}`
  }
  //佣金率
  let cos_ratio = ''
  if (formData.cos_ratio_min || formData.cos_ratio_max) {
    cos_ratio = `${formData.cos_ratio_min}-${formData.cos_ratio_max}`
  }
  //7日销量
  let volume = ''
  if (formData.volume_min || formData.volume_max) {
    volume = `${formData.volume_min}-${formData.volume_max}`
  }
  //关联达人
  let author_count = ''
  if (formData.author_count_min || formData.author_count_max) {
    author_count = `${formData.author_count_min}-${formData.author_count_max}`
  }
  //出单率
  let day_order_rate = ''
  if (formData.day_order_rate_min || formData.day_order_rate_max) {
    day_order_rate = `${formData.day_order_rate_min}-${formData.day_order_rate_max}`
  }
  //7日浏览量
  let pv_count = ''
  if (formData.pv_count_min || formData.pv_count_max) {
    pv_count = `${formData.pv_count_min}-${formData.pv_count_max}`
  }
  return {
    id: formData.id ?? undefined,
    pallet_id: formData.pallet_id ?? undefined,
    category_name: formData.category_name || '',
    category_id: formData.category_id || '',
    activity_price,
    cos_ratio,
    volume,
    author_count,
    search_str: formData.search_str ?? '',
    shop_score: shop_score_list.find((it) => it.key === formData.shop_score)?.value ?? '',
    day_order_rate,
    pv_count,
    banner_id: formData.custom_tag_id ? 0 : formData.banner_id,
    custom_tag_id: formData.custom_tag_id ?? 0
  }
}

export function api2Code(apiData) {
  // 价格
  const priceArr = apiData.activity_price?.split('-') ?? ''
  const price_min = priceArr?.[0] ?? ''
  const price_max = priceArr?.[1] ?? ''
  // 佣金率
  const cosRatioArr = apiData.cos_ratio?.split('-') ?? ''
  const cos_ratio_min = cosRatioArr?.[0] ?? ''
  const cos_ratio_max = cosRatioArr?.[1] ?? ''
  // 7日销量
  const volumeArr = apiData.volume?.split('-') ?? ''
  const volume_min = volumeArr?.[0] ?? ''
  const volume_max = volumeArr?.[1] ?? ''
  // 关联达人
  const author_countArr = apiData.author_count?.split('-') ?? ''
  const author_count_min = author_countArr?.[0] ?? ''
  const author_count_max = author_countArr?.[1] ?? ''
  // 出单率
  const day_order_rateArr = apiData.day_order_rate?.split('-') ?? ''
  const day_order_rate_min = day_order_rateArr?.[0] ?? ''
  const day_order_rate_max = day_order_rateArr?.[1] ?? ''
  // 7日浏览量
  const pv_countArr = apiData.pv_count?.split('-') ?? ''
  const pv_count_min = pv_countArr?.[0] ?? ''
  const pv_count_max = pv_countArr?.[1] ?? ''

  // is_commission
  let is_commission = []
  if (apiData.is_highest_commission === 1) {
    is_commission.push(1)
  }
  // if (apiData.is_commission_stable === 1) {
  //   is_commission.push(2)
  // }
  if (apiData.is_high_ratio_group === 1) {
    is_commission.push(2)
  }
  if (apiData.cx_high_commission === 1) {
    is_commission.push(3)
  }

  return {
    id: apiData.id ?? undefined,
    pallet_id: apiData.pallet_id ?? apiData.id ?? undefined,
    category_name: apiData.category_name || '',
    category_id: apiData.category_id || '',
    search_str: apiData.search_str || '',
    price_min,
    price_max,
    cos_ratio_min,
    cos_ratio_max,
    volume_min,
    volume_max,
    author_count_min,
    author_count_max,
    shop_score: shop_score_list.find((it) => it.value === apiData.shop_score)?.key ?? 0,
    day_order_rate_min,
    day_order_rate_max,
    pv_count_min,
    pv_count_max,
    banner_id: apiData?.custom_tag_id || apiData.banner_id || 0,
    custom_tag_id: apiData?.custom_tag_id || 0
  }
}
