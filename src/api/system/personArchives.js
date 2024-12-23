import request from '@/utils/request'
// 附件上传
export function getFileList(data) {
	return request({
		url: '/system/file/list',
		method: 'get',
		params: data
	})
}
export function addFile(data) {
	return request({
		url: '/system/file',
		method: 'post',
		data: data
	})
}
export function delFile(data) {
	return request({
		url: '/system/file/'+data,
		method: 'delete',
	})
}
//人员档案折线图


export function getTrackingList(data) {
	return request({
		url: '/testtask/multipleWarn/taskTesterList',
		method: 'get',
		params: data
	})
}
export function getWorkList(data) {
	return request({
		url: '/testtask/multipleWarn/workList',
		method: 'get',
		params: data
	})
}export function getRecordList(data) {
	return request({
		url: '/testtask/multipleWarn/recordList',
		method: 'get',
		params: data
	})
}export function getConsultationList(data) {
	return request({
		url: '/testtask/multipleWarn/consultationList',
		method: 'get',
		params: data
	})
}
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