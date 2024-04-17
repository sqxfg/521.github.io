import request from '@/utils/request'
// 设置模板列表
export function getTemplateList(data) {
	return request({
		url: '/testtask/template/list',
		method: 'get',
		params: data
	})
}
//获取模板详情
export function getTemDetail(query) {
	return request({
		url: '/testtask/detail/list',
		method: 'get',
		params: query
	})
}
// 发送模板给学生
export function  sendTem(data) {
	return request({
		url: '/testtask/info',
		method: 'POST',
		data: data
	})
}
// 获取测评任务列表
export function getTaskTesterList(data) {
	return request({
		url: '/testtask/testtask/taskTesterList',
		method: 'get',
		params: data
	})
}