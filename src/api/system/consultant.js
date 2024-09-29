import request from '@/utils/request'

// 查询心理咨询师列表
export function listConsultant(query) {
  return request({
    url: '/system/consultant/list',
    method: 'get',
    params: query
  })
}

// 查询心理咨询师详细
export function getConsultant(id) {
  return request({
    url: '/system/consultant/' + id,
    method: 'get'
  })
}

// 新增心理咨询师
export function addConsultant(data) {
  return request({
    url: '/system/consultant',
    method: 'post',
    data: data
  })
}

// 修改心理咨询师
export function updateConsultant(data) {
  return request({
    url: '/system/consultant',
    method: 'put',
    data: data
  })
}

// 重置密码
export function resetPwdConsultant(data) {
  return request({
    url: '/system/consultant/resetPwd',
    method: 'PUT',
    data: data
  })
}

//禁用/启用用户
export function changeStatusConsultant(data) {
  return request({
    url: '/system/consultant/changeStatus',
    method: 'put',
    data: data
  })
}

// 删除心理咨询师
export function delConsultant(id) {
  return request({
    url: '/system/consultant/' + id,
    method: 'delete'
  })
}

// 创建测评
export function createConsultantTask(data) {
  return request({
    url: '/testtask/consultantTask',
    method: 'POST',
    data: data
  })
}

//获取测评列表
export function getConsultantTaskList(data) {
  return request({
    url: '/testtask/consultantTask/list',
    method: 'get',
    params: data
  })
}

//获取预警的转介人员
export function getWarnReferralList(data) {
  return request({
    url: '/testtask/consultantTask/warnReferralList',
    method: 'get',
    params: data
  })
}


// 查询转介人员列表
export function referralUserList(data) {
  return request({
    url: '/testtask/consultantTask/referralList',
    method: 'get',
    params: data
  })
}