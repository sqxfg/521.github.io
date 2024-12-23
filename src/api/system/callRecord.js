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

// 充值记录列表TOB
export function getCallRechargeListTob(query) {
    return request({
        url: '/system/orgEquipmentCallRecharge/orgGetRechargeList',
        method: 'get',
        params: query
    })
}

// 根据充值账号获取充值单位
export function getAuthentication(query) {
    return request({
        url: '/system/orgEquipment/authentication',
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

//TOB端（单位端）设备分布弹窗
export function getequPopupListTob(orgId) {
    return request({
        url: '/system/orgEquipment/equDistributePopupList/' + orgId,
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
export function getcallerList(orgId) {
    return request({
        url: '/system/sysEquipmentCall/callerList/' + orgId,
        method: 'get',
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

// TOB端（单位端）通话余额
export function getOrgEquimentCallUseByOrgId(orgId) {
    return request({
        url: '/system/orgEquimentCallUse/getOrgEquimentCallUseByOrgId/' + orgId,
        method: 'get',
    })
}

// TOB端 获取单位配置的接听方式
export function getOrgAnsweringMode(orgId) {
    return request({
        url: '/system/organizational/getOrgAnsweringMode/' + orgId,
        method: 'get',
    })
}

//TOB端  修改心理专线虚拟电话接听人 Put请求
export function sysEquipmentCall(data) {
    return request({
        url: '/system/sysEquipmentCall',
        method: 'put',
        data: data
    })
}

//TOB端 删除心理专线虚拟电话接听人
export function deleteCall(ids) {
    return request({
        url: '/system/sysEquipmentCall/' + ids,
        method: 'delete'
    })
}

//TOB端 根据id获取心理专线虚拟电话接听人信息
export function getcallerDtail(id, answeringMode) {
    return request({
        url: '/system/sysEquipmentCall/callerDtail/' + id + '/' + answeringMode,
        method: 'get',
        // params: query
    })
}

//TOB端 新增心理专线虚拟通话接听人
export function addCall(data) {
    return request({
        url: '/system/sysEquipmentCall/add',
        method: 'post',
        data: data
    })
}
//TOB端 查询虚拟电话接听人列表（下拉选）
export function getSysEquipmentCallList(orgId) {
    return request({
        url: '/system/sysEquipmentCall/virtualCallerList/' + orgId,
        method: 'get',
    })
}

export function setGuidance(data) {
    return request({
        url: '/system/orgEquipment/setGuidance',
        method: 'put',
        data: data
    })
}

// 心里机构首页
export function getMindStatistic() {
    return request({
        url: '/system/cooperativeDept/getMindStatistic',
        method: 'get',

    })
}

// 心理热线列表
export function getMentalHotlineList(query) {
    return request({
        url: '/system/sysEquipmentCall/list',
        method: 'get',
        params: query
    })
}

// 心理热线查询联系人
export function getMentalHotlineContactList(query) {
    return request({
        url: '/system/orgUser/selectByOrgId',
        method: 'get',
        params: query
    })
}
