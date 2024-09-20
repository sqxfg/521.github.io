import request from '@/utils/request'
/* 获取apk 列表 */
export function getApkList(query){
	return request({
		url:'/system/url/list',
		method:'get',
		params:query
	})
}
/* 添加apk 列表 */
export function addApk(data){
	return request({
		url:'/system/url',
		method:'post',
		data:data
	})
}

/* 删除APK  */
export function deleteApkList(id){
	return request({
		url:'/system/url/'+id,
		method:'delete',
	})
}