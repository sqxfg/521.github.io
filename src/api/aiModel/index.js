
import request from '@/utils/request'

// 获取AI的分类id
export function getMaxKbApiList() {
	return request({
		url: '/maxkb/maxkb/getMaxKbApiList',
		method: 'get',
	})
}

//新增大模型

export function createApp(data) {
	return request({
		url: '/maxkb/ai/app/createApp',
		method: 'post',
        data
	})
}
//修改大模型

export function updateApp(data) {
	return request({
		url: '/maxkb/ai/app/updateApp',
		method: 'post',
        data
	})
}

//大模型分页
export function getMaxKbAppBindPage(data) {
	return request({
		url: '/maxkb/ai/app/getMaxKbAppBindPage',
		method: 'post',
        data
	})
}

//新增Ai名称
export function createAi(data) {
	return request({
		url: '/maxkb/dt/ai/createAi',
		method: 'post',
        data
	})
}

//分页  Ai名称
export function getMaxKbDtAiList(data) {
	return request({
		url: '/maxkb/dt/ai/getMaxKbDtAiList',
		method: 'post',
        data
	})
}


export function deleteDtAi(id) {
	return request({
		url: '/maxkb/dt/ai/deleteDtAi?id='+id,
		method: 'delete',
        
	})
}




