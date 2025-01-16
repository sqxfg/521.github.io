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