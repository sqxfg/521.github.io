import request from '@/utils/request'

// 查询人员列表
export function getStructure(data) {
    return request({
        url: '/system/structure/list',
        method: 'get',
        params: data
    })
}
// 查询多单位人员列表
export function getAllStructure(data) {
    return request({
        url: '/testtask/testtask/subsidiaryList',
        method: 'get',
        params: data
    })
}
// 查询组织负责人
export function getUserTree(data) {
    return request({
        url: '/system/orgUser/userTree',
        method: 'get',
        params: data
    })
}
//获取组织类型
export function structureType(data) {
    return request({
        url: '/system/structure/structureType/list',
        method: 'get',
        params: data
    })
}



//删除用户
export function delectStructure(strId) {
    return request({
        url: '/system/structure/' + strId,
        method: 'delete',
    })
}
//编辑用户
export function editStructure(data) {
    return request({
        url: '/system/structure',
        method: 'PUT',
        data: data
    })
}
// 添加
export function structure(data) {
    return request({
        url: '/system/structure',
        method: 'POST',
        data: data
    })
}
// 批量添加
export function addStructureBatch(data) {
    return request({
        url: '/system/structure/batchAdd',
        method: 'POST',
        data: data
    })
}
// 添加组织类型
export function addStructureType(data) {
    return request({
        url: '/system/structure/structureType',
        method: 'POST',
        data: data
    })
}
// 编辑组织类型
export function editStructureType(data) {
    return request({
        url: '/system/structure/structureType',
        method: 'PUT',
        data: data
    })
}
//删除组织类型
export function delectStructureType(typeId) {
    return request({
        url: '/system/structure/structureType/' + typeId,
        method: 'delete',
    })
}
// 获取组织单位
export function getStructureTree(data) {
    return request({
        url: '/system/orgVisitor/strTreeNormal/' + data,
        method: 'get',
    })
}

//删除用户
export function getStructureByStrId(strId) {
    return request({
        url: '/system/structure/' + strId,
        method: 'get',
    })
}

// 获取导入组织错误数据
export function getImportErrorData(status) {
    return request({
        url: '/system/structure/selectTissueErrorDataList?status='+status,
        method: 'get',

    })
}

// 获取导入组织错误数据
export function getImportUnitErrorData() {
    return request({
        url: '/system/organizational/getImportErrorData',
        method: 'get',

    })
}



// 获取导入用户错误数据
export function selectAdministratorErrorList(status) {
    return request({
        url: '/system/user/selectAdministratorErrorList?status='+status,
        method: 'get',

    })
}



// 获取导入用户错误数据
export function selectVisitorErrorDataList() {
    return request({
        url: '/system/orgVisitor/selectVisitorErrorDataList',
        method: 'get',

    })
}





// 重新导入调用删除接口 无参
export function deleteImportErrorData(status) {
    return request({
        url: '/system/structure/delTissueError?status='+status,
        method: 'delete',
    })
}

// 重新导入调用删除接口 无参
export function deleteImportUnitErrorData() {
    return request({
        url: '/system/organizational/deleteImportErrorData',
        method: 'delete',
    })
}


export function getImportProcess(processNum) {
    return request({
        url: '/system/structure/importProcess?taskId=' + processNum,
        method: 'get',
        // params: data
    })
}


export function importData(orgId,data) {
    return request({
        url: '/system/structure/importData/' + orgId,
        method: 'post',
         data
    })
}
export function importUnitData(orgId,data) {
    return request({
        url: '/system/organizational/importOrganizational/' + orgId,
        method: 'post',
         data
    })
}




export function importAdministrator(orgId,data) {
    return request({
        url: '/system/user/importAdministrator/' + orgId,
        method: 'post',
         data
    })
}

export function importDatas(orgId,data) {
    return request({
        url: '/system/orgVisitor/importData/' + orgId,
        method: 'post',
         data
    })
}



export function deleteVisitorErrorData(status) {
    return request({
        url: '/system/orgVisitor/deleteVisitorErrorData?status='+status,
        method: 'delete',
    })
}



export function selectUpgradeStructureList() {
    return request({
        url: '/system/structure/selectUpgradeStructureList' ,
        method: 'get',
    })
}
//升级
export function upgrade() {
    return request({
        url: '/system/structure/upgrade' ,
        method: 'get',
    })
}

export function graduationGrade(data) {
    return request({
        url: '/system/structure/graduationGrade' ,
        method: 'post',
        data
    })
}

export function editByUpgradeFlag(data) {
    return request({
        url: '/system/customer/editByUpgradeFlag' ,
        method: 'post',
        data
    })
}








