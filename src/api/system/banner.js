import request from '@/utils/request'
export function addBanner(data){
	 return request({
		 url:'/system/banner',
		 method:'post',
		 data: data
	 })
}
/* 获取banner 列表 */
export function getBannerList(query){
	return request({
		url:'/system/banner/list',
		method:'get',
		params:query
	})
}
/* 编辑banner */
export function BannerEdit(data){
	return request({
		url:'/system/banner',
		method:'put',
		data:data
	})
}
/* delete banner */
export function BannerDelete(ids){
	return request ({
		url:'/system/banner/'+ids,
		method:'delete'
	})
}
/* 获取banner 详情 */
export function BannerInfo(id){
	return request ({
		url:'/system/banner/'+id,
		method:'get'
	})
}
/* banner 禁用启用 */
export function bannerStatus(id,status){
	return request ({
		url:'/system/banner/setStatus/'+id+'/'+status,
		method:'get'
	})
}