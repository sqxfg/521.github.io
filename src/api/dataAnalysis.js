import request from '@/utils/request'
// 综合统计 人员名册
export function getPersonSynthesis() {
	return request({
		url: '/dataanalysis/synthesis/getPersonSynthesis',
		method: 'get',
	})
}
// 综合统计 管理员名册
export function getAdministratorSynthesis() {
	return request({
		url: '/dataanalysis/synthesis/getAdministratorSynthesis',
		method: 'get',
	})
}



