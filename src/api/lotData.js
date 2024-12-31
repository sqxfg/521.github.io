import request from '@/utils/request'

// 获取路由
export const queryAllPage = (data) => {
  return request({
    url: '/hardware/DetectionReport/queryAllPage',
    method: 'post',
data
  })
}

export const queryReportDetail = (id) => {
  return request({
    url: '/hardware/DetectionReport/queryReportDetail?detectionId='+id,
    method: 'get',
  })
}

export const physicalHealthPage = (data) => {
  return request({
    url: '/hardware/physicalMentalHealthReport/queryPage',
    method: 'post',
data
  })
}

export const getPhysicalMentalHealthReport = (id) => {
  return request({
    url: '/hardware/physicalMentalHealthReport/getPhysicalMentalHealthReport?reportId='+id,
    method: 'get',
  })
}

export const testPhysicalHealthPage = (data) => {
  return request({
    url: '/hardware/evaluation/pes-evaluation/testPhysicalHealthPage',
    method: 'post',
data
  })
}


// 身心健康检测仪检测报告（除开舒尔特量表）
export const webSelfData = (params) => {
  return request({
    url: '/testtask/taskReport/webSelfData',
    method: 'get',
    params
  })
}
//身心健康检测仪检测报告（舒尔特）
export const getPesShuerteReport = (id) => {
  return request({
    url: '/hardware/shuerteReport/getPesShuerteReport/'+id,
    method: 'get',
  })
}

export const testReportPage = (data) => {
  return request({
    url: '/hardware/evaluation/pes-evaluation/testReportPage',
    method: 'post',
    data
  })
}

export const getReportList = (data) => {
  return request({
    url: '/hardware/emotrainReport/getReportList',
    method: 'post',
    data
  })
}


export const getReportDetail = (params) => {
  return request({
    url: '/hardware/emotrainReport/getReportDetail',
    method: 'get',
    params
  })
}

export const whoopReport = (data) => {
  return request({
    url: '/hardware/whoop/whoopReport',
    method: 'post',
    data
  })
}


export const getMethodId = (id) => {
  return request({
    url: '/hardware/whoop/getMethodId?id='+id,
    method: 'get',

  })
}

export const whoopReportList = (data) => {
  return request({
    url: '/hardware/positiveMeditation/whoopReportList',
    method: 'post',
    data
  })
}

export const getDetailById = (id) => {
  return request({
    url: '/hardware/positiveMeditation/getDetailById?id='+id,
    method: 'get',

  })
}

export const reportPdfExport = (data) => {
  return request({
    url: '/hardware/testRecord/reportPdfExport',
    method: 'post',
    
    data
  })
}
//心脑协调放松仪 分页
export const heartBqueryPage = (data) => {
  return request({
    url: '/hardware/heartBrainCoordination/queryPage',
    method: 'post',
    
    data
  })
}

//心脑协调放松仪 报告


export const getheartReportDetail = (id) => {
  return request({
    url: '/hardware/heartBrainCoordination/getReportDetail?id='+id,
    method: 'get',

  })
}
//心脑协调放松仪 导出PDF报告
export const exportPDF = (data) => {
  return request({
    url: '/hardware/heartBrainCoordination/export',
    method: 'post',
data
  })
}


export const pageList = (params) => {
  return request({
    url: '/hardware/heartMultidimensionalTrain/pageList',
    method: 'get',
    params
  })
}

export const getDetailByIds = (id) => {
  return request({
    url: '/hardware/heartMultidimensionalTrain/getDetailById?id='+id,
    method: 'get',

  })
}
