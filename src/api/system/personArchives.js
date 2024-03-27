import request from '@/utils/request'
// 获取测评任务列表
export function getTaskTesterList(data) {
	return request({
		url: '/testtask/testtask/taskTesterList',
		method: 'get',
		params: data
	})
}