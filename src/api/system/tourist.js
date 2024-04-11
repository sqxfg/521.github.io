import request from '@/utils/request'

// 查询游客列表
export function listTourist(query) {
  return request({
    url: '/system/tourist/list',
    method: 'get',
    params: query
  })
}

// 查询游客详细
export function getTourist(id) {
  return request({
    url: '/system/tourist/' + id,
    method: 'get'
  })
}

// 新增游客
export function addTourist(data) {
  return request({
    url: '/system/tourist',
    method: 'post',
    data: data
  })
}

// 修改游客
export function updateTourist(data) {
  return request({
    url: '/system/tourist',
    method: 'put',
    data: data
  })
}

// 删除游客
export function delTourist(id) {
  return request({
    url: '/system/tourist/' + id,
    method: 'delete'
  })
}
