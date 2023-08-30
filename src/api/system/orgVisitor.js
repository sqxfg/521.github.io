import request from '@/utils/request'

// 查询人员列表
export function getOrgVisitor(data) {
	return request({
		url: '/system/orgVisitor/list',
		method: 'get',
		params: data
	})
}
// //禁用/启用用户
export function changeStatus(data) {
	return request({
		url: '/system/orgVisitor/changeStatus',
		method: 'put',
		data: data
	})
}

// 重置密码
export function resetPwd(data) {
	return request({
		url: '/system/orgVisitor/resetPwd',
		method: 'put',
		data: data
	})
}
//删除用户
export function delectorgVisitor(orgId) {
	return request({
		url: '/system/orgVisitor/' + orgId,
		method: 'delete',
	})
}
//编辑用户
export function editorgVisitor(data) {
	return request({
		url: '/system/orgVisitor',
		method: 'PUT',
		data: data
	})
}
// 添加
export function orgVisitor(data) {
	return request({
		url: '/system/orgVisitor',
		method: 'POST',
		data: data
	})
}
// 获取组织单位
export function getStructureTree(data) {
	return request({
		url: '/system/orgVisitor/structureTree',
		method: 'get',
		params: data
	})
}
