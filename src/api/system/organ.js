import request from '@/utils/request'
/* 获取平台字段库列表 */
export function fieldList(query){
	return request({
	  url: '/system/fields/list',
	  method: 'get',
	  params: query
	})
}
// 新增字段库数据
export function addFields(data) {
  return request({
    url: '/system/fields',
    method: 'post',
    data: data
  })
}
// 修改字段库数据
export function updateFields(data) {
  return request({
    url: '/system/fields',
    method: 'put',
    data: data
  })
}
// 删除字段库数据
export function delFields(id) {
  return request({
    url: '/system/fields/' + id,
    method: 'delete'
  })
}