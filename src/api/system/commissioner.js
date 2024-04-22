import request from '@/utils/request'

// 查询心理委员列表
export function listCommissioner(query) {
  return request({
    url: '/testtask/commissioner/list',
    method: 'get',
    params: query
  })
}

// 查询心理委员详细
export function getCommissioner(id) {
  return request({
    url: '/testtask/commissioner/' + id,
    method: 'get'
  })
}

// 新增心理委员
export function addCommissioner(data) {
  return request({
    url: '/testtask/commissioner',
    method: 'post',
    data: data
  })
}

// 修改心理委员
export function updateCommissioner(data) {
  return request({
    url: '/testtask/commissioner',
    method: 'put',
    data: data
  })
}

// 删除心理委员
export function delCommissioner(id) {
  return request({
    url: '/testtask/commissioner/' + id,
    method: 'delete'
  })
}
