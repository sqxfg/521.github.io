import request from '@/utils/request'


// 是否开启游客人员
export function changeTouristTask(data) {
    return request({
        url: "/system/organizational/changeTouristTask",
        method: 'put',
        data: data
    })
}
// 人员添加到测评任务
export function addTaskTesterList(data) {
    return request({
        url: "/testtask/testtask/addTaskTesterList",
        method: 'post',
        data: data
    })
}
// 查询当前组织下有无进行中的测评
export function getTaskTesterList(data) {
    return request({
        url: "/testtask/testtask/taskActiveList",
        method: 'get',
        params: data
    })
}

// 查询预警人员列表
export function getWarnVisitorList(data) {
    return request({
        url: '/system/orgVisitor/warnVisitorList',
        method: 'get',
        params: data
    })
}
// 查询人员列表
export function getOrgVisitor(data) {
    return request({
        url: '/system/orgVisitor/list/plus',
        method: 'get',
        params: data
    })
}


// 获取简略信息的人员名册列表
export function getOrgVisitorSimple(data) {
    return request({
        url: '/system/orgVisitor/list/simple',
        method: 'get',
        params: data
    })
}

// 过滤人员列表
export function filterOrgVisitor(data) {
    return request({
        url: '/system/orgVisitor/filterOrgVisitor',
        method: 'get',
        params: data
    })
}

// 查询游客人员列表
export function getOrgTourist(data) {
    return request({
        url: '/system/orgTourist/list',
        method: 'get',
        params: data
    })
}

// 查询人员类型列表（分页）
export function getPersonneTypeList(data) {
    return request({
        url: '/system/orgVisitor/personneType/list',
        method: 'get',
        params: data
    })
}

// 查询人员类型列表（不分页）
export function getPersonneTypeAllList(data) {
    return request({
        url: '/system/orgVisitor/personneType/allList',
        method: 'get',
        params: data
    })
}

//批量密码人员类型
export function resetPwdAll(data) {
    return request({
        url: '/system/orgVisitor/resetPwdAll/',
        method: 'put',
        data: data
    })
}
//批量密码人员类型
export function changeStatusAll(data,status) {
    return request({
        url: '/system/orgVisitor/changeStatusAll/'+status,
        method: 'put',
        data: data
    })
}
//删除人员类型
export function delectPersonneType(data) {
    return request({
        url: '/system/orgVisitor/personneType/',
        method: 'delete',
        data: data
    })
}
//编辑人员类型
export function editPersonneType(data) {
    return request({
        url: '/system/orgVisitor/personneType',
        method: 'PUT',
        data: data
    })
}
// 添加人员类型 
export function personneType(data) {
    return request({
        url: '/system/orgVisitor/personneType',
        method: 'POST',
        data: data
    })
}
// //禁用/启用用户
export function changeStatus(data) {
    return request({
        url: '/system/orgVisitor/changeStatus',
        method: 'put',
        data: data
    })
}

// 重置密码
export function resetPwd(data) {
    return request({
        url: '/system/orgVisitor/resetPwd',
        method: 'put',
        data: data
    })
}
//删除用户
export function delectorgVisitor(data) {
    return request({
        url: '/system/orgVisitor/batchDel',
        method: 'delete',
        data: data
    })
}
//编辑用户
export function editorgVisitor(data) {
    return request({
        url: '/system/orgVisitor',
        method: 'PUT',
        data: data
    })
}

//编辑用户
export function moveStructure(data) {
    return request({
        url: '/system/orgVisitor/moveStructure',
        method: 'POST',
        data: data
    })
}

export function addTaskTesterBatch(data) {
    return request({
        url: '/testtask/testtask/addTaskTesterBatch',
        method: 'POST',
        data: data
    })
}



// 添加
export function orgVisitor(data) {
    return request({
        url: '/system/orgVisitor',
        method: 'POST',
        data: data
    })
}
// 获取组织单位
export function getStructureTree(data) {
    return request({
        url: '/system/orgVisitor/structureTree',
        method: 'get',
        params: data
    })
}


// 查询是否是毕业生且存在相同账号

export function selectGraduationUser(data) {
    return request({
        url: '/system/orgVisitor/selectGraduationUser',
        method: 'post',
        data: data
    })
}
