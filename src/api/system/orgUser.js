import request from '@/utils/request'
// 重置密码
export function resetPwd(data) {
	return request({
		url: '/system/orgUser/resetPwd',
		method: 'PUT',
		data: data
	})
}
// 查询单位列表
export function getOrganizational(data) {
	return request({
		url: '/system/organizational/list',
		method: 'get',
		params: data
	})
}
//禁用/启用用户
export function changeStatus(data) {
	return request({
		url: '/system/orgUser/changeStatus',
		method: 'put',
		data: data
	})
}
//删除用户
export function delectRoletUser(userIds) {
	return request({
		url: '/system/orgUser/'+userIds,
		method: 'delete',
	})
}
//编辑用户
export function editRoletUser(data) {
	return request({
		url: '/system/orgUser',
		method: 'PUT',
		data: data
	})
}
// 添加
export function RoletUser(data) {
	return request({
		url: '/system/orgUser',
		method: 'POST',
		data: data
	})
}
// 查询角色列表
export function getRoletUser(data) {
	return request({
		url: '/system/orgRole/optionselect',
		method: 'get',
		params: data
	})
}
// 查询用户列表
export function getListUser(data) {
	return request({
		url: '/system/orgUser/list',
		method: 'get',
		params: data
	})
}
