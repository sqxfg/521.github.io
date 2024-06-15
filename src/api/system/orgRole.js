import request from '@/utils/request'
//获取菜单树
export function getTrees(data) {
	return request({
		url: '/system/menu/treeselect',
		method: 'get',
		params: data
	})
}
// 查询角色列表
export function getOrgRole(data) {
	return request({
		url: '/system/orgRole/list',
		method: 'get',
		params: data
	})
}
//添加角色
export function addRole(data) {
	return request({
		url: '/system/orgRole',
		method: 'POST',
		data: data
	})
}
//编辑角色
export function editRoletUser(data) {
	return request({
		url: '/system/orgRole',
		method: 'PUT',
		data: data
	})
}

//删除角色
export function delectRolet(roleIds) {
	return request({
		url: '/system/orgRole/'+roleIds,
		method: 'delete',
	})
}