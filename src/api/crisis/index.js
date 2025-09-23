import request from '@/utils/request'

//增加危机配置
export function setConfig(token) {
  return request({
    url: '/system/crisisConfig/setConfig',
    method: 'post',
    data:{}
  })
}

//查询危机配置
export function getCrisisSet(data) {
  return request({
    url: '/system/crisisConfig/selectByOrgId' + '?orgId=' + data,
    method: 'get',
  })
}

//修改危机配置
export function editCrisisSet(data) {
  return request({
    url: '/system/crisisConfig/edit',
    method: 'post',
    data
  })
}

//危机干预列表
export function getCrisisList(data) {
  return request({
    url: '/system/crisisLibrary/selectPageList',
    method: 'get',
    params: data
  })
}

//查询详情 基本信息
export function getDEtailBase(data) {
  return request({
    url: '/system/crisisLibrary/selectDetailsById',
    method: 'get',
    params: data
  })
}

//查询详情 干预流程
export function getDEtailPro(data) {
  return request({
    url: '/system/crisisInterventionRecords/selectByCrisisLibraryId',
    method: 'get',
    params: data
  })
}

//查询危机事件详情
export function getEventDetail(data) {
  return request({
    url: `/testtask/crisisevents/${data.id}`,
    method: 'get',
  })
}

//谈心谈话详情
export function getTalkDetail(data) {
  return request({
    url: `/testtask/communicate/${data.id}`,
    method: 'get',
  })
}

//咨询记录详情
export function getConsultRecordDetail(data) {
  return request({
    url: `/testtask/consultRecord/${data.id}`,
    method: 'get',
  })
} 

//出库预审列表
export function getOutRecordsList(data) {
  return request({
    url: `/system/crisisInterventionRecords/selectOutboundReviewRecordsPageList`,
    method: 'get',
    params:data
  })
}  


//入库预审列表
export function getStoreRecordsList(data) {
  return request({
    url: `/system/crisisInterventionRecords/selectReviewRecordsPageList`,
    method: 'get',
    params:data
  })
} 

//出库预审
export function batchOutExamine(data) {
  return request({
    url: `/system/crisisInterventionRecords/batchOutboundReview`,
    method: 'post',
    data
  })
} 

//入库预审
export function storeExamine(data) {
  return request({
    url: `/system/crisisInterventionRecords/storeExamineByIds`,
    method: 'post',
    data
  })
} 

//危机干预
export function batchInterfere(data) {
  return request({
    url: `/system/crisisInterventionRecords/batchInterfere`,
    method: 'post',
    data
  })
}

//危机干预编辑
export function batchInterfereEdit(data) {
  return request({
    url: `/system/crisisInterventionRecords/edit`,
    method: 'post',
    data
  })
}

//周报、月报详情
export function getWeekMonday(data) {
  return request({
    url: `/testtask/summaryReport/${data.id}`,
    method: 'get',
  })
}


//预约信息
export function getyyDetail(data) {
  return request({
    url: `/system/appointments/${data.id}`,
    method: 'get',
  })
}


//人员提醒
export function perRemind(data) {
  return request({
    url: `/system/crisisLibrary/batchUserRemind`,
    method: 'post',
    data
  })
}

//导出危机名册
export function exportCrisis(data) {
  return request({
    url: `/system/crisisLibrary/export`,
    method: 'post',
    data
  })
}

//添加危机人
export function addCrisisPerson(data) {
  return request({
    url: `/system/crisisLibrary/add`,
    method: 'post',
    data
  })
}

//修改危机人
export function editCrisisPerson(data) {
  return request({
    url: `/system/crisisLibrary/edit`,
    method: 'post',
    data
  })
} 

//编辑干预记录
export function editRecordDetail(data) {
  return request({
    url: `/system/crisisInterventionRecords/edit`,
    method: 'post',
    data
  })
} 

//性别危机统计
export function getSelectSexByOrgId(data) {
  return request({
    url: `/system/crisisLibrary/selectBigScreenSexByOrgId`,
    method: 'get',
    params:data
  })
} 

//查询危机人员分类型比例统计
export function getPersonnelByOrgId(data) {
  return request({
    url: `/system/crisisLibrary/selectBigScreenPersonnelByOrgId`,
    method: 'get',
    params:data
  })
} 

export function getselectOrgTaskTesterById(data) {
  return request({
    url: `/testtask/testtask/selectOrgTaskTesterById`,
    method: 'get',
    params:data
  })
}

//根据测评任务人员id查询详情
export function getCrisisOrgPersonNum(data) {
  return request({
    url: `/system/crisisLibrary/selectStructureByOrgId`,
    method: 'get',
    params:data
  })
}

//查询危机人数(危机人员以及解除人员统计数)
export function CrisisOrgPersonTotal(data) {
  return request({
    url: `/system/crisisLibrary/selectCrisisPersonnelByOrgId`,
    method: 'get',
    params:data
  })
}