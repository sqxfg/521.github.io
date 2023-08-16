import request from '@/utils/request'
// 获取字典表中的字段
export function getData(data) {
	return request({
		url: '/system/dict/data/type/'+data,
		method: 'get',
	})
}