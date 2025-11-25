import request from '@/utils/request'
export function getPearation(data){
    return request({
        url:'/testtask/maintenance/maintenanceUserList',
        method:'get',
        params: data
    })
}
export function getTaskList(data){
    return request({
        url:'/testtask/maintenance/getTaskListByOrgId',
        method:'get',
        params: data
    })
}
//查询昨日生成报告数量【全平台】
export function getTaskListLength(data){
    return request({
        url:'/testtask/maintenance/getYesterdayReportNum',
        method:'get',
        params: data
    })
}
//查询基础数据
export function getTenantName(data){
    return request({
        url:'/testtask/maintenance/getFoundationNum',
        method:'get',
        params: data
    })
}
// 处理预警状态不一致
export function getWarningMismatchTaskList(data) {
    return request({
        url: '/testtask/maintenance/updateWarnLevelErrByOrgId',
        method: 'get',
        params: data
    })
}

// 处理数据长度异常
export function getLengthErrorTaskList(data) {
    return request({
        url: '/testtask/maintenance/updateErrorReportScoreLength',
        method: 'get',
        params: data
    })
}

// 生成报告
export function getReportTaskList(data) {
    return request({
        url: '/testtask/maintenance/updateVisTaskReport',
        method: 'get',
        params: data
    })
}

// 处理测评状态异常
export function getAssessmentErrorTaskList(data) {
    return request({
        url: '/testtask/maintenance/updateVisTaskByOrgId',
        method: 'get',
        params: data
    })
}