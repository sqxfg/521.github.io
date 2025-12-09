import request from '@/utils/request'

//增加活动配置
export function setActivityConfig() {
    return request({
        url: '/system/activityConfig/setConfig',
        method: 'post',
        data:{}
    })
}

//查询活动配置
export function getActivityConfig(data) {
    return request({
        url: '/system/activityConfig/selectByOrgId?orgId=' + data,
        method: 'get',
    })
}

//修改活动配置
export function editActivityConfig(data) {
    return request({
        url: '/system/activityConfig/edit',
        method: 'post',
        data
    })
}

//添加活动 
export function addActivity(data) {
    return request({
        url: '/system/activity/add',
        method: 'post',
        data
    })
}

//编辑活动
export function editActivity(data){
    return request({
        url:'/system/activity/edit',
        method:'post',
        data
    })
}

//删除活动
export function removeActivity(){
    return request({
        url:'/system/activity/delete',
        method:'detele',
        data
    })
}

//查询活动列表 
export function getActivityList(data) {
    return request({
        url: '/system/activity/selectPageList',
        method: 'get',
        params:data
    })
}

//生成二维码图片
export function getQrCode(data) {
    return request({
        url:'/system/activity/getActivityQrCode',
        method:'get',
        params:data,
        responseType: "blob",
    })
}

//进行中的活动列表
export function startList(){
    return request({
        url:'/system/activity/selectList',
        method:'get',
        data:{}
    })
} 

//审核活动列表
export function reviewList(data) {
    return request({
        url:'/system/activity/selectReviewPageList',
        method:'get',
        params:data
    })
}

//活动详情
export function getActivityDetail(data) {
    return request({
        url:'/system/activity/selectDetailsById',
        method:'get',
        params:data
    })
}

//活动人员列表
export function getACtivityPer(data) {
    return request({
        url:'/system/activityUser/selectPageList',
        method:'get',
        params:data
    })
}

//活动人员详情
export function getPersonnelDetail(data) {
    return request({
        url:'/system/activityUser/selectDetailsById',
        method:'get',
        params:data
    })
}

//导出名单
export function batchExport(data) {
    return request({
        url:'/system/activityUser/batchExport',
        method:'post',
        data
    })
}


