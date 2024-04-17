import request from '@/utils/request'

//获取列表
export function navigationList(query){
	return request({
	  url: '/system/navigation/list',
	  method: 'get',
	  params: query
	})
}
//添加
export function navigationAdd(data){
	return request({
	  url: '/system/navigation',
	  method: 'post',
	  data: data
	})
}
//编辑
export function navigationEdit(data){
	return request({
	  url: '/system/navigation',
	  method: 'put',
	  data: data
	})
}
//删除
export function navigationDel(ids){
	return request({
	  url: '/system/navigation/'+ids,
	  method: 'delete'
	})
}
//禁用启用
export function navigationStatus(id,status){
	return request({
	  url: '/system/navigation/setStatus/'+id+'/'+status,
	  method: 'get'
	})
}
//获取详情
export function navigationInfo(id){
	return request({
	  url: '/system/navigation/'+id,
	  method: 'get'
	})
}