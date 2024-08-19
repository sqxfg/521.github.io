import request from '@/utils/request'
/* 标题分类管理 api============================================================================================= 开始*/
export function getGrowTitleList(query) {
    return request({
        url: '/system/growTag/list',
        method: 'get',
        params: query
    })
}
//标题分类添加
export function addGrowTitle(data) {
    return request({
        url: '/system/growTag',
        method: 'post',
        data: data
    })
}
//标题分类修改
export function GrowTitleUpdate(data) {
    return request({
        url: '/system/growTag',
        method: 'put',
        data: data
    })
}
//标题分类修改
export function GrowTitleDelete(ids) {
    return request({
        url: '/system/growTag/' + ids,
        method: 'delete',
    })
}
//标题分类修改
export function GrowTitleInfo(id) {
    return request({
        url: '/system/growTag/' + id,
        method: 'get',
    })
}
//获取模块数据
export function getModuleLists(softWareBrand) {
    return request({
        url: '/system/growTag/getModuleList/' + softWareBrand,
        method: "get"
    })
}
/* 标题分类管理 api============================================================================================= 结束*/
/* 问题管理 api============================================================================================= 开始*/
//获取问题管理列表
export function getIssueManageList(query) {
    return request({
        url: '/system/issueManage/list',
        method: 'get',
        params: query
    })
}

//问题管理添加
export function addIssueManage(data) {
    return request({
        url: '/system/issueManage',
        method: 'post',
        data: data
    })
}
//问题管理编辑
export function issueManageEdit(data) {
    return request({
        url: '/system/issueManage',
        method: 'put',
        data: data
    })
}
//获取问题管理详情
export function issueManageInfo(id) {
    return request({
        url: '/system/issueManage/' + id,
        method: 'get',
    })
}
//问题管理删除  
export function issueManageDelete(ids) {
    return request({
        url: '/system/issueManage/' + ids,
        method: 'delete'
    })
}
//获取分类列表
export function getTagLists(soft, brand) {
    return request({
        url: '/system/issueManage/getTagList/' + soft + '/' + 0 + '/' + brand,
        method: 'get'
    })
}
/* 问题管理 api============================================================================================= end*/
/* 勋章管理 api============================================================================================= start*/
//勋章新增
export function addSysMedal(data) {
    return request({
        url: '/system/sysMedal',
        method: 'post',
        data: data
    })
}

//获取勋章列表
export function getSysMedalList(query) {
    return request({
        url: '/system/sysMedal/list',
        method: 'get',
        params: query
    })
}
/* 勋章编辑 */
export function SysMedalEdit(data) {
    return request({
        url: '/system/sysMedal',
        method: 'put',
        data: data
    })
}
/* 勋章详情 */
export function SysMedalInfo(id) {
    return request({
        url: '/system/sysMedal/' + id,
        method: 'get',
    })
}
/* 勋章删除 */
export function SysMedalDelete(id) {
    return request({
        url: '/system/sysMedal/' + id,
        method: 'delete',
    })
}

/* 勋章管理 api============================================================================================= end*/

/* 积极成长空间 api============================================================================================= 开始*/
//积极成长空间新增
export function addPositiveGrowth(data) {
    return request({
        url: '/system/positiveGrowth',
        method: 'post',
        data: data
    })
}

//获取积极成长空间列表
export function getPositiveGrowthList(query) {
    return request({
        url: '/system/positiveGrowth/list',
        method: 'get',
        params: query
    })
}
/* 积极成长空间编辑 */
export function PositiveGrowthEdit(data) {
    return request({
        url: '/system/positiveGrowth',
        method: 'put',
        data: data
    })
}
/* 积极成长空间详情 */
export function PositiveGrowthInfo(id) {
    return request({
        url: '/system/positiveGrowth/' + id,
        method: 'get',
    })
}
/* 积极成长空间删除 */
export function PositiveGrowthDelete(id) {
    return request({
        url: '/system/positiveGrowth/' + id,
        method: 'delete',
    })
}
//成长空间标签列表
export function getPGrowthDictList(query) {
    return request({
        url: '/system/positiveGrowth/queryDict',
        method: 'get',
        params: query
    })
}
/* 积极成长空间 api============================================================================================= end*/