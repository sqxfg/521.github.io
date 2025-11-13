import request from '@/utils/request'


// 查询人员待办列表
export function getCalendarList(data) {
    return request({
        url: '/system/userCalendar/list',
        method: 'get',
        params: data
    })
}
// 添加人员待办事项
export function addCalendar(data) {
    return request({
        url: '/system/userCalendar',
        method: 'put',
        data: data
    })
}
// 获取菜单
export function getMenu(data) {
    return request({
        url: '/system/userMenuFast/list',
        method: 'get',
        params: data
    })
}
// 修改菜单
export function editMenu(data) {
    return request({
        url: '/system/userMenuFast',
        method: 'put',
        data: data
    })
}
// 获取预警人员
export function getWarningList() {
    return request({
        url: '/testtask/taskWarning/orgHomeWarnList',
        method: 'get',
    })
}
// 获取AI预警人员
export function getAIWarningList(data) {
    return request({
        url: '/maxkb/keyword/getWarningDeptUserList',
        method: 'get',
        params: data
    })
}