import request from '@/utils/request'

// 获取路由
export const getRouters = (query) => {
    return request({
        url: '/system/menu/getRouters',
        method: 'get',
        params: query
    })
}
// 获取路由
export const getRoutersParam = (query) => {
    return request({
        url: '/system/menu/getRoutersParam',
        method: 'get',
        params: query
    })
}

// 引导传参
export const guideParams = (data) => {
    return request({
        url: '/system/customer/editByGuideFlag',
        method: 'POST',
        data: data
    })
}