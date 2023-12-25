import request from '@/utils/request'

// 综合预警列表
export function getMultipleWarnList(data) {
	return request({
		url: '/testtask/multipleWarn/list',
		method: 'get',
		params:data
	})
}
//获取预警列表
export function getWarnList(data) {
	return request({
		url: '/testtask/taskWarning/warnList',
		method: 'get',
		params:data
	})
}
// 干预记录列表
export function getInterveneList(data) {
	return request({
		url: '/testtask/taskWarning/interveneList',
		method: 'get',
		params:data
	})
}

//添加干预记录
export function addRecord(data) {
	return request({
		url: '/testtask/taskWarning',
		method: 'POST',
		data: data
	})
}
//获取预警名单列表
export function getWarnVisitorList(data) {
	return request({
		url: '/testtask/taskWarning/warnVisitorList',
		method: 'get',
		params:data
	})
}