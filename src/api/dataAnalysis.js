
import request from '@/utils/request'
import {
    getStorage

} from "@/utils/auth.js"
const currentRoleId = getStorage("currentRoleId") ? getStorage("currentRoleId") : getStorage("roleId")
// 综合统计 人员名册


export function getPersonSynthesis() {
    return request({
        url: '/dataanalysis/synthesis/getPersonSynthesis/' + currentRoleId,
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
// 综合统计 测评预警人数统计分析
export function selectEvaluationWarning() {
    return request({
        url: '/dataanalysis/synthesis/selectEvaluationWarning/' + currentRoleId,
        method: 'get',
    })
}




// 综合统计 心理预约数据统计
export function selectAppointment() {
    return request({
        url: '/dataanalysis/synthesis/selectAppointment/' + currentRoleId,
        method: 'get',
    })
}


// 综合统计 心理预约数据统计
export function selectPersonnelData() {
    return request({
        url: '/dataanalysis/personnelData/selectPersonnelData/' + currentRoleId,
        method: 'get',
    })
}

// 人员统计 总数统计
export function selectPersonnelTissue() {
    return request({
        url: '/dataanalysis/personnelData/selectPersonnelTissue/' + currentRoleId,
        method: 'get',
    })
}

// 人员统计 人员类别统计
export function selectPersonRoll() {
    return request({
        url: '/dataanalysis/personnelData/selectPersonRoll/' + currentRoleId,
        method: 'get',
    })
}
// 人员统计 历年人员增长情况数据分析
export function selectPersonYear() {
    return request({
        url: '/dataanalysis/personnelData/selectPersonYear/' + currentRoleId,
        method: 'get',
    })
}

// 预约统计 近一年预约数据分析
export function selectConsultPersonYear() {
    return request({
        url: '/dataanalysis/consult/selectConsultPersonYear/' + currentRoleId,
        method: 'get',
    })
}
// 预约统计 总览
export function selectConsultPeople() {
    return request({
        url: '/dataanalysis/consult/selectConsultPeople/' + currentRoleId,
        method: 'get',
    })
}

// 预约统计 不同维度男女占比总览
export function selectConsultDimensions() {
    return request({
        url: '/dataanalysis/consult/selectConsultDimensions/' + currentRoleId,
        method: 'get',
    })
}

// 预约统计 排班人员预约统计排名情况
export function selectAppointmentScheduling() {
    return request({
        url: '/dataanalysis/consult/selectAppointmentScheduling',
        method: 'get',
    })
}



// 谈心谈话 总览
export function selectHeartTalk() {
    return request({
        url: '/dataanalysis/heartToHeartTalk/selectHeartTalk/' + currentRoleId,
        method: 'get',
    })
}

// 谈心谈话 预警人员分析
export function selectHeartTalkWarning() {
    return request({
        url: '/dataanalysis/heartToHeartTalk/selectHeartTalkWarning/' + currentRoleId,
        method: 'get',
    })
}

// 谈心谈话 预警干预处理情况
export function selectHeartTalkIntervene() {
    return request({
        url: '/dataanalysis/heartToHeartTalk/selectHeartTalkIntervene/' + currentRoleId,
        method: 'get',
    })
}


// 谈心谈话 每月次数折
export function setAppointment() {
    return request({
        url: '/dataanalysis/heartToHeartTalk/selectAppointment/' + currentRoleId,
        method: 'get',
    })
}


// 预警统计 预警人员统计分析
export function selectWarningIntervention() {
    return request({
        url: '/dataanalysis/warningIntervention/selectWarningIntervention/' + currentRoleId,
        method: 'get',
    })
}

// 预警统计 预警干预处理情况分析

export function selectHeartTalkInterveneWarning() {
    return request({
        url: '/dataanalysis/warningIntervention/selectHeartTalkIntervene/' + currentRoleId,
        method: 'get',
    })
}
// 预警统计 各组织危机干预人数和次数对比统计

export function selectInterventionTissue() {
    return request({
        url: '/dataanalysis/warningIntervention/selectInterventionTissue/' + currentRoleId,
        method: 'get',
    })
}


// 预警统计   总览

export function selectIntervention() {
    return request({
        url: '/dataanalysis/warningIntervention/selectIntervention/' + currentRoleId,
        method: 'get',
    })
}


// 科普统计   总览

export function selectPopularStatistics() {
    return request({
        url: '/dataanalysis/popularization/selectPopularStatistics',
        method: 'get',
    })
}


// 科普统计   标签

export function selectPopularTags() {
    return request({
        url: '/dataanalysis/popularization/selectPopularTags',
        method: 'get',
    })
}




// 科普统计   近一年每月科普浏览情况统计

export function selectPopularMonth() {
    return request({
        url: '/dataanalysis/popularization/selectPopularMonth/' + currentRoleId,
        method: 'get',
    })
}



// 科普统计   近一个月科普标签排名情况统计分析

export function selectPopularProportion() {
    return request({
        url: '/dataanalysis/popularization/selectPopularProportion',
        method: 'get',
    })
}
// 科普统计   平台科普资源数据统计

export function selectPopularStatisticsList() {
    return request({
        url: '/dataanalysis/popularization/selectPopularStatisticsList',
        method: 'get',
    })
}



// 测评统计   总览

export function selectEvaluationActivityPerson() {
    return request({
        url: '/dataanalysis/evaluationActivity/selectEvaluationActivityPerson/' + currentRoleId,
        method: 'get',
    })
}





// 测评统计  近一年团体测评

export function selectEvaluationActivityYearList() {
    return request({
        url: '/dataanalysis/evaluationActivity/selectEvaluationActivityYearList/' + currentRoleId,
        method: 'get',
    })
}


// 测评统计  近一年测评量表使用情况排行榜

export function selectEvaluationScaleList() {
    return request({
        url: '/dataanalysis/evaluationActivity/selectEvaluationScaleList/' + currentRoleId,
        method: 'get',
    })
}


// 测评统计  近一年团体测评活动状态统计

export function selectEvaluationRoundList() {
    return request({
        url: '/dataanalysis/evaluationActivity/selectEvaluationRoundList/' + currentRoleId,
        method: 'get',
    })
}



// 测评统计  心理健康与行为问题统计分析

export function selectEvaluationFactorList() {
    return request({
        url: '/dataanalysis/evaluationActivity/selectEvaluationFactorList/' + currentRoleId,
        method: 'get',
    })
}





// 数据大屏  

export function selectLargeScreen() {
    return request({
        url: '/dataanalysis/largeScreen/selectLargeScreen',
        method: 'get',
    })
}
// 数据大屏   地图

export function selectLargeScreenMapList() {
    return request({
        url: '/dataanalysis/largeScreen/selectLargeScreenMapList',
        method: 'get',
    })
}

// 数据大屏   智能手表
export function selectLargeScreenWatch() {
    return request({
        url: '/hardware/hardwareSmartWatch/dataStat',
        method: 'get',
    })
}
// 数据大屏   物联设备

export function selectLargeScreenEquipment(code) {
    return request({
        url: '/dataanalysis/largeScreen/selectLargeScreenEquipment/' + code,
        method: 'get',
    })
}







