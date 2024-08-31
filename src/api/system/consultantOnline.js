import request from '@/utils/request'

// 查询在线心理咨询师列表
export function listConsultantOnline(query) {
  return request({
    url: '/system/consultantOnline/list',
    method: 'get',
    params: query
  })
}

// 查询在线心理咨询师详细
export function getConsultantOnline(id) {
  return request({
    url: '/system/consultantOnline/' + id,
    method: 'get'
  })
}

// 新增在线心理咨询师
export function addConsultantOnline(data) {
  return request({
    url: '/system/consultantOnline',
    method: 'post',
    data: data
  })
}

// 修改在线心理咨询师
export function updateConsultantOnline(data) {
  return request({
    url: '/system/consultantOnline',
    method: 'put',
    data: data
  })
}

// 删除在线心理咨询师
export function delConsultantOnline(id) {
  return request({
    url: '/system/consultantOnline/' + id,
    method: 'delete'
  })
}
//入驻流程记录信息
export function getConsultantOnlineFlow(id) {
  return request({
    url: '/system/consultantOnline/flow/' + id,
    method: 'get'
  })
}