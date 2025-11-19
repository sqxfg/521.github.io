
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
export function getMaxKbAppBindPage(params) {
	return request({
		url: '/maxkb/ai/app/getMaxKbAppBindPage',
		method: 'get',
        params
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
export function getMaxKbDtAiList(params) {
	return request({
		url: '/maxkb/dt/ai/getMaxKbDtAiList',
		method: 'get',
        params
	})
}


export function deleteDtAi(id) {
	return request({
		url: '/maxkb/dt/ai/deleteDtAi?id='+id,
		method: 'delete',
        
	})
}



//添加关键词
export function saveKeyword(data) {
	return request({
		url: '/maxkb/keyword/saveKeyword',
		method: 'post',
        data
	})
}
//分页关键词
export function getKeywordPage(params) {
	return request({
		url: '/maxkb/keyword/getKeywordPage',
		method: 'get',
		params
	})
}


//分页用户数据 超级管理员用
export function getMaxKbWarningUserList(params) {
	return request({
		url: 'maxkb/keyword/getMaxKbWarningUserList',
		method: 'get',
		params
	})
}
//用户管理员用
export function getWarningDeptUserList(params) {
	return request({
		url: 'maxkb/keyword/getWarningDeptUserList',
		method: 'get',
		params
	})
}



//查询用户详情
export function getWarningUserVo(id) {
	return request({
		url: 'maxkb/keyword/getWarningUserVo?id='+id,
		method: 'get',
		
	})
}
//历史记录

export function getChatRecordList(data) {
	return request({
		url: '/maxkb/maxkb/getChatRecordList',
		method: 'post',
        data
	})
}
//搜索聊天记录
export function getChatRecordSearch(data) {
	return request({
		url: '/maxkb/maxkb/getChatRecordSearch',
		method: 'post',
        data
	})
}
//删除关键词
export function batchDelKeyword(data) {
	return request({
		url: '/maxkb/keyword/batchDelKeyword',
		method: 'delete',
        data
	})
}



//添加提示词
export function createDeepSeekApp(data) {
	return request({
		url: '/maxkb/deepSeek/createDeepSeekApp',
		method: 'post',
        data
	})
}



//分页提示词
export function getDeepSeekAppList(params) {
	return request({
		url:'/maxkb/deepSeek/getDeepSeekAppList',
		method: 'get',
        params
	})
}



//删除提示词
export function delDeepSeekApp(data) {
	return request({
		url: '/maxkb/deepSeek/delDeepSeekApp',
		method: 'delete',
        data
	})
}

//解除预警
export function updateUserWarning(data) {
	return request({
		url: '/maxkb/keyword/updateUserWarning',
		method: 'post',
        data
	})
}
//操作记录
export function getWarningRecordList(id) {
	return request({
		url: '/maxkb/keyword/getWarningRecordList?warningUserId='+id,
		method: 'get',
	})
}
//机构管理员的预警关键词
export function getKeywordByOrgIdPage(params) {
	return request({
		url: '/maxkb/keyword/getKeywordByOrgIdPage',
		method: 'get',
		params
	})
}




//音色列表
export function getAudioList(params) {
	return request({
		url:'/happyplanet/audio/getAudioList',
		method: 'get',
        params
	})
}


//
export function getAllLevelRequirements(params) {
	return request({
		url:'/happyplanet/levelRequirement/getAllLevelRequirements',
		method: 'get',
        params
	})
}




export function saveLevelRequirements(data) {
	return request({
		url:'/happyplanet/levelRequirement/saveLevelRequirements',
		method: 'post',
        data
	})
}





