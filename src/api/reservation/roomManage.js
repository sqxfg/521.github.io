/*
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-19 09:05:47
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-05-07 10:15:26
 * @FilePath: \daotu-cloud-vue3\src\api\reservation\roomManage.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request.js'

// 咨询室查询列表
export function roomList(query) {
    return request({
        url: '/system/room/list',
        method: 'get',
        params: query
    })
}

// 添加咨询室
export function addRoom(data) {
    return request({
        url: '/system/room',
        method: 'post',
        data: data
    })
}

// 编辑咨询室
export function editRoom(data) {
    return request({
        url: '/system/room',
        method: 'put',
        data: data
    })
}

// 删除咨询室
export function delRoom(ids) {
    return request({
        url: `/system/room/deleteRoom/${ids}`,
        method: 'delete'
    })
}

// 根据id查询咨询室
export function getRoomById(id) {
    return request({
        url: `/system/room/${id}`,
        method: 'get'
    })
}

// 咨询室排班新增编辑
export function insertSchedule(data) {
    return request({
        url: `/system/room/insertSchedule`,
        method: 'post',
        data: data
    })
}

// 获取所有模版list
export function getModelList(modelScenario, type) {
    return request({
        url: `/system/model/getModelList/${modelScenario}?type=${type}`,
        method: 'get'
    })
}

// 查询咨询室排班记录
export function getSchedulesHistory(roomId) {
    return request({
        url: `/system/room/getSchedulesHistory/${roomId}`,
        method: 'get'
    })
}

// 咨询室预约概览
export function getConsultingRoomList(data) {
    return request({
        url: '/system/room/getConsultingRoomList',
        method: 'post',
        data: data
    })
}

// 咨询室每个时间段的预约详情
export function getConsultingRoomReservations(detailId, roomId, reservationDate) {
    return request({
        url: `/system/roomAppointments/getConsultingRoomAppointments/${detailId}/${roomId}/${reservationDate}`,
        method: 'get'
    })
}

// 根据咨询室id 查看排班信息
export function getConsultingRoomSchedule(roomId) {
    return request({
        url: `/system/room/getConsultingRoomSchedule/${roomId}`,
        method: 'get'
    })
}

// 获取日期
export function getWeeks(offset) {
    return request({
        url: `/system/room/getWeeks/${offset}`,
        method: 'get'
    })
}