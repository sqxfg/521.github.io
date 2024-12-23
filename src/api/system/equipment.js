import request from '@/utils/request'
// 查询列表
export function equipmentList(query) {
  return request({
    url: '/system/orgEquipment/list',
    method: 'get',
    params: query
  })
}
//解除绑定
export function equipmentDel(ids) {
  return request({
    url: '/system/orgEquipment/'+ids,
    method: 'delete'
  })
}
//设置空调
export function editByOpenAirconditionFlag(data) {
  return request({
    url: '/system/orgEquipment/editByOpenAirconditionFlag',
    method: 'post',
  data
  })
}