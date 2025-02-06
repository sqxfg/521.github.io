import request from '@/utils/request'

// 人员分页查询列表
export function personList(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/userPageList',
        method: 'get',
        params: query
    })
}

// 设备情况分页查询列表
export function deviceList(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/pageList',
        method: 'get',
        params: query
    })
}

// 绑定手表
export function binding(data) {
    return request({
        url: '/hardware/hardwareSmartWatch/binding',
        method: 'post',
        data
    })
}

// 编辑通用
export function editlist(data) {
    return request({
        url: '/hardware/hardwareSmartWatch/updateById',
        method: 'post',
        data
    })
}

// 删除，批量删除统一使用这个接口
export function dellist(data) {
    return request({
        url: '/hardware/hardwareSmartWatch/deleteById',
        method: 'post',
        data
    })
}

// 解绑 
export function unbinding(data) {
    return request({
        url: '/hardware/hardwareSmartWatch/unbindById',
        method: 'post',
        data
    })
}
// 设备情况根据id查看详情
export function deviceDetail(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/getDetailById',
        method: 'get',
        params: query
    })
}

// 人员情况根据id查看详情
export function personDetail(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/getUserDetailById',
        method: 'get',
        params: query
    })
}

// 人员情况根据id查询健康数据：查询的人员详情的血压，心率等
export function personHealth(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/getUserHealthDataById',
        method: 'get',
        params: query
    })
}

// 预警查询列表
export function warningList(query) {
    return request({
        url: '/hardware/hardwareSmartWatchWarn/pageList',
        method: 'get',
        params: query
    })
}

// 批量绑定设备
export function batchBinding(data) {
    return request({
        url: '/hardware/hardwareSmartWatch/importData',
        method: 'post',
        data
    })
}
// 批量绑定设备错误数据下载
export function batchBindingError(data) {
    return request({
        url: '/hardware/hardwareSmartWatch/exportDataError',
        method: 'post',
        data
    })
}

// 查询设备分布
export function deviceDistribution(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/watchDistribution',
        method: 'get',
        params: query
    })
}