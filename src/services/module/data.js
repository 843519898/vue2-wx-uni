import request from '@/utils/request'

// 达人日志-媒介维度统计信息
export function logMediaCount(params) {
  return request(
    'v1/author/log/media_count_v2',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 货盘推荐记录
export function palletRecommendRecords(params) {
  return request(
    'v1/pallet/recommend_records',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 达人推品记录
export function authorRecommendRecords(params) {
  return request(
    'v1/author/recommend_records',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 邀请达人列表
export function invitationRecord(params) {
  return request(
    'v1/jx/author/invitationRecord/list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 达人日志-记录行为
export function logRecordVisited(data) {
  return request(
    'v1/jx/author_log/record_visited',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 达人日志-达人操作日志
export function logProductRecordList(params) {
  return request(
    'v1/author/log/product_op_record_list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 达人日志-查看达人列表
export function logVistedRecordList(params) {
  return request(
    'v1/author/log/visited_record_list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 达人日志-商品记录
export function visitedProductRecords(params) {
  return request(
    'v1/author/log/visited_product_records',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 记录媒介推品
export function recordProductRecommend(data) {
  return request(
    'v1/author/record_product_recommend',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 货盘推荐达人列表
export function palletRecommendAuthors(params) {
  return request(
    'v1/pallet/recommend_authors',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 货盘推荐商品列表（简易）
export function palletRecommendProducts(params) {
  return request(
    'v1/pallet/recommend_products',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}
