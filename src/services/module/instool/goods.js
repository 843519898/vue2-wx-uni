import request from '@/utils/request'

/*
  小程序商品列表
 */
export function getInstoolProductList(params) {
  return request(
    'v1/product/product_list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

/*
  类目
 */
export function getInstoolType(params) {
  return request(
    'v1/product/category',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

/*
  达人跟进记录
 */
export function followupRecord(data) {
  return request(
    'v1/author/followup_record',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

/*
  获取短链
 */
export function getProductLink(params) {
  return request(
    'v1/product/link',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  获取短链v2
 */
export function getProductLinkV2(params) {
  return request(
    'v2/product/link',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
/*
  专属链接
 */
export function getProductChain(data) {
  return request(
    'v1/product/chain_transfer',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}
/*
  专属链接
 */
export function media_mp_info(cur_user_id) {
  return request(
    'v1/jx/staff/media_mp_info',
    {
      method: 'GET',
      params: {
        cur_user_id
      }
    },
    {
      serviceType: 2
    }
  )
}
/*
  专属链接
 */
export function getPalletList(data) {
  return request(
    'v1/pallet/get-pallet-products',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 达人日志-记录查看行为

export function record_visited(data) {
  return request(
    'v1/jx/author_log/record_visited',
    {
      method: 'POST',
      params: {
        ...data
      }
    },
    {
      serviceType: 2
    }
  )
}

// 直播切片商品热门视频
export function getHotVideo(data) {
  return request(
    'v2/product/detail/awemes',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0
    }
  )
}

//  直播切片商品信息
export function getProductDetail(data) {
  return request(
    'v1/cooperationProduct/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0
    }
  )
}
//  直播切片讲解时间
export function explanationTime(data) {
  return request(
    'v1/cooperationProduct/explanationTime',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0
    }
  )
}
