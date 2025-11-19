import request from '@/utils/request'

// 查询当日最新预警人员
export function getWarningPerson(data) {
	return request({
		url: '/happyplanet/dateBoard/getWarningPerson',
		method: 'post',
        data
	})
}
//查询预警人数
export function getWarningNum(data) {
	return request({
		url: '/happyplanet/dateBoard/getWarningNum',
		method: 'post',
        data
	})
}
//性别预警统计

export function getSexWarningNum(data) {
	return request({
		url: '/happyplanet/dateBoard/getSexWarningNum',
		method: 'post',
        data
	})
}

//   获取关键词统计

export function getKeyWordNum(data) {
	return request({
		url: '/happyplanet/dateBoard/getKeyWordNum',
		method: 'post',
        data
	})
}

//获取终端占比
export function getTerminalProportion(data) {
	return request({
		url: '/happyplanet/dateBoard/getTerminalProportion',
		method: 'post',
        data
	})
}



//左边echart
export function getTrendChart(data) {
	return request({
		url: '/happyplanet/dateBoard/getTrendChart',
		method: 'post',
        data
	})
}


//右边echart
export function getMonitoring(data) {
	return request({
		url: '/happyplanet/dateBoard/getMonitoring',
		method: 'post',
        data
	})
}


export function getCallData(data) {
	return request({
		url: '/happyplanet/dateBoard/getCallData',
		method: 'post',
        data
	})
}

export function saveAiAssistantWarning(status) {
	return request({
		url: '/happyplanet/happyPlanet/saveAiAssistantWarning?status='+status,
		method: 'get',
        
	})
}

export function saveEarlyWarningNotification(waring) {
	return request({
		url: '/happyplanet/happyPlanet/saveEarlyWarningNotification?waring='+waring,
		method: 'get',
        
	})
}






//

export function addLargeScreen(data) {
	return request({
		url: '/schedule/largeScreen/addLargeScreen?orgId='+data.orgId+'&tenantName='+data.tenantName,
		method: 'get',
        
	})
}




export function getWarningSetting() {
	return request({
		url: '/happyplanet/dateBoard/getWarningSetting',
		method: 'get',
        
	})
}

