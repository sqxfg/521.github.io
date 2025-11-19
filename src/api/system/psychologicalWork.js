import request from '@/utils/request'



// 危机事件
export function getCrisisevents(data) {
	return request({
		url: '/testtask/crisisevents/list',
		method: 'get',
		params: data
	})
}
// 危机事件
export function addCrisisevents(data) {
	return request({
		url: '/testtask/crisisevents',
		method: 'POST',
		data: data
	})
}
//获取谈话详情
export function getCommunicateDetail(data) {
	return request({
		url: '/testtask/communicate/'+data,
		method: 'get',
	})
}
// 上报
export function editCommunicate(data) {
	return request({
		url: '/testtask/communicate',
		method: 'PUT',
		data: data
	})
}
// 添加谈话
export function addCommunicate(data) {
	return request({
		url: '/testtask/communicate',
		method: 'POST',
		data: data
	})
}

//谈话列表
export function getCommunicateList(data) {
	return request({
		url: '/testtask/communicate/list',
		method: 'get',
		params: data
	})
}
// 编辑周/月报
export function editSummaryReport(data) {
	return request({
		url: '/testtask/summaryReport',
		method: 'PUT',
		data: data
	})
}
// 添加周/月报
export function addSummaryReport(data) {
	return request({
		url: '/testtask/summaryReport',
		method: 'POST',
		data: data
	})
}
// 获取周报/月报列表
export function getSummaryReportList(data) {
	return request({
		url: '/testtask/summaryReport/list',
		method: 'get',
		params: data
	})
}
// 获取个人咨询记录列表
export function getRecordDetailsList(data) {
	return request({
		url: '/testtask/consultRecord/detailsList',
		method: 'get',
		params: data
	})
}
// 获取个人评价记录列表
export function getDetailsList(data) {
	return request({
		url: '/testtask/comments/detailsList',
		method: 'get',
		params: data
	})
}

// 获取评价记录列表
export function getCommentsList(data) {
	return request({
		url: '/testtask/comments/list',
		method: 'get',
		params: data
	})
}
//评价记录详情
export function getCommentsRecordDetail(data) {
  return request({
	url: `/testtask/comments/${data.id}`,
	method: 'get',
  })
} 
//评价审核
export function checkComments(data) {
	return request({
		url: '/testtask/comments',
		method: 'put',
		data:data
	})
}
//删除
export function deleteComments(id) {
	return request({
		url: '/testtask/comments/'+id,
		method: 'delete',
	})
}
// 添加评价 
export function addComments(data) {
	return request({
		url: '/testtask/comments',
		method: 'POST',
		data: data
	})
}
// 获取咨询记录列表
export function getConsultRecordList(data) {
	return request({
		url: '/testtask/consultRecord/list',
		method: 'get',
		params: data
	})
}
// 添加
export function addConsultRecord(data) {
	return request({
		url: '/testtask/consultRecord',
		method: 'POST',
		data: data
	})
}

// 编辑
export function editConsultRecord(data) {
	return request({
		url: '/testtask/consultRecord',
		method: 'put',
		data: data
	})
}
