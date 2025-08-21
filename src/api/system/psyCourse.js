import request from '@/utils/request'



// 引用/批量引用
export function changeCourseStatus(id) {
  return request({
    url: '/popular/course/yinyong/' + id,
    method: 'DELETE'
  })
}
// 查询教案管理列表
export function listCourse(query) {
  return request({
    url: '/popular/course/list',
    method: 'get',
    params: query
  })
}

// 撤销
export function cancelCourse(id) {
  return request({
    url: '/popular/course/removeYinyong/' + id,
    method: 'delete'
  })
}
// 查询教案管理详细
export function getCourse(id) {
  return request({
    url: '/popular/course/' + id,
    method: 'get'
  })
}

// 新增教案管理
export function addCourse(data) {
  return request({
    url: '/popular/course',
    method: 'post',
    data: data
  })
}

// 修改教案管理
export function updateCourse(data) {
  return request({
    url: '/popular/course',
    method: 'put',
    data: data
  })
}

// 删除教案管理
export function delCourse(id) {
  return request({
    url: '/popular/course/' + id,
    method: 'delete'
  })
}

// 同步
export function courseSynchronize(data) {
  return request({
    url: '/popular/course/synchronizeData',
    method: 'post',
    data: data
  })
}
//心理训练同步
export function trainingSynchronize(data) {
  return request({
    url: '/system/training/synchronizeData',
    method: 'post',
    data: data
  })
}
//教案同步
export function teachingPlanSynchronize(data) {
  return request({
    url: '/popular/teachingPlan/synchronizeData',
    method: 'post',
    data: data
  })
}
//科普批量精选
export function batchAddHandpick(data) {
  return request({
    url: '/popular/content/batchAddHandpick',
    method: 'post',
    data: data
  })
}

