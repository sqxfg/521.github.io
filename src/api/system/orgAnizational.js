import request from '@/utils/request'
// 单位设置功能列表
export function selectOrgOtherSetById(orgId) {
    return request({
        url: '/system/organizational/selectOrgOtherSetById/' + orgId,
        method: 'get',
    })
}

// 修改单位设置
export function upadateOrgOtherSetById(data) {
    return request({
        url: '/system/organizational/updateOrgOtherSet',
        method: 'put',
        data: data
    })
}
//获取上级单位列表
export function getOrgTree(orgId) {
    return request({
        url: '/system/orgUser/orgTreeNormal/' + orgId,
        method: 'get',
    })
}
// 查询单位详情
export function getOrganizationalDetail(orgId) {
    return request({
        url: '/system/organizational/' + orgId,
        method: 'get',
    })
}

// 查询单位详情
export function getRootOrgDetail(orgId) {
    return request({
        url: '/system/organizational/rootOrg/' + orgId,
        method: 'get',
    })
}

// 查询人员账号前缀的数量，防止前缀重复
export function countNamePrefix(prefix) {
    return request({
        url: '/system/organizational/namePrefix/' + prefix,
        method: 'get',
    })
}

// 查询单位列表
export function getOrganizational(data) {
    return request({
        url: '/system/organizational/list',
        method: 'get',
        params: data
    })
}

// 查询单位列表
export function getOrganizationalParent(data) {
    return request({
        url: '/system/organizational/list/parent',
        method: 'get',
        params: data
    })
}

//禁用/启用用户
export function changeStatus(data) {
    return request({
        url: '/system/organizational/changeStatus',
        method: 'put',
        data: data
    })
}


//删除用户
export function delectOrganizational(orgId) {
    return request({
        url: '/system/organizational/' + orgId,
        method: 'delete',
    })
}
//编辑用户
export function editOrgAnizational(data) {
    return request({
        url: '/system/organizational',
        method: 'PUT',
        data: data
    })
}
// 添加
export function orgAnizational(data) {
    return request({
        url: '/system/organizational',
        method: 'POST',
        data: data
    })
}

// 更新人员账号生成规则
export function setSpecification(data) {
    return request({
        url: '/system/organizational/setSpecification',
        method: 'POST',
        data: data
    })
}

// 查询操作日志列表
export function journalList(query) {
    return request({
        url: '/system/operlog/list',
        method: 'get',
        params: query
    })
}
// 重置密码
export function resetPwd(data) {
    return request({
        url: '/system/orgUser/resetPwd',
        method: 'put',
        data: data
    })
}

export function getUpdateRecord(orgId) {
    return request({
        url: '/system/organizational/updateRecord/' + orgId,
        method: 'get'
    })
}
// 单位信息保存设置
export function saveOrganizational(data) {
    return request({
        url: '/system/customer/perfectOrgInfo',
        method: 'post',
        data: data
    })
}
//获取所有单位性质
export function getUnitNature() {
    return request({
        url:'/system/dict/data/type/org_nature',
        method: 'get',
    })
}
//获取所有教育阶段
export function getStage() {
    return request({
        url:'/system/dict/data/type/org_stage',
        method: 'get',
    })
}

//批量延期
export function batchExtension(data) {
    return request({
        url: '/system/organizational/batchExtension',
        method: 'post',
        data: data
    })
}