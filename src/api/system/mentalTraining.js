import request from "@/utils/request"
// 查询列表
export function getList (query) {
  return request({
    url: '/system/training/list',
    method: 'get',
    params: query
  })
}
export function addData(data){
	return request({
		url:'/system/training',
		method:'post',
		data:data
	})
}
export function editData(data){
	return request({
		url:'/system/training',
		method:'put',
		data:data
	})
}
export function getInfo(id){
	return request({
		url:'/system/training/'+id,
		method:'get'
	})
}
export function deleteData(ids){
	return request({
		url:'/system/training/'+ids,
		method:'delete'
	})
}
//启用禁用
export function setUpData(id,status){
	return request({
		url:'/system/training/setStatus/'+id+'/'+status,
		method:'get'
	})
}
//置顶否
export function setTopData(id,top){
	return request({
		url:'/system/training/setTop/'+id+'/'+top,
		method:'get'
	})
}
// 下拉框  科普标签列表
export function selectLabelList(orgId){
	return request({
		url:'/popular/labelSet/getSelectLabelList/'+orgId,
		method:'get'
	})
}
/* 详情页面数据echarts */
export function getEchartsData(id,type){
	return request({
		url:'/system/training/stats/'+id+'/'+type,
		method:"get"
	})
}
/* 详情页 table 列表数据  引用单位   /mentalTrainingOrg/orgList   */
export function getTableOrgList(query){
	return request({
		url:'/system/mentalTrainingOrg/orgList',
		method:"get",
		params:query
	})
}
/* 详情页 table 列表数据  训练人数   /mentalTrainingOrg/orgList   */
export function getTableTainnerList(query){
	return request({
		url:'/system/mentalTrainingVisitorRecord/trainingList',
		method:"get",
		params:query
	})
}