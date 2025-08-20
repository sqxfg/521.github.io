import request from '@/utils/request'
/* 获取科普内容的列表 */
export function getPopularList(query){
	return request({
	  url: '/popular/content/list',
	  method: 'get',
	  params: query
	})
}
/* 获取科普详情  */
export function getPopularInfo(id){
	return request({
	  url: '/popular/content/'+ id ,
	  method: 'get',
	})
}
//编辑科普内容
export function editPopular(data){
	return request({
	  url: '/popular/content',
	  method: 'put',
	  data:data
	})
}
//新增科普内容
export function addPopularContent(data) {
  return request({
    url: '/popular/content',
    method: 'post',
    data: data
  })
}
//删除科普内容
export function popularDelete(id) {
  return request({
    url: '/popular/content/' + id,
    method: 'delete'
  })
}

//批量启
export function bachUnEnable(id){
	return request({
	  url: '/popular/content/bachUnEnable/' + id,
	  method: 'put',
	})
}
//批量停
export function bachEnable(id){
	return request({
	  url: '/popular/content/bachEnable/' + id,
	  method: 'put',
	})
}
//批量下
export function bachSetShelf(id){
	return request({
	  url: '/popular/content/bachSetShelf/' + id,
	  method: 'put',
	})
}
//批量上
export function bachCancelShelf(id){
	return request({
	  url: '/popular/content/bachCancelShelf/' + id,
	  method: 'put',
	})
}
//科普上架 /content/cancelShelf/{id}
export function popularGrounding(id){
	return request({
	  url: '/popular/content/setShelf/' + id,
	  method: 'get',
	})
}
//科普下架
export function popularOffShelf(id){
	return request({
	  url: '/popular/content/cancelShelf/' + id,
	  method: 'get',
	})
}
//科普启用 /content/cancelShelf/{id}
export function popularEnable(id,orgId){
	return request({
	  url: '/popular/content/unEnable/' + id+'/'+orgId,
	  method: 'get',
	})
}
//科普禁用
export function popularDisabled(id,orgId){
	return request({
	  url: '/popular/content/enable/' + id+'/'+orgId,
	  method: 'get',
	})
}
//科普 取消置顶
export function popularCancelTop(id){
	return request({
		url:'/popular/content/cancelTop/'+id,
		method:'get'
	})
}
//科普 置顶置顶
export function popularSetTop(id){
	return request({
		url:'/popular/content/setTop/'+id,
		method:'get'
	})
}

/* 科普精选===============================================================================================================开始 */
export function getHandpickList(query){
	return request({
	  url: '/popular/handpick/list',
	  method: 'get',
	  params: query
	})
}
//新增科普精选
export function addPopularHandpick(data) {
  return request({
    url: '/popular/handpick',
    method: 'post',
    data: data
  })
}
/* 科普精选置顶 */
export function handpickSetTop(id){
	return request({
		url:'/popular/handpick/setTop/'+id,
		method:'get'
	})
}

/* 科普精选取消置顶 */
export function handpickCancelTop(id){
	return request({
		url:'/popular/handpick/cancelTop/'+id,
		method:'get'
	})
}
/* /content​/popularScienceList​/{orgId}​/{title}添加科普精选选择列表 */
export function addhandpickList(query){
	return request({
		url:"/popular/content/popularScienceList",
		method:'get',
		params: query
	})
}
/* 科普精选删除 /handpick/{ids}*/
export function handpickDelete(id){
	return request({
		url:'/popular/handpick/'+id,
		method:'delete'
	})
}
/* 获取科普详情 */
export function getHandpickInfo(id){
	return request({
		url:'/popular/handpick/'+id,
		method:'get'
	})
}
/* 科普精选添加提交函数 */
export function addHandpick(data){
	return request({
		url:'/popular/hanpick',
		method:'post',
		data:data
	})
}
/* 科普设施   页面   所用api==============================  */
//获取列表设置列表
export function getlabelSetList(query){
	return request({
		url:'/popular/labelSet/list',
		method:'get',
		params:query
	})
}

//获取标签列表
export function getOrgLabelList(orgId){
	return request({
		url:'/popular/labelSet/getLabelList/'+orgId,
		method:'get'
	})
}

//科普设置禁用=========
export function labelDisabled(data){
	return request({
		url:'/popular/labelSet',
		method:'post',
		data:data
	})
}
//科普设置启用=========
export function labelEnable(id){
	return request({
		url:'/popular/labelSet/'+id,
		method:'delete'
	})
}
//科普设置 下拉框  科普标签列表
export function popularSelectLabelList(orgId){
	return request({
		url:'/popular/labelSet/getSelectLabelList/'+orgId,
		method:'get'
	})
}
/* 科普精选===============================================================================================================结束 */

//科普批量设置发布终端=========
export function batchSetSoftwareBrand(data){
	return request({
		url:'/popular/content/batchSetSoftwareBrand',
		method:'post',
		data:data
	})
}