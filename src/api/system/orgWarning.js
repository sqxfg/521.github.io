import request from '@/utils/request'
//查询再测次数
export function getAgainTestNum(data) {
	return request({
		url: '/testtask/testtask/list',
		method: 'get',
		params:data
	})
}

//获取再次测评详情
export function getAgainTestDetail(data) {
	return request({
		url: '/testtask/taskWarning',
		method: 'get',
		params:data
	})
}
//再次测评
export function againTest(data) {
	return request({
		url: '/testtask/testtask/repeat',
		method: 'post',
		data:data
	})
}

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

export function sourceAddBatch(data) {
	return request({
		url: '/system/crisisLibrary/sourceAddBatch',
		method: 'post',
		data
	})
}


//添加心理机构的预警干预记录
export function addIntervene(data) {
	return request({
		url: '/testtask/consultantIntervene',
		method: 'POST',
		data: data
	})
}

//查询心理机构的干预记录列表
export function getConsultantInterveneList(data) {
	return request({
		url: '/testtask/consultantIntervene/interveneList',
		method: 'get',
		params: data
	})
}

//解除、入库记录
export function getRecordList(data) {
	return request({
		url: '/testtask/taskWarning/selectByteskId',
		method: 'get',
		params: data
	})
}

//人员视角列表
export function getwarnVisitorAllList(data) {
	return request({
		url: '/testtask/taskWarning/warnVisitorAllList',
		method: 'get',
		params: data
	})
}