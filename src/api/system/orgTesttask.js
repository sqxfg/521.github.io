import request from '@/utils/request'
//根据测评查询量表信息
export function getInitScaleDate(query) { 
  return request({
    url: '/testtask/testtask/getInitScaleDate',
    method: 'get',
    params: query
  })
}
//团体报告详情列表
export function queryTaskReportTaskList(query) {
	return request({
		url: '/testtask/taskReport/taskList',
		method: 'get',
		params: query
	})
}
//报告训练推荐列表
export function reportMentalTrainingOrg(query) {
	return request({
		url: '/system/mentalTrainingOrg/reportMentalTrainingOrg',
		method: 'get',
		params: query
	})
}
//报告科普推荐列表
export function queryReportPopularScienceList(query) {
	return request({
		url: '/popular/content/queryReportPopularScienceList',
		method: 'get',
		params: query
	})
}

//游客测评获取二维码
export function getQrCode(query) {
	return request({
		url: '/testtask/qrCode/getQrCode',
		method: 'get',
		responseType: "blob",
		params: query
	})
}

//获取模板列表
export function getTemInfo(query) {
	return request({
		url: '/testtask/info/list',
		method: 'get',
		params: query
	})
}
//获取模板详情
export function getTemInfoXq(query) {
	return request({
		url:'testtask/detail/list',
		method: 'get',
		params: query
	})
}
// 添加T报告(团测)
export function getWebInspectDatat_T(data) {
	return request({
		url: '/testtask/dataCheck/webInspectData',
		method: 'post',
		data: data
	})
}

// 获取T报告列表(团测)
export function getInspectList_T(data) {
	return request({
		url: '/testtask/dataCheck/inspectList',
		method: 'get',
		params: data
	})
}
//T检验组织列表(团)
export function getTaskStrList_T(data) {
	return request({
		url: '/testtask/dataCheck/strList',
		method: 'get',
		params: data
	})
}


// 获取T报告列表
export function getInspectList(data) {
	return request({
		url: '/testtask/taskInspect/inspectList',
		method: 'get',
		params: data
	})
}
//添加T报告
export function getWebInspectDatat(data) {
	return request({
		url: '/testtask/taskInspect/webInspectData',
		method: 'post',
		data: data
	})
}

//T检验组织列表
export function getTaskStrList(data) {
	return request({
		url: '/testtask/taskInspect/strList',
		method: 'get',
		params: data
	})
}

//T检验测评列表
export function getTaskInspectList(data) {
	return request({
		url: '/testtask/taskInspect/list',
		method: 'get',
		params: data
	})
}
// 推荐量表列表
export function getRecommendList(data) {
	return request({
		url: '/system/recommend/listTask',
		method: 'get',
		params: data
	})
}
// 删除模板
export function deleteTemplate(id) {
	return request({
		url: '/testtask/template/' + id,
		method: 'delete',
	})
}
// 编辑模板
export function editTemplate(data) {
	return request({
		url: '/testtask/template',
		method: 'PUT',
		data: data
	})
}
// 添加模板
export function addTemplate(data) {
	return request({
		url: '/testtask/template',
		method: 'POST',
		data: data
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
// 补测
export function repairTask(data) {
	return request({
		url: '/testtask/testtask/repair',
		method: 'POST',
		data: data
	})
}
//个体报告
export function getWebSeparateData(data) {
	return request({
		url: '/testtask/taskReport/webSeparateData',
		method: 'get',
		params: data
	})
}
//干预处理查看报告
export function getWarningProcessingReportUrl(data) {
	return request({
		url: '/testtask/taskReport/getReportUrl',
		method: 'get',
		params: data,
	})
}

//团体报告
export function getWebGroupData(data) {
	return request({
		url: '/testtask/taskReport/webGroupData',
		method: 'get',
		params: data,
	})
}
//自主测评报告
export function getWebSelfData(data) {
	return request({
		url: '/testtask/taskReport/webSelfData',
		method: 'get',
		params: data
	})
}
// 自主报告列表
export function getSelfTaskList(data) {
	return request({
		url: '/testtask/taskReport/list',
		method: 'get',
		params: data
	})
}
//获取测评列表
export function getTestTask(data) {
	return request({
		url: '/testtask/testtask/list',
		method: 'get',
		params: data
	})
}
//补测人员列表
export function supplementTaskList(data) {
	return request({
		url: '/testtask/testtask/supplementTaskList',
		method: 'get',
		params: data
	})
}
//报告明细 
export function taskTesterList(data) {
	return request({
		url: '/testtask/testtask/taskTesterList',
		method: 'get',
		params: data
	})
}
//获取当前报告状态
export function getreportState(data) {
	return request({
		url: '/testtask/taskReport/getReportStatus',
		method: 'get',
		params: data
	})
}
//获取负责人
export function getContactName(data) {
	return request({
		url: '/system/orgUser/headUserList',
		method: 'get',
		params: data
	})
}

//获取组织列表
export function getLevelList(data) {
	return request({
		url: '/system/structure/levelList',
		method: 'get',
		params: data
	})
}

//获取组织列表和该组织下的人员
export function getStructureVisitorList(data) {
	return request({
		url: '/system/structure/StrVisList',
		method: 'POST',
		params: data
	})
}

// 创建测评
export function createTestTask(data) {
	return request({
		url: '/testtask/testtask',
		method: 'POST',
		data: data
	})
}
//删除
export function delectTestTask(taskId) {
	return request({
		url: '/testtask/testtask/' + taskId,
		method: 'delete',
	})
}

//禁用/启用测评
export function changeStatus(data) {
	return request({
		url: '/testtask/testtask',
		method: 'put',
		data: data
	})
}

//获取人员视图当前报告状态
export function getPersonReportState(data) {
	return request({
		url: '/testtask/taskWarning/getWarningReportStatus',
		method: 'get',
		params: data
	})
}
