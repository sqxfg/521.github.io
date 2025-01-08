import request from '@/utils/request'



// 引用/批量引用
export function changeTeachingPlanStatus(id) {
  return request({
    url: '/popular/teachingPlan/yinyong/' + id,
    method: 'DELETE'
  })
}
// 查询教案管理列表
export function listTeachingPlan(query) {
  return request({
    url: '/popular/teachingPlan/list',
    method: 'get',
    params: query
  })
}

// 撤销
export function cancelTeachingPlan(id) {
  return request({
    url: '/popular/teachingPlan/removeYinyong/' + id,
    method: 'delete'
  })
}
// 查询教案管理详细
export function getTeachingPlan(id) {
  return request({
    url: '/popular/teachingPlan/' + id,
    method: 'get'
  })
}

// 新增教案管理
export function addTeachingPlan(data) {
  return request({
    url: '/popular/teachingPlan',
    method: 'post',
    data: data
  })
}

// 修改教案管理
export function updateTeachingPlan(data) {
  return request({
    url: '/popular/teachingPlan',
    method: 'put',
    data: data
  })
}

// 删除教案管理
export function delTeachingPlan(id) {
  return request({
    url: '/popular/teachingPlan/' + id,
    method: 'delete'
  })
}
