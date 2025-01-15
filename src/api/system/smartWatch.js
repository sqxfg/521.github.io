import request from '@/utils/request'

// 人员分页查询列表
export function personList(query) {
    return request({
        url: '/hardware/hardwareSmartWatch/userPageList',
        method: 'get',
        params: query
    })
}