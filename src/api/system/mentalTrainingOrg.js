import request from "@/utils/request"
// 查询列表
export function getList (query) {
  return request({
    url: '/system/mentalTrainingOrg/list',
    method: 'get',
    params: query
  })
}
//新增
export function addData(data){
	return request({
		url:'/system/mentalTrainingOrg',
		method:'post',
		data:data
	})
}
//编辑
export function editData(data){
	return request({
		url:'/system/mentalTrainingOrg',
		method:'put',
		data:data
	})
}
//删除
export function deleteData(ids){
	return request({
		url:'/system/mentalTrainingOrg/'+ids,
		method:'delete'
	})
}
//详情
export function getInfo(id){
	return request({
		url:'/system/mentalTrainingOrg/getDetail/'+id,
		method:'get'
	})
}
//上架下架
export function setUpData(id,status){
	return request({
		url:'/system/mentalTrainingOrg/setStatus/'+id+'/'+status,
		method:'get'
	})
}
//置顶否
export function setTopData(id,top){
	return request({
		url:'/system/mentalTrainingOrg/setTop/'+id+'/'+top,
		method:'get'
	})
}
//添加时调取的列表
export function getAddTable(query) {
  return request({
    url: '/system/mentalTrainingOrg/listOrgQuote',
    method: 'get',
    params: query
  })
}
/* 详情页面数据echarts */
export function getEchartsData(id,type,orgId){
	return request({
		url:'/system/mentalTrainingOrg/stats/'+id+'/'+type+'/'+orgId,
		method:"get"
	})
}
