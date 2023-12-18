import request from '@/utils/request'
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
