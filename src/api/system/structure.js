import request from '@/utils/request'

// 查询架构列表
export function getStructure(data) {
	return request({
		url: '/system/structure/list',
		method: 'get',
		params: data
	})
}


//删除用户
export function delectStructure(strId) {
	return request({
		url: '/system/structure/'+strId,
		method: 'delete',
	})
}
//编辑用户
export function editStructure(data) {
	return request({
		url: '/system/structure',
		method: 'PUT',
		data: data
	})
} 
// 添加
export function addStructure(data) {
	return request({
		url: '/system/structure',
		method: 'POST',
		data: data
	})
}

