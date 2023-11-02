import request from '@/utils/request'
/* 随机码管理=========================================================== */
export function addRandomCode(data){
	return request({
		url:'/system/randomCode',
		method:'post',
		data:data
	})
}

//随机码管理列表
export function getRandomCodeList(query){
	return request({
		url:'/system/randomCode/list',
		method:'get',
		params:query
	})
}
/*随机码管理编辑 */
export function RandomCodeEdit(data){
	return request({
		url:'/system/randomCode',
		method:'put',
		data:data
	})
}
/* 随机码管理详情 */
export function RandomCodeInfo(id){
	return request({
		url:'/system/randomCode/'+id,
		method:'get',
	})
}
/* 随机码管理删除 */
export function RandomCodeDelete(id){
	return request({
		url:'/system/randomCode/'+id,
		method:'delete',
	})
}

//随机码管理新增批次列表
export function randomCodeExportAdd(batch){
	return request({
		url:'/system/randomCode/exportAdd/'+batch,
		method:'post',
	})
}