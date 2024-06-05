import request from '@/utils/request'

// 虚拟电话和心理专线通话记录列表
export function callRecordList(query) {
    return request({
        url: '/system/orgEquipmentCallRecord/list',
        method: 'get',
        params: query
    })
}

// 通话配置列表数据
export function callconfigurationList(query) {
    return request({
        url: '/system/orgEquimentCallconfiguration/list',
        method: 'get',
        params: query
    })
}

// 心理专线通话本月通话分钟数 和 累计收入金额
export function getAllDuration(query) {
    return request({
        url: '/system/orgEquipmentCallRecord/getAllDuration',
        method: 'get',
        params: query
    })
}

// 充值记录列表
export function getCallRechargeList(query) {
    return request({
        url: '/system/orgEquipmentCallRecharge/list',
        method: 'get',
        params: query
    })
}

// 查询平台通话默认设置
export function getSysEquipmentCallSetInfo(query) {
    return request({
        url: '/system/sysEquipmentCallSet/getSysEquipmentCallSetInfo',
        method: 'get',
        params: query
    })
}

// 保存平台通话默认设置
export function CallSetEdit(data) {
    return request({
        url: '/system/sysEquipmentCallSet',
        method: 'put',
        data: data
    })
}

// 设备数量弹窗
export function getequPopupList(orgId) {
    return request({
        url: '/system/orgEquipment/equPopupList/' + orgId,
        method: 'get',
        // params: query
    })
}

//查询单位和设备关联数据列表
export function getBoundList(query) {
    return request({
        url: '/system/orgEquipment/getBoundList',
        method: 'get',
        params: query
    })
}

// 查询心理专线虚拟电话接听人列表
export function getcallerList(query) {
    return request({
        url: '/system/sysEquipmentCall/callerList',
        method: 'get',
        params: query
    })
}

// 根据单位ID查询余额配置
export function getBalanceInfo(orgId) {
    return request({
        url: '/system/orgEquimentCallconfiguration/getBalanceInfo/' + orgId,
        method: 'get',
    })
}

// 修改设备昵称
export function orgEquipmentPut(data) {
    return request({
        url: '/system/orgEquipment',
        method: 'put',
        data: data
    })
}
// 心理专线充值
export function PostCallRecharge(data) {
    return request({
        url: '/system/orgEquipmentCallRecharge',
        method: 'post',
        data: data
    })
}
// 根据充值账号获取充值单位
export function getauthInfo(orgName) {
    return request({
        url: '/system/orgEquipmentCallRecord/getOrgInfo/' + orgName,
        method: 'get',
    })
}

// 通话配置绑定指引
export function bindingDirective(orgId) {
    return request({
        url: '/system/orgEquipment/bindingDirective/' + orgId,
        method: 'get',
    })
}