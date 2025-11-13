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