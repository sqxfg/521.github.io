/*
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-20 17:21:13
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-04 16:39:19
 * @FilePath: \daotu-cloud-vue3\src\api\reservation\counselor.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request.js'

// 获取所有已排班子管理员
export function getCounselorList() {
    return request({
        url: '/system/scheduling/getCounselorList',
        method: 'get'
    })
}

//  人员排班list
export function getPaibanList(query) {
    return request({
        url: '/system/scheduling/list',
        method: 'get',
        params: query
    })
}

// 管理员排完班之后对某个时间段点击了取消按钮并填写取消原因接口
export function cancelSchedule(data) {
    return request({
        url: '/system/scheduling/cancelSchedule',
        method: 'post',
        data: data
    })
}

// 人员排班新增接口
export function scheduling(data) {
    return request({
        url: '/system/scheduling',
        method: 'post',
        data: data
    })
}

// 预约记录列表
export function getAppointmentRecordList(query) {
    return request({
        url: `/system/appointments/getAppointmentRecordList?counselorName=${query.counselorName}&date=${query.date}&roleId=${query.roleId}&source=''&userId=${query.userId}`,
        method: 'get'
    })
}

// 未签到人员列表
export function getUnSignList(query) {
    return request({
        url: `/system/appointments/getUnSignList`,
        method: 'get',
        params: query
    })
}

// 签到接口5./appointments/updateStatusBatch
export function updateStatusBatch(data) {
    return request({
        url: '/system/appointments/updateStatusBatch',
        method: 'put',
        data: data
    })
}

//新增预约的时候，选择内部人员查询列表接口/appointments/getVisitorList/{name}
export function getVisitorList(name, date, counselorId, counselorRoleId) {
    return request({
        url: `/system/appointments/getVisitorList?name=${name}&date=${date}&counselorId=${counselorId}&counselorRoleId=${counselorRoleId}`,
        method: 'get'
    })
}

// 2.咨询维度查询列表：/appointments/getDictDataList/{dictType}  
export function getDictDataList(dictType) {
    return request({
        url: `/system/appointments/getDictDataList/${dictType}`,
        method: 'get'
    })
}

// 3.新增预约接口：/appointments
export function appointments(data) {
    return request({
        url: `/system/appointments`,
        method: 'post',
        data: data
    })
}

// 6.取消预约：/appointments/cancelAppointment
export function cancelAppointment(data) {
    return request({
        url: `/system/appointments/cancelAppointment`,
        method: 'post',
        data: data
    })
}

// 6.取消预约前查看是否有预约人员
export function checkAppointment(query) {
    return request({
        url: `/system/scheduling/checkAppointment`,
        method: 'get',
        params: query
    })
}

// 某个时间段的预约详情：/appointments/appointmentDetail/{date}/{counselorId}/{modelDetailId}
export function appointmentDetail(date, counselorId, modelDetailId) {
    return request({
        url: `/system/appointments/appointmentDetail/${date}/${counselorId}/${modelDetailId}`,
        method: 'get'
    })
}

// 9.获取历史咨询记录：/appointments/getHistoryConsultationRecord/{counselorId}/{userId}
export function getHistoryConsultationRecord(data) {
    return request({
        url: `/system/appointments/getHistoryConsultationRecord/`,
        method: 'get',
        params:data
    })
}

// 添加咨询记录：/appointments/addConsultationRecord
export function addConsultationRecord(data) {
    return request({
        url: `/system/appointments/addConsultationRecord`,
        method: 'post',
        data: data
    })
}
// 咨询记录详情
export function getRecordDetail(data) {
    return request({
        url: `/system/record/${data.id}`,
        method: 'get',
    })
}
// 失约次数查询 http://127.0.0.1:9201/appointments/getMisses/f73d6276445142c8bba3f495ec7eca8e/0ac8ed87dd794af0b146e9d3d1630d5b
export function getMisses(counselorId, userId) {
    return request({
        url: `/system/appointments/getMisses/${counselorId}/${userId}`,
        method: 'get'
    })
}

// 重置失约次数
export function resetMisses(counselorId, userId) {
    return request({
        url: `/system/appointments/resetMisses/${counselorId}/${userId}`,
        method: 'get'
    })
}

// 时间模版不符 查看接口调用
export function scheduledListByModelId(query) {
    return request({
        url: `/system/scheduling/scheduledListByModelId`,
        method: 'get',
        params: query
    })
}

// 排班时候查询用户多角色
export function getUserRoleList(userId) {
    return request({
        url: `/system/user/getUserRoleList?userId=${userId}`,
        method: 'get'
    })
}
// 排班时候查询附加配置信息
export function getModelDetail(counselorId) {
    return request({
        url: `/system/scheduling/getCounselorSchedulingInfo?counselorId=${counselorId}`,
        method: 'get'
    })
}
//  获取游客人员列表 
export function getOrgVisitor() {
    return request({
        url: `/system/orgTourist/getOrgVisitor`,
        method: 'get'
    })
}

//查询咨询师所有天数的排班列表
export function getCounselorScheduleList(counselorId, counselorRoleId) {
    return request({
        url: `/system/scheduling/selectCounselorSchedulingAllList?counselorId=${counselorId}&counselorRoleId=${counselorRoleId}`,
        method: 'get'
    })
}

// 批量取消咨询师多天的排班
export function batchCancelSchedule(data) {
    return request({
        url: `/system/scheduling/cancelScheduleByDays`,
        method: 'post',
        data: data
    })
}

// 取消后重新恢复咨询师当前时间的排班
export function recoverSchedule(data) {
    return request({
        url: `/system/scheduling/cancelRecoveryScheduleByTime`,
        method: 'post',
        data: data
    })
}

//根据咨询师id查询不可预约的时间
export function getCounselorUnableTime(counselorId, counselorRoleId) {
    return request({
        url: `/system/scheduling/cannotAppointmentDate?counselorId=${counselorId}&counselorRoleId=${counselorRoleId}`,
        method: 'get'
    })
}