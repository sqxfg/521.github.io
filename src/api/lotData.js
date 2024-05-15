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



